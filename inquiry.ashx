<%@ WebHandler Language="C#" Class="OstroticInquiry" %>
using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Mail;
using System.Text;
using System.Web;
using System.Web.Script.Serialization;

public class OstroticInquiry : IHttpHandler {
  private static readonly object Gate = new object();
  private static readonly Dictionary<string, List<DateTime>> Hits = new Dictionary<string,List<DateTime>>();
  private static readonly List<DateTime> Global = new List<DateTime>();
  public bool IsReusable { get { return true; } }
  private static void Reply(HttpContext c, int status, string message, bool success) {
    c.Response.StatusCode = status; c.Response.TrySkipIisCustomErrors = true;
    c.Response.ContentType = "application/json";
    c.Response.Cache.SetCacheability(HttpCacheability.NoCache);
    c.Response.Write(new JavaScriptSerializer().Serialize(new { success=success, message=message }));
  }
  private static string Field(Dictionary<string,object> input, string key, int max) {
    object value; if (!input.TryGetValue(key, out value) || value == null) return "";
    string s = value as string; if (s == null || s.Length > max) throw new ArgumentException();
    return s.Trim();
  }
  private static void Note(HttpContext c, string code) {
    try { File.WriteAllText(c.Server.MapPath("~/App_Data/delivery-status.txt"), DateTime.UtcNow.ToString("o") + " " + code); } catch {}
  }
  private static bool Allow(string ip) {
    var now = DateTime.UtcNow; var cutoff = now.AddMinutes(-10);
    lock (Gate) {
      Global.RemoveAll(t => t < cutoff);
      var old = new List<string>();
      foreach(var item in Hits) { item.Value.RemoveAll(t => t < cutoff); if(item.Value.Count == 0) old.Add(item.Key); }
      foreach(string key in old) Hits.Remove(key);
      List<DateTime> list;
      if (!Hits.TryGetValue(ip, out list)) { list = new List<DateTime>(); Hits[ip] = list; }
      if (list.Count >= 3 || Global.Count >= 8) return false;
      list.Add(now); Global.Add(now); return true;
    }
  }
  public void ProcessRequest(HttpContext c) {
    if (c.Request.HttpMethod != "POST") { Reply(c, 405, "Submit the inquiry form.", false); return; }
    string origin = c.Request.Headers["Origin"] ?? "";
    if (origin != "https://ostrotic.ch" && origin != "https://www.ostrotic.ch") { Reply(c, 403, "Invalid request origin.", false); return; }
    if (c.Request.ContentLength < 1 || c.Request.ContentLength > 20000 || !c.Request.ContentType.StartsWith("application/json", StringComparison.OrdinalIgnoreCase)) { Reply(c, 400, "Invalid inquiry.", false); return; }
    try {
      var serializer = new JavaScriptSerializer { MaxJsonLength = 20000 };
      Dictionary<string,object> input;
      using(var reader = new StreamReader(c.Request.InputStream, Encoding.UTF8)) input = serializer.Deserialize<Dictionary<string,object>>(reader.ReadToEnd());
      if (Field(input,"_honey",200) != "") { Reply(c,400,"Invalid inquiry.",false); return; }
      string name=Field(input,"name",150), email=Field(input,"email",254), message=Field(input,"message",3500), service=Field(input,"service",150);
      if (name.Length==0 || message.Length==0 || new MailAddress(email).Address != email || email.Contains("\n") || email.Contains("\r")) throw new ArgumentException();
      var data = new Dictionary<string,string> {
        {"name",name},{"email",email},{"company",Field(input,"company",200)},{"service",service},
        {"budget",Field(input,"budget",100)},{"target",Field(input,"target",30)},{"message",message}
      };
      if (!Allow(c.Request.UserHostAddress ?? "unknown")) { Reply(c,429,"Please wait before submitting another inquiry.",false); return; }
      // Keep the deployment URL and secret in IIS-protected App_Data; never in the client or repository.
      var config = serializer.Deserialize<Dictionary<string,string>>(File.ReadAllText(c.Server.MapPath("~/App_Data/relay-config.json")));
      string endpoint, token;
      if (!config.TryGetValue("url",out endpoint) || !config.TryGetValue("token",out token) || token.Length != 64) throw new InvalidOperationException();
      Uri target;
      if (!Uri.TryCreate(endpoint,UriKind.Absolute,out target) || target.Scheme!="https" || target.Host!="script.google.com" || !target.AbsolutePath.StartsWith("/macros/s/",StringComparison.Ordinal) || !target.AbsolutePath.EndsWith("/exec",StringComparison.Ordinal) || target.Query.Length!=0 || target.UserInfo.Length!=0) throw new InvalidOperationException();
      data["relay_token"]=token;
      ServicePointManager.SecurityProtocol=SecurityProtocolType.Tls12;
      var request=(HttpWebRequest)WebRequest.Create(target);
      request.Method="POST"; request.ContentType="application/json"; request.Accept="application/json";
      request.Timeout=18000; request.ReadWriteTimeout=18000; request.AllowAutoRedirect=false;
      request.UserAgent="Ostrotic Website Contact Form";
      byte[] payload=Encoding.UTF8.GetBytes(serializer.Serialize(data)); request.ContentLength=payload.Length;
      using(var stream=request.GetRequestStream()) stream.Write(payload,0,payload.Length);
      string resultJson;
      using(var response=(HttpWebResponse)request.GetResponse()) {
        if ((int)response.StatusCode==302 || (int)response.StatusCode==303) {
          Uri redirect;
          if(!Uri.TryCreate(response.Headers["Location"],UriKind.Absolute,out redirect) || redirect.Scheme!="https" || redirect.Host!="script.googleusercontent.com" || redirect.UserInfo.Length!=0) throw new InvalidOperationException();
          // ContentService serves its result at a Google-owned redirect; use GET, no secret or body forwarded.
          var get=(HttpWebRequest)WebRequest.Create(redirect);
          get.Method="GET"; get.Accept="application/json"; get.AllowAutoRedirect=false; get.Timeout=18000; get.ReadWriteTimeout=18000;
          using(var content=(HttpWebResponse)get.GetResponse())
          using(var reader=new StreamReader(content.GetResponseStream())) resultJson=reader.ReadToEnd();
        } else {
          using(var reader=new StreamReader(response.GetResponseStream())) resultJson=reader.ReadToEnd();
        }
      }
      var result=serializer.Deserialize<Dictionary<string,object>>(resultJson);
      object success;
      if(result.TryGetValue("success",out success) && String.Equals(Convert.ToString(success),"true",StringComparison.OrdinalIgnoreCase)) {
        Note(c,"accepted"); Reply(c,200,"Inquiry accepted.",true);
      } else { Note(c,"provider-rejected"); Reply(c,502,"Delivery could not be confirmed.",false); }
    } catch(ArgumentException) { Reply(c,400,"Invalid inquiry details.",false); }
      catch(FormatException) { Reply(c,400,"Invalid email address.",false); }
      catch(WebException ex) { var http=ex.Response as HttpWebResponse; Note(c,"network:"+ex.Status.ToString()+(http!=null?":"+((int)http.StatusCode).ToString():"")); Reply(c,502,"Delivery could not be confirmed.",false); }
      catch(Exception ex) { Note(c,"server:"+ex.GetType().Name); Reply(c,502,"Delivery could not be confirmed.",false); }
  }
}

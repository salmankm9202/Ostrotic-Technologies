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
      if (list.Count >= 3 || Global.Count >= 35) return false;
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
        {"budget",Field(input,"budget",100)},{"target",Field(input,"target",30)},{"message",message},
        {"_subject","Ostrotic website inquiry"},{"_template","table"}
      };
      if (!Allow(c.Request.UserHostAddress ?? "unknown")) { Reply(c,429,"Please wait before submitting another inquiry.",false); return; }
      string recipient=File.ReadAllText(c.Server.MapPath("~/App_Data/recipient.txt")).Trim();
      if (new MailAddress(recipient).Address != recipient) throw new InvalidOperationException();
      // This fixed endpoint is the existing inquiry delivery service. The recipient resides only in App_Data.
      ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
      var request = (HttpWebRequest)WebRequest.Create("https://formsubmit.co/ajax/" + Uri.EscapeDataString(recipient).Replace("%40","@"));
      request.Method="POST"; request.ContentType="application/json"; request.Accept="application/json";
      request.Referer="https://ostrotic.ch/"; request.Headers["Origin"]="https://ostrotic.ch";
      request.Timeout=20000; request.ReadWriteTimeout=20000; request.AllowAutoRedirect=false;
      request.UserAgent="Ostrotic Website Contact Form";
      byte[] payload=Encoding.UTF8.GetBytes(serializer.Serialize(data)); request.ContentLength=payload.Length;
      using(var stream=request.GetRequestStream()) stream.Write(payload,0,payload.Length);
      using(var response=(HttpWebResponse)request.GetResponse())
      using(var reader=new StreamReader(response.GetResponseStream())) {
        var result=serializer.Deserialize<Dictionary<string,object>>(reader.ReadToEnd());
        object success, detail;
        string details=result.TryGetValue("message", out detail)?Convert.ToString(detail):"";
        if(result.TryGetValue("success",out success) && String.Equals(Convert.ToString(success),"true",StringComparison.OrdinalIgnoreCase) && details.IndexOf("activat",StringComparison.OrdinalIgnoreCase)<0 && details.IndexOf("confirm your email",StringComparison.OrdinalIgnoreCase)<0)
          { Note(c,"accepted"); Reply(c,200,"Inquiry accepted.",true); }
        else { Note(c, details.IndexOf("activat",StringComparison.OrdinalIgnoreCase)>=0 || details.IndexOf("confirm",StringComparison.OrdinalIgnoreCase)>=0 ? "activation-required" : "provider-rejected"); Reply(c,502,"Delivery could not be confirmed.",false); }
      }
    } catch(ArgumentException) { Reply(c,400,"Invalid inquiry details.",false); }
      catch(FormatException) { Reply(c,400,"Invalid email address.",false); }
      catch(WebException ex) { var http=ex.Response as HttpWebResponse; Note(c,"network:"+ex.Status.ToString()+(http!=null?":"+((int)http.StatusCode).ToString():"")); Reply(c,502,"Delivery could not be confirmed.",false); }
      catch(Exception ex) { Note(c,"server:"+ex.GetType().Name); Reply(c,502,"Delivery could not be confirmed.",false); }
  }
}

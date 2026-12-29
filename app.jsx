import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Globe,
  ChevronDown,
  Plus,
  Menu,
  X,
  Wrench,
  Check,
  MessagesSquare,
  Map,
  Code2,
  Rocket,
  Layers,
  PanelsTopLeft,
  Smartphone,
  Database,
  PenTool,
  ShieldCheck,
  Mail,
  Phone,
  Play,
  Pause,
} from "lucide-react";
import {
  siReact,
  siTypescript,
  siPython,
  siDotnet,
  siGit,
  siPostgresql,
} from "simple-icons";
import {
  slides,
  descriptions,
  services as coreServices,
  steps,
  questions,
  languages,
} from "./copy";
const canSend = window.OSTROTIC_INQUIRY_ENABLED === true;
const businessEmail = "Info@Ostrotic.com";
const businessPhone = "+41 76 769 05 17";
const telephoneHref = "tel:+41767690517";
const emailHref = (body = "") => "mailto:" + businessEmail + "?subject=" + encodeURIComponent("Ostrotic project inquiry") + (body ? "&body=" + encodeURIComponent(body) : "");
function ContactDetails({tr, compact = false}) {
  return <div className={"contact-links" + (compact ? " compact" : "")}>
    <a href={emailHref()}><span className="contact-icon"><Mail size={21}/></span><span><small>{tr("EMAIL|E-MAIL|E-MAIL|EMAIL")}</small><strong>{businessEmail}</strong></span><ArrowUpRight size={17} className="contact-arrow"/></a>
    <a href={telephoneHref}><span className="contact-icon"><Phone size={21}/></span><span><small>{tr("PHONE|TELEFON|TÉLÉPHONE|TELEFONO")}</small><strong>{businessPhone}</strong></span><ArrowUpRight size={17} className="contact-arrow"/></a>
    <div className="contact-address"><span className="contact-icon"><MapPin size={21}/></span><span><small>{tr("POSTAL ADDRESS|POSTANSCHRIFT|ADRESSE POSTALE|INDIRIZZO POSTALE")}</small><strong>Riethofstrasse 10b<br/>8152 Glattbrugg, {tr("Switzerland|Schweiz|Suisse|Svizzera")}</strong></span></div>
  </div>;
}
const num = (i) => "0" + (i + 1);
import {
  MoveDown,
  CircleCheck,
  CalendarDays,
  Activity,
  Boxes,
  ChevronRight,
  Copy,
  CheckCheck,
  Clock3,
  MapPin,
  Download,
} from "lucide-react";
const paths = [
  "software",
  "web",
  "mobile",
  "integrations",
  "design",
  "quality",
];
const icons = [
  Layers,
  PanelsTopLeft,
  Smartphone,
  Database,
  PenTool,
  ShieldCheck,
];
const detail = [
  [
    "Map the approval process|Build a role-based workspace|Export reports and train operators",
    "Freigaben erfassen|Rollenbasierte Oberfläche entwickeln|Berichte exportieren und Team schulen",
    "Tracer les validations|Créer un espace par rôle|Exporter les rapports et former les équipes",
    "Mappare le approvazioni|Creare spazi per ruolo|Esportare report e formare il team",
  ],
  [
    "Audit navigation and search terms|Build accessible templates and a CMS|Test speed on real devices",
    "Navigation und Suchbegriffe prüfen|Zugängliche Vorlagen und CMS erstellen|Tempo auf Geräten testen",
    "Analyser navigation et recherches|Créer des modèles accessibles et un CMS|Tester la vitesse sur appareils",
    "Analizzare navigazione e ricerche|Creare modelli accessibili e CMS|Testare su dispositivi reali",
  ],
  [
    "Prototype a core task on a phone|Handle offline work and sync conflicts|Prepare builds for store review",
    "Kernaufgabe als Prototyp testen|Offline-Daten synchronisieren|Store-Freigabe vorbereiten",
    "Prototyper une tâche sur mobile|Gérer les conflits hors ligne|Préparer la publication",
    "Prototipare un’attività su telefono|Gestire i conflitti offline|Preparare il rilascio negli store",
  ],
  [
    "Document API contracts and permissions|Test retries and duplicate events|Monitor failures and recovery",
    "API-Verträge und Rechte definieren|Wiederholungen und Duplikate testen|Fehler und Wiederherstellung überwachen",
    "Définir contrats API et accès|Tester les reprises et doublons|Surveiller les erreurs et la reprise",
    "Definire API e permessi|Testare tentativi e duplicati|Monitorare errori e ripristino",
  ],
  [
    "Interview users and map tasks|Test a clickable prototype|Hand over components and design tokens",
    "Nutzer befragen und Aufgaben abbilden|Klickbaren Prototyp testen|Komponenten und Design-Tokens übergeben",
    "Interroger les utilisateurs|Tester une maquette interactive|Livrer composants et variables de style",
    "Intervistare utenti|Testare un prototipo interattivo|Consegnare componenti e stili",
  ],
  [
    "Rank release risks by impact|Automate the critical user paths|Add release checks to CI",
    "Risiken nach Auswirkung bewerten|Kritische Nutzerpfade automatisieren|Prüfungen in CI einbinden",
    "Classer les risques|Automatiser les parcours critiques|Intégrer les contrôles à la CI",
    "Ordinare i rischi per impatto|Automatizzare percorsi critici|Integrare i controlli in CI",
  ],
];
const stack = [
  "C# / .NET · React · PostgreSQL",
  "React · TypeScript · Node.js",
  "React Native · Swift · Kotlin",
  "Python · .NET · REST · SQL",
  "Figma · Storybook · CSS",
  "Playwright · Pytest · GitHub Actions",
];
import { additions, Careers, Industries, Delivery } from "./expansion";
const services = [...coreServices];
for (const [path, icon, tools, ...translations] of additions) {
  paths.push(path);
  icons.push(icon);
  stack.push(tools);
  services.push(translations.map((s) => s.split("|").slice(0, 2).join("|")));
  detail.push(translations.map((s) => s.split("|").slice(2, 5).join("|")));
}
const pics = ["prism", "studio", "pass"];
const heads = [
  [
    "Software built/around your business",
    "Software nach Maß/für Ihr Unternehmen",
    "Des logiciels adaptés/à votre activité",
    "Software su misura/per la tua azienda",
  ],
  [
    "Connect your tools./Automate your work",
    "Systeme verbinden./Arbeit automatisieren",
    "Connectez vos outils./Automatisez vos tâches",
    "Collega i tuoi strumenti./Automatizza il lavoro",
  ],
  [
    "Turn ideas/into reliable products",
    "Von der Idee/zum Produkt",
    "Des idées/aux produits fiables",
    "Dalle idee/a prodotti affidabili",
  ],
];
function Logo() {
  return (
    <a className="logo" href="#home">
      <img src="symbol.svg" alt="" />
      <span>
        Ostrotic<small>Technologies</small>
      </span>
    </a>
  );
}
function ProjectBriefBuilder({ tr, lang, onPrepare }) {
  const [kind, setKind] = useState(""), [phase, setPhase] = useState("new"), [goal, setGoal] = useState("efficiency");
  const phases = {
    new: [tr("New project|Neues Projekt|Nouveau projet|Nuovo progetto"), tr("Clarify scope and prototype the critical workflow.|Umfang klären und den wichtigsten Ablauf prototypisch entwickeln.|Clarifier le périmètre et prototyper le flux essentiel.|Definire l’ambito e prototipare il flusso principale.")],
    improve: [tr("Improve existing software|Bestehende Software verbessern|Améliorer un logiciel|Migliorare un software"), tr("Review current architecture and identify the highest-impact improvements.|Bestehende Architektur prüfen und die wirksamsten Verbesserungen ermitteln.|Auditer l’architecture et identifier les améliorations les plus utiles.|Analizzare l’architettura e individuare i miglioramenti più utili.")],
    integrate: [tr("Connect existing systems|Bestehende Systeme verbinden|Connecter des systèmes|Collegare sistemi esistenti"), tr("Map system interfaces, data flows and failure handling.|Schnittstellen, Datenflüsse und Fehlerbehandlung erfassen.|Cartographier les interfaces, flux et gestion des erreurs.|Mappare interfacce, flussi e gestione degli errori.")]
  };
  const goals = {
    efficiency: [tr("Save time and reduce manual work|Zeit sparen und manuelle Arbeit reduzieren|Gagner du temps et réduire les tâches manuelles|Risparmiare tempo e ridurre il lavoro manuale"),tr("Identify repetitive tasks and define a measurable outcome.|Wiederkehrende Abläufe identifizieren und ein messbares Ergebnis definieren.|Identifier les tâches répétitives et définir un résultat mesurable.|Individuare attività ripetitive e definire un risultato misurabile.")],
    quality: [tr("Improve reliability and quality|Zuverlässigkeit und Qualität verbessern|Améliorer la fiabilité et la qualité|Migliorare affidabilità e qualità"),tr("Define key quality risks and what successful validation looks like.|Qualitätsrisiken und Kriterien für eine erfolgreiche Validierung definieren.|Définir les risques qualité et les critères de validation.|Definire rischi di qualità e criteri di validazione.")],
    experience: [tr("Improve customer or user experience|Kunden- oder Nutzererlebnis verbessern|Améliorer l’expérience utilisateur|Migliorare l’esperienza utente"),tr("Identify users, their key tasks and a simple acceptance checklist.|Nutzer, wichtigste Aufgaben und Abnahmekriterien erfassen.|Identifier les utilisateurs, leurs tâches et les critères d’acceptation.|Individuare utenti, attività chiave e criteri di accettazione.")],
    data: [tr("Make better use of data|Daten besser nutzen|Mieux exploiter les données|Usare meglio i dati"),tr("Identify your data sources and the information users need.|Datenquellen und benötigte Informationen erfassen.|Identifier les sources et les informations nécessaires.|Individuare fonti e informazioni necessarie.")]
  };
  const chosen = kind === "" ? tr("Help choosing a service|Beratung zur Leistungswahl|Aide au choix du service|Aiuto nella scelta del servizio") : services[Number(kind)][lang].split("|")[0];
  const suggested = kind === "" ? tr("Describe your challenge and we can identify a suitable technical approach.|Beschreiben Sie Ihre Aufgabe, damit wir einen passenden technischen Ansatz finden.|Décrivez votre besoin pour identifier une approche technique adaptée.|Descrivi il problema per individuare un approccio tecnico adatto.") : detail[Number(kind)][lang].split("|")[0];
  const summary = [tr("Service|Leistung|Service|Servizio") + ": " + chosen, tr("Project stage|Projektphase|Phase du projet|Fase del progetto") + ": " + phases[phase][0], tr("Main goal|Hauptziel|Objectif principal|Obiettivo principale") + ": " + goals[goal][0], "", tr("Suggested discussion points|Vorschläge für das Erstgespräch|Points à discuter|Punti da discutere") + ": ", "• " + phases[phase][1], "• " + suggested, "• " + goals[goal][1], "", tr("Extra context (optional):|Weitere Angaben (optional):|Informations complémentaires (facultatif) :|Informazioni aggiuntive (facoltative):")].join("\n");
  return <section className="wrap block brief-builder" aria-labelledby="brief-title">
    <div className="brief-intro"><small><Layers size={17} aria-hidden="true"/>{tr("Project planner|Projektplaner|Planificateur de projet|Pianificatore del progetto")}</small><h2 id="brief-title">{tr("Start with a clear brief|Mit einem klaren Briefing starten|Commencer avec un brief clair|Inizia con un brief chiaro")}<em>.</em></h2><p>{tr("Tell us what you want to achieve. Get a tailored starting point for a conversation, without commitments or a fixed quote.|Was möchten Sie erreichen? Erstellen Sie eine passende Grundlage für unser Gespräch, unverbindlich und ohne Festpreisangebot.|Indiquez votre objectif. Obtenez une base de discussion personnalisée, sans engagement ni devis fixe.|Indica il tuo obiettivo. Ottieni una base di discussione su misura, senza impegno né preventivo fisso.")}</p><div className="brief-tag"><ShieldCheck size={16}/>{tr("No information is sent until you submit your inquiry.|Es werden keine Angaben gesendet, bis Sie Ihre Anfrage absenden.|Aucune information n’est envoyée avant l’envoi de votre demande.|Nessuna informazione viene inviata prima di inviare la richiesta.")}</div></div>
    <div className="brief-panel"><div className="brief-fields">
      <label>{tr("What do you need?|Was benötigen Sie?|De quoi avez-vous besoin ?|Di cosa hai bisogno?")}<select value={kind} onChange={e=>setKind(e.target.value)}><option value="">{tr("Not sure yet|Noch offen|À définir|Da definire")}</option>{services.map((service,i)=><option key={i} value={i}>{service[lang].split("|")[0]}</option>)}</select></label>
      <label>{tr("Project stage|Projektphase|Phase du projet|Fase del progetto")}<select value={phase} onChange={e=>setPhase(e.target.value)}>{Object.entries(phases).map(([id,p])=><option key={id} value={id}>{p[0]}</option>)}</select></label>
      <label>{tr("What matters most?|Was ist am wichtigsten?|Quelle est votre priorité ?|Qual è la priorità?")}<select value={goal} onChange={e=>setGoal(e.target.value)}>{Object.entries(goals).map(([id,g])=><option key={id} value={id}>{g[0]}</option>)}</select></label></div>
      <div className="brief-preview" aria-live="polite"><small><CircleCheck size={16}/>{tr("Suggested starting points|Empfohlene Ansatzpunkte|Points de départ suggérés|Punti di partenza suggeriti")}</small><ul>{[phases[phase][1],suggested,goals[goal][1]].map((item,i)=><li key={i}><Check size={16} aria-hidden="true"/>{item}</li>)}</ul></div>
      <a href="#contact" className="btn brief-cta" onClick={()=>onPrepare({kind,summary})}>{tr("Use this project brief|Briefing verwenden|Utiliser ce brief|Usa questo brief")}<ArrowUpRight size={18}/></a>
    </div>
  </section>;
}

function App() {
  const [lang, setLang] = useState(
    Math.max(
      0,
      languages.indexOf(
        new URLSearchParams(location.search).get("lang")?.toUpperCase(),
      ),
    ),
  );
  const tr = (s) => s.split("|")[lang];
  const [page, go] = useState(location.hash.slice(1) || "home"),
    [menu, toggle] = useState(false),
    [slide, show] = useState(0),
    [service, choose] = useState(""),
    [scrolled, scroll] = useState(false);
  const [plan, prepare] = useState([]);
  const [projectBrief, setProjectBrief] = useState("");
  const useProjectBrief = ({kind,summary})=>{choose(kind);prepare([]);setProjectBrief(summary);};
  const [autoSlide, autoSet] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const touchStart = React.useRef(null);
  const moveSlide = (delta) => { autoSet(false); show(current => (current + delta + pics.length) % pics.length); };
  const selectSlide = (index) => { autoSet(false); show(index); };
  useEffect(() => {
    // Load the remaining slides after the first scene has begun loading.
    pics.forEach((name) => {
      const img = new Image();
      img.src = name + ".jpg";
    });
  }, []);
  const nav = {
    home: tr("Home|Start|Accueil|Home"),
    capabilities: tr("Services|Leistungen|Services|Servizi"),
    work: tr("Solutions|Lösungen|Solutions|Soluzioni"),
    approach: tr("About|Über uns|Studio|Studio"),
    careers: tr("Careers|Karriere|Carrières|Carriere"),
    faq: "FAQ",
  };
  const contact = tr("Contact|Kontakt|Contact|Contatti"),
    privacy = tr("Privacy|Datenschutz|Confidentialité|Privacy"),
    start = tr(
      "Start a project|Projekt starten|Lancer un projet|Avvia un progetto",
    );
  const labels = {
    ...nav,
    contact,
    privacy,
    ...Object.fromEntries(
      paths.map((p, i) => [p, services[i][lang].split("|")[0]]),
    ),
  };
  const here = page === "product" ? "work" : Object.hasOwn(labels, page) ? page : "home",
    home = here === "home",
    id = paths.indexOf(here);
  useEffect(() => {
    if (!home || !autoSlide) return;
    const timer = setInterval(() => {
      if (!document.hidden) show(current => (current + 1) % pics.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [home, autoSlide]);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const changed = event => { if (event.matches) autoSet(false); };
    if (motion.addEventListener) motion.addEventListener("change", changed);
    else motion.addListener(changed);
    return () => { if (motion.removeEventListener) motion.removeEventListener("change", changed); else motion.removeListener(changed); };
  }, []);
  useEffect(() => {
    function route() {
      go(location.hash.slice(1) || "home");
      toggle(false);
      window.scrollTo(0, 0);
    }
    const close = (e) => {
        if (e.key === "Escape") toggle(false);
      },
      move = () => scroll(window.scrollY > 30);
    window.addEventListener("hashchange", route);
    window.addEventListener("keydown", close);
    window.addEventListener("scroll", move);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("keydown", close);
      window.removeEventListener("scroll", move);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = languages[lang].toLowerCase();
    document.title =
      (home
        ? tr(
            "Software development studio|Studio für Softwareentwicklung|Studio de développement logiciel|Studio di sviluppo software",
          )
        : labels[here]) + " — Ostrotic Technologies";
  }, [here, lang]);
  const button = (text, url, cls = "btn") => (
    <a className={cls} href={"#" + url}>
      {text}
      <ArrowUpRight size={19} />
    </a>
  );
  const top = (tag, title, desc) => (
    <div className="intro">
      <small>{tag}</small>
      <h1>
        {title}
        <em>.</em>
      </h1>
      <p>{desc}</p>
    </div>
  );
  const faq = (
    <div className="questions">
      {questions.map((q, i) => {
        let [a, b] = q[lang].split("|");
        return (
          <details key={i}>
            <summary>
              {a}
              <Plus />
            </summary>
            <p>{b}</p>
          </details>
        );
      })}
    </div>
  );
  const process = (
    <div className="process">
      {steps.map((s, i) => {
        let [t, d] = s[lang].split("|");
        return (
          <article key={i}>
            <small> / {num(i)}</small>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        );
      })}
    </div>
  );
  const cards = (
    <div className="cards">
      {paths.map((key, i) => {
        let Icon = icons[i];
        return (
          <a key={key} href={"#" + key}>
            <Icon size={30} />
            <ArrowUpRight />
            <h3>{labels[key]}</h3>
            <p>{services[i][lang].split("|")[1]}</p>
          </a>
        );
      })}
    </div>
  );
  const featured = ["software","web","integrations","data","quality","support"];
  const featuredCards = <div className="cards featured-cards">{featured.map(key => {
    const i = paths.indexOf(key), Icon = icons[i];
    return <a key={key} href={"#"+key}><Icon size={28}/><ArrowUpRight size={19}/><h3>{labels[key]}</h3><p>{services[i][lang].split("|")[1]}</p></a>;
  })}</div>;
  const examples = [
    [Layers, "software", tr("Business workflow automation|Automatisierung von Geschäftsabläufen|Automatisation des processus|Automazione dei processi"), tr("Replace repetitive spreadsheet updates with a central application, validation rules and exportable reports.|Ersetzen Sie wiederkehrende Tabellenarbeit durch eine zentrale Anwendung mit Prüfregeln und Berichten.|Remplacez les opérations répétitives sur tableur par une application centralisée, avec des validations et des rapports.|Sostituisci le operazioni ripetitive sui fogli di calcolo con un'applicazione, controlli e report.")],
    [Database, "integrations", tr("API and data integration|API- und Datenintegration|Intégration API et données|Integrazione API e dati"), tr("Connect business applications and databases so records stay consistent, traceable and easy to report on.|Verbinden Sie Geschäftsanwendungen und Datenbanken für konsistente, nachvollziehbare Daten und Berichte.|Reliez vos applications et bases de données pour des informations cohérentes et traçables.|Collega applicazioni e database per dati coerenti e tracciabili.")],
    [ShieldCheck, "quality", tr("Software testing and validation|Softwaretests und Validierung|Tests et validation logiciel|Test e validazione software"), tr("Automate checks for critical workflows, collect test results and make release decisions with clearer evidence.|Automatisieren Sie kritische Tests, sammeln Sie Ergebnisse und verbessern Sie Release-Entscheidungen.|Automatisez les tests essentiels, collectez les résultats et fiabilisez les décisions de livraison.|Automatizza i test critici, raccogli i risultati e migliora le decisioni di rilascio.")]
  ];
  const work = <div className="cards example-cards">{examples.map(([Icon,key,title,desc]) => <a key={key} href={"#"+key}><Icon size={28}/><ArrowUpRight size={19}/><small>{tr("Illustrative use case|Beispielhafter Einsatz|Exemple illustratif|Esempio illustrativo")}</small><h3>{title}</h3><p>{desc}</p></a>)}</div>;
  return (
    <>
      <header className={!home || scrolled || menu ? "solid" : ""}>
        <div className="wrap bar">
          <Logo />
          <nav className={menu ? "open" : ""} onClick={() => toggle(false)}>
            {Object.entries(nav).filter(([k]) => k !== "faq").map(([k, v]) => (
              <a
                key={k}
                href={"#" + k}
                aria-current={
                  (id >= 0 ? "capabilities" : here) === k
                    ? "page"
                    : undefined
                }
              >
                {v}
              </a>
            ))}
            <a className="mobile" href="#contact">
              {contact}
            </a>
          </nav>
          <div className="right">
            <label className="language">
              <Globe size={16} />
              {languages[lang]}
              <ChevronDown size={14} />
              <select
                aria-label="Language"
                value={lang}
                onChange={(e) => {
                  setLang(+e.target.value);
                  let url = new URL(location);
                  url.searchParams.set(
                    "lang",
                    languages[e.target.value].toLowerCase(),
                  );
                  history.replaceState({}, "", url);
                }}
              >
                {languages.map((l, i) => (
                  <option key={l} value={i}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            {button(tr("Let's talk|Kontakt|Contact|Contatti"), "contact")}
            <button
              className="mobile"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main key={here}>
        {home ? (
          <>
            <section
              className={"hero slide" + slide + (autoSlide ? " auto-playing" : "")}
              aria-roledescription="carousel"
              aria-label={tr("Featured scenes|Highlights|Scènes à la une|Scene in evidenza")}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  moveSlide(e.key === "ArrowRight" ? 1 : -1);
                }
              }}
              onMouseEnter={() => autoSet(false)}
              onFocusCapture={(e) => { if (!e.target.closest(".carousel-play")) autoSet(false); }}
              onTouchStart={(e) => {
                if (e.touches.length !== 1) { touchStart.current = null; return; }
                const t = e.touches[0];
                touchStart.current = [t.clientX, t.clientY];
              }}
              onTouchCancel={() => { touchStart.current = null; }}
              onTouchEnd={(e) => {
                const start = touchStart.current;
                touchStart.current = null;
                if (!start || !e.changedTouches.length) return;
                const [x,y] = start, t = e.changedTouches[0], dx = t.clientX-x, dy=t.clientY-y;
                if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)*1.6) moveSlide(dx < 0 ? 1 : -1);
              }}
            >
              <img
                key={slide}
                className="back"
                src={pics[slide] + ".jpg"}
                alt=""
                fetchPriority="high"
                onError={(e) => { if (!e.currentTarget.src.endsWith(".webp")) e.currentTarget.src = pics[slide] + ".webp"; }}
              />
              <div className="wrap heroInner">
                <div className="copy" key={slide} aria-live={autoSlide ? "off" : "polite"}>
                  <small>
                    <i />
                    {tr(
                      "Software development studio|Studio für Softwareentwicklung|Studio de développement logiciel|Studio di sviluppo software",
                    )}
                  </small>
                  <h1>
                    {heads[slide][lang].split("/")[0]}
                    <br />
                    <span className="hero-accent">{heads[slide][lang].split("/")[1]}</span>
                    <em>.</em>
                  </h1>
                  <p>{descriptions[slide][lang]}</p>
                  <div className="buttons">
                    {button(start, "contact")}
                    {button(
                      tr(
                        "Explore services|Leistungen|Nos services|Scopri i servizi",
                      ),
                      "capabilities",
                      "ghost",
                    )}
                  </div>
                </div>
                <div className="controls">
                  <div>
                    <b className="scene-count">{num(slide)}</b>
                    {pics.map((x, i) => (
                      <button
                        className="dash"
                        key={x}
                        aria-pressed={slide === i}
                        aria-label={heads[i][lang].replace("/", " ")}
                        onClick={() => selectSlide(i)}
                      />
                    ))}
                    03
                  </div>
                  <div className="carousel-actions">
                    <button type="button" className="circle carousel-play" aria-label={autoSlide ? tr("Pause slides|Slides pausieren|Mettre en pause|Metti in pausa") : tr("Play slides|Slides abspielen|Lancer les slides|Riproduci slide")} onClick={() => autoSet(current => !current)}>{autoSlide ? <Pause size={19}/> : <Play size={19}/>}</button>
                    {[-1, 1].map((n) => (
                      <button
                        className="circle"
                        key={n}
                        aria-label={
                          n === 1
                            ? tr("Next|Weiter|Suivant|Avanti")
                            : tr("Previous|Zurück|Précédent|Indietro")
                        }
                        onClick={() => moveSlide(n)}
                      >
                        {n === 1 ? <ArrowRight /> : <ArrowLeft />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
            <div className="stack" aria-label={tr("Technology capabilities|Technologien|Technologies|Tecnologie")}>
              {[
                siDotnet,
                siReact,
                siTypescript,
                siPython,
                siPostgresql,
                siGit,
              ].map((s) => (
                <span key={s.title}>
                  <svg width="25" viewBox="0 0 24 24">
                    <path d={s.path} />
                  </svg>
                  {s.title}
                </span>
              ))}
            </div>
            <section className="wrap services block">
              <small>{nav.capabilities}</small>
              <div className="row">
                <h2>
                  {tr(
                    "What we build|Was wir entwickeln|Nos métiers|Cosa creiamo",
                  )}
                  <em>.</em>
                </h2>
                {button(
                  tr(
                    "All services|Alle Leistungen|Tous les services|Tutti i servizi",
                  ),
                  "capabilities",
                  "link",
                )}
              </div>
              <p className="section-lead">{tr("Practical engineering for new projects and existing systems, from an initial prototype to a maintained application.|Praxisnahe Entwicklung für neue Projekte und bestehende Systeme, vom Prototyp bis zur gewarteten Anwendung.|Une ingénierie concrète pour les nouveaux projets et les systèmes existants, du prototype à la maintenance.|Ingegneria concreta per nuovi progetti e sistemi esistenti, dal prototipo alla manutenzione.")}</p>
              {featuredCards}
            </section>
            <ProjectBriefBuilder tr={tr} lang={lang} onPrepare={useProjectBrief} />
            <section className="wrap block example-section">
              <small>{tr("Solutions|Lösungen|Solutions|Soluzioni")}</small>
              <div className="row"><h2>{tr("Make everyday work easier|Den Arbeitsalltag erleichtern|Simplifier le travail quotidien|Semplifica il lavoro quotidiano")}<em>.</em></h2>{button(tr("Explore examples|Beispiele ansehen|Voir les exemples|Vedi gli esempi"),"work","link")}</div>
              {work}
            </section>
            <section className="wrap block approachHome">
              <small>{nav.approach}</small>
              <div className="row">
                <h2>
                  {tr(
                    "How we work|So arbeiten wir|Notre approche|Come lavoriamo",
                  )}
                  <em>.</em>
                </h2>
                {button(nav.approach, "approach", "link")}
              </div>
              {process}
            </section>
            <section className="wrap block compact-faq">
              <div className="row"><h2>{tr("Questions before starting|Fragen vor dem Start|Questions avant de commencer|Domande prima di iniziare")}<em>.</em></h2>{button("FAQ","faq","link")}</div>
              {faq}
            </section>
          </>
        ) : (
          <div className="wrap inner">
            {here === "careers" && <Careers tr={tr} />}
            {here === "capabilities" && (
              <>
                {top(
                  "Ostrotic / " + nav.capabilities,
                  tr(
                    "Our services|Unsere Leistungen|Nos services|I nostri servizi",
                  ),
                  tr(
                    "Choose a service to see what we can deliver, the tools we use and an example project.|Entdecken Sie Beispiele, Ergebnisse und Technologien für jede Leistung.|Découvrez les exemples, livrables et technologies de chaque service.|Scopri esempi, risultati e tecnologie per ogni servizio.",
                  ),
                )}
                {cards}
                <Delivery tr={tr} />
              </>
            )}
            {id >= 0 && (
              <>
                <a className="link" href="#capabilities">
                  <ArrowLeft />
                  {nav.capabilities}
                </a>
                {top(
                  "Ostrotic / " + num(id),
                  labels[here],
                  services[id][lang].split("|")[1],
                )}
                <div className="split">
                  <div>
                    <h3>
                      {tr(
                        "Project deliverables|Projektergebnisse|Livrables|Risultati",
                      )}
                    </h3>
                    {detail[id][lang].split("|").map((d) => (
                      <div className="line" key={d}>
                        <CircleCheck />
                        {d}
                      </div>
                    ))}
                    <p>{stack[id]}</p>
                  </div>
                  <aside>
                    <small>
                      {tr("Example project|Beispielprojekt|Exemple|Esempio")}
                    </small>
                    <h3>
                      {[
                        tr(
                          "Order tracking portal|Auftragsportal|Suivi des commandes|Portale ordini",
                        ),
                        tr(
                          "Multilingual service website|Mehrsprachige Website|Site multilingue|Sito multilingue",
                        ),
                        tr("Mobile service request concept|Mobiles Serviceanfrage-Konzept|Concept de demande mobile|Concetto di richiesta mobile"),
                        tr(
                          "Payment reconciliation API|API für Zahlungsabgleich|API de rapprochement|API di riconciliazione",
                        ),
                        tr(
                          "Booking prototype|Buchungsprototyp|Prototype de réservation|Prototipo prenotazioni",
                        ),
                        tr(
                          "Release readiness dashboard|Release-Dashboard|Tableau de validation|Pannello di rilascio",
                        ),
                      ][id] ?? additions[id - 6]?.[3 + lang].split("|")[5]}
                    </h3>
                    <a
                      className="btn"
                      href="#contact"
                      onClick={() => {
                        prepare([]);
                        setProjectBrief("");
                        choose(String(id));
                      }}
                    >
                      {start}
                      <ArrowUpRight />
                    </a>
                  </aside>
                </div>
                <section className="block">{process}</section>
                {button(
                  labels[paths[(id + 1) % paths.length]],
                  paths[(id + 1) % paths.length],
                  "link",
                )}
              </>
            )}
            {here === "work" && (
              <>
                {top(
                  "Ostrotic / " + nav.work,
                  tr("Solution examples|Lösungsbeispiele|Exemples de solutions|Esempi di soluzioni"),
                  tr(
                    "Explore practical ways software can solve business problems. These are illustrative concepts, not claimed client projects.|Entdecken Sie praktische Softwarelösungen. Dies sind illustrative Konzepte, keine Referenzprojekte.|Découvrez comment le logiciel peut résoudre des problèmes concrets. Ces concepts sont illustratifs, pas des références clients.|Scopri come il software può risolvere problemi concreti. Sono esempi illustrativi, non progetti per clienti.",
                  ),
                )}
                {work}
                <section className="block"><Delivery tr={tr} /></section>
              </>
            )}
            {here === "approach" && (
              <>
                {top(
                  "Ostrotic / " + nav.approach,
                  tr("Our studio|Unser Studio|Notre studio|Il nostro studio"),
                  tr(
                    "Ostrotic Technologies is an independent software development studio focused on business applications, data integration and reliable delivery. We welcome projects from businesses in Germany, Switzerland and beyond.|Ostrotic Technologies ist ein unabhängiges Softwarestudio für Geschäftsanwendungen, Datenintegration und zuverlässige Umsetzung. Wir unterstützen Projekte in Deutschland, der Schweiz und darüber hinaus.|Ostrotic Technologies est un studio indépendant spécialisé dans les applications métier, l’intégration de données et la livraison fiable. Nous accueillons des projets en Allemagne, en Suisse et ailleurs.|Ostrotic Technologies è uno studio indipendente specializzato in applicazioni aziendali, integrazione dati e consegna affidabile. Accogliamo progetti in Germania, Svizzera e oltre.",
                  ),
                )}
                <img className="banner" src="studio.jpg" alt="" loading="lazy" />
                <h2>
                  {tr(
                    "Our process|Unser Prozess|Notre méthode|Il nostro metodo",
                  )}
                  <em>.</em>
                </h2>
                {process}
                <Delivery tr={tr} />
                <br />
                {button(nav.work, "work", "link")}
              </>
            )}
            {here === "faq" && (
              <>
                {top(
                  "Ostrotic / FAQ",
                  tr(
                    "Common questions|Häufige Fragen|Questions fréquentes|Domande frequenti",
                  ),
                )}
                {faq}
              </>
            )}
            {here === "contact" && (
              <div className="split">
                <div>
                  {top(
                    "Ostrotic / " + contact,
                    tr("Let’s talk|Kontakt|Parlons-en|Parliamone"),
                    tr(
                      "Tell us what you want to build, who will use it and when you need it.|Was möchten Sie entwickeln, für wen und bis wann?|Que voulez-vous créer, pour qui et pour quand ?|Cosa vuoi creare, per chi ed entro quando?",
                    ),
                  )}
                  <p className="muted-contact">{tr("A short description is enough to get the conversation started.|Eine kurze Beschreibung genügt für den ersten Austausch.|Une courte description suffit pour commencer.|Una breve descrizione basta per iniziare.")}</p>
                  <ContactDetails tr={tr}/>
                  <div className="contact-region"><Globe size={16}/>{tr("Germany, Switzerland & remote projects|Deutschland, Schweiz & Remote-Projekte|Allemagne, Suisse et projets à distance|Germania, Svizzera e progetti da remoto")}</div>
                  <aside className="contact-summary">
                    <h3>{tr("What to include|Was Sie angeben können|Ce qu’il faut inclure|Cosa includere")}</h3>
                    {[tr("Your business challenge or existing system|Ihre Aufgabe oder Ihr bestehendes System|Votre besoin ou système existant|Il tuo problema o sistema esistente"),tr("The desired result|Das gewünschte Ergebnis|Le résultat souhaité|Il risultato desiderato"),tr("Your preferred timeline and budget|Ihr Zeitrahmen und Budget|Vos délais et votre budget|Tempi e budget")].map(t=><div className="line" key={t}><Check size={18}/><span>{t}</span></div>)}
                    <p>{tr("Remote collaboration · Germany, Switzerland and beyond|Remote-Zusammenarbeit · Deutschland, Schweiz und weitere Länder|Collaboration à distance · Allemagne, Suisse et ailleurs|Collaborazione a distanza · Germania, Svizzera e oltre")}</p>
                  </aside>
                </div>
                <Inquiry {...{ tr, lang, service, choose, plan, prepare, projectBrief, setProjectBrief }} />
              </div>
            )}
            {here === "privacy" && (
              <>
                {top(
                  "Ostrotic / " + privacy,
                  privacy,
                  tr(
                    "Our hosting providers may log technical access data such as your IP address. This site sets no advertising cookies. Language preferences are stored in the URL.|Unsere Hostinganbieter können IP-Adressen protokollieren. Keine Werbe-Cookies. Die Sprache steht in der URL.|Nos hébergeurs peuvent enregistrer votre adresse IP. Aucun cookie publicitaire. La langue est dans l’URL.|I nostri fornitori di hosting possono registrare il tuo IP. Nessun cookie pubblicitario. La lingua è nell’URL.",
                  ),
                )}
                <p>{canSend
                  ? tr("When you submit, we use Google’s email service to forward your inquiry to our private inbox for responding to you. Please do not include confidential information.|Beim Senden leiten wir Ihre Anfrage über den E-Mail-Dienst von Google an unser privates Anfragepostfach weiter, um Ihnen zu antworten. Bitte geben Sie keine vertraulichen Daten an.|Lors de l’envoi, nous utilisons le service de messagerie de Google pour transmettre votre demande à notre boîte de réception privée afin de vous répondre. Ne transmettez pas de données confidentielles.|Al momento dell’invio utilizziamo il servizio email di Google per inoltrare la richiesta alla nostra casella privata e risponderti. Non inviare informazioni riservate.")
                  : tr("The inquiry builder runs locally. Your information is not sent automatically. If you open the email draft, your email application prepares a message; you decide whether to send it.|Der Anfrage-Editor arbeitet lokal. Ihre Daten werden nicht automatisch gesendet. Beim Öffnen des E-Mail-Entwurfs erstellt Ihr E-Mail-Programm eine Nachricht; Sie entscheiden über den Versand.|Le formulaire fonctionne localement. Aucun envoi automatique. Votre messagerie prépare un brouillon que vous choisissez d’envoyer ou non.|Il modulo funziona localmente. Nessun invio automatico. L’app email prepara una bozza e sei tu a decidere se inviarla.")}</p>
                <br />
                {canSend && <><a href="https://policies.google.com/privacy">Google ↗</a> ·{" "}</>}
                <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                  GitHub ↗
                </a>
              </>
            )}
          </div>
        )}
      </main>
      <footer>
        <div className="wrap">
          {here !== "contact" && here !== "careers" && (
            <div className="row">
              <h2>
                {tr(
                  "Have a project in mind?|Projekt geplant?|Un projet en tête ?|Hai un progetto?",
                )}
              </h2>
              {button(start, "contact")}
            </div>
          )}
          <div className="footer-grid">
            <div className="footer-brand"><Logo/><p>{tr("Practical software development, automation and integration for businesses.|Praxisnahe Softwareentwicklung, Automatisierung und Integration für Unternehmen.|Développement logiciel, automatisation et intégration pour les entreprises.|Sviluppo software, automazione e integrazione per le aziende.")}</p></div>
            <div className="footer-nav"><h3>{tr("Explore|Entdecken|Découvrir|Esplora")}</h3><div className="footer-navlinks">
            {Object.entries({ ...nav, contact, privacy }).map(([k, v]) => (
              <a key={k} href={"#" + k}>{v}</a>
            ))}
            </div></div>
            <div className="footer-contact"><h3>{tr("Get in touch|Kontakt aufnehmen|Nous contacter|Contattaci")}</h3><ContactDetails tr={tr} compact/></div>
          </div>
          <div className="footer-bottom"><span>{tr("Software development studio|Studio für Softwareentwicklung|Studio de développement logiciel|Studio di sviluppo software")}</span><button aria-label={tr("Back to top|Nach oben|Retour en haut|Torna in alto")} onClick={() => window.scrollTo({top:0,behavior:"smooth"})}><ArrowUp size={18}/></button></div>
          <p>
            © {new Date().getFullYear()} Ostrotic Technologies ·{" "}
            {tr(
              "Independent studio · Business registration pending|Unabhängiges Studio · Gewerbliche Registrierung ausstehend|Studio indépendant · Enregistrement en attente|Studio indipendente · Registrazione in corso",
            )}
          </p>
        </div>
      </footer>
    </>
  );
}
function InquirySuccess({ tr, formRef, onNew }) {
  const dialogRef = React.useRef(null);
  const closeRef = React.useRef(null);
  const newRef = React.useRef(null);
  const heading = tr("Message sent successfully!|Nachricht erfolgreich gesendet!|Message envoyé avec succès !|Messaggio inviato con successo!");
  const message = tr("Thank you for getting in touch. We’ve received your inquiry and will get back to you shortly.|Vielen Dank für Ihre Nachricht. Wir haben Ihre Anfrage erhalten und melden uns in Kürze bei Ihnen.|Merci de nous avoir contactés. Nous avons reçu votre demande et vous répondrons prochainement.|Grazie per averci contattato. Abbiamo ricevuto la tua richiesta e ti risponderemo al più presto.");
  const closeLabel = tr("Close|Schließen|Fermer|Chiudi");
  useEffect(() => {
    const el = dialogRef.current;
    // This component only mounts after the server confirms delivery.
    if (el && typeof el.showModal === "function" && !el.open) {
      try {
        el.showModal();
        closeRef.current?.focus({ preventScroll: true });
      } catch { /* The inline success card remains accessible if a browser cannot open a dialog. */ }
    }
    return () => {
      if (el?.open) el.close();
    };
  }, []);
  return (
    <div className="inquiry-success-card" ref={formRef} role="status">
      <span className="inquiry-success-icon"><Check size={31} aria-hidden="true"/></span>
      <h3>{heading}</h3>
      <p>{message}</p>
      <button className="btn" ref={newRef} onClick={onNew}>{tr("New inquiry|Neue Anfrage|Nouvelle demande|Nuova richiesta")}<ArrowUpRight size={18}/></button>
      <dialog className="inquiry-success-dialog" ref={dialogRef} aria-labelledby="inquiry-confirm-title" aria-describedby="inquiry-confirm-description" onClose={() => requestAnimationFrame(() => newRef.current?.focus({ preventScroll: true }))}>
        <button type="button" className="inquiry-dialog-close" aria-label={closeLabel} onClick={() => dialogRef.current?.close()}><X size={21} aria-hidden="true"/></button>
        <span className="inquiry-success-icon"><Check size={37} aria-hidden="true"/></span>
        <p className="inquiry-confirm-kicker">{tr("INQUIRY RECEIVED|ANFRAGE ERHALTEN|DEMANDE REÇUE|RICHIESTA RICEVUTA")}</p>
        <h2 id="inquiry-confirm-title">{heading}</h2>
        <p id="inquiry-confirm-description">{message}</p>
        <button type="button" className="btn inquiry-confirm-button" ref={closeRef} onClick={() => dialogRef.current?.close()}>{tr("Done|Fertig|Terminé|Fatto")}<Check size={18} aria-hidden="true"/></button>
      </dialog>
    </div>
  );
}
function localDateString(now = new Date()) {
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
}
function Inquiry({ tr, lang, service, choose, plan, prepare, projectBrief, setProjectBrief }) {
  const [state, set] = useState(""),
    [draft, save] = useState("");
  const reviewing = ["review", "error", "busy"].includes(state);
  const formRef = React.useRef(null);
  const payloadRef = React.useRef(null), sendingRef = React.useRef(false);
  const [brief, update] = useState(() =>
    projectBrief || plan
      .map(
        (i) =>
          services[i][lang].split("|")[0] +
          "\n" +
          detail[i][lang]
            .split("|")
            .map((s) => "• " + s)
            .join("\n"),
      )
      .join("\n\n"),
  );
  useEffect(() => {
    if (state === "review" || state === "sent" || state === "error")
      formRef.current?.scrollIntoView({ block: "start" });
  }, [state]);

  function submit(e) {
    e.preventDefault();
    if (state === "review") { sendInquiry(); return; }
    if (state === "error" || sendingRef.current) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data._honey || state === "busy") return;
    if (!data.name.trim() || !data.message.trim()) {
      set("invalid");
      return;
    }
    data.service =
      services[service]?.[lang].split("|")[0] ||
      tr(
        "General inquiry|Allgemeine Anfrage|Demande générale|Richiesta generale",
      );
    save(
      Object.entries(data)
        .filter(([k]) => k !== "_honey")
        .map(
          ([k, v]) =>
            (({
              name: tr("Name|Name|Nom|Nome"),
              email: "Email",
              company: tr("Company|Firma|Entreprise|Azienda"),
              service: tr("Service|Leistung|Service|Servizio"),
              budget: "Budget (CHF)",
              target: tr("Launch|Zieltermin|Lancement|Lancio"),
              message: tr("Project|Projekt|Projet|Progetto"),
            })[k] || k) +
            " — " +
            (v || "—"),
        )
        .join("\n"),
    );
    // The second step must not revalidate controls that are hidden in the review view.
    // Use the same validated values displayed in the review, even if mobile autofill fires later.
    payloadRef.current = { ...data };
    set("review");
  }

  async function sendInquiry() {
    if (!canSend || state !== "review" || sendingRef.current || !payloadRef.current) return;
    sendingRef.current = true;
    const data = payloadRef.current;
    set("busy");
    try {
      const r = await fetch(
        "inquiry.ashx",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
          ...(typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function" ? { signal: AbortSignal.timeout(50000) } : {}),
        },
      );
      const result = await r.json();
      if (
        !r.ok ||
        String(result.success) !== "true" ||
        /activat|confirm your email/i.test(result.message)
      )
        throw Error();
      set("sent");
    } catch {
      set("error");
    } finally {
      sendingRef.current = false;
    }
  }
  if (state === "sent")
    return <InquirySuccess tr={tr} formRef={formRef} onNew={() => {
      choose("");
      prepare([]);
      setProjectBrief("");
      update("");
      save("");
      payloadRef.current = null;
      set("");
    }} />;
  return (
    <form
      ref={formRef}
      className={reviewing ? "reviewing" : ""}
      onSubmit={submit}
      onChange={() => state === "invalid" && set("")}
    >
      <fieldset disabled={state === "busy"}>
        <div className="wide stage">
          <small>{reviewing ? "02 / 02" : "01 / 02"}</small>
          <h3>
            {reviewing
              ? tr(
                  "Review your inquiry|Anfrage prüfen|Vérifier la demande|Verifica richiesta",
                )
              : tr(
                  "Project details|Projektdetails|Votre projet|Dettagli progetto",
                )}
          </h3>
          <p className="form-hint">{reviewing
            ? tr("Check your details before sending. You can make changes at any time.|Prüfen Sie Ihre Angaben vor dem Senden. Änderungen sind jederzeit möglich.|Vérifiez vos informations avant l’envoi. Vous pouvez les modifier.|Controlla i dati prima dell’invio. Puoi modificarli.")
            : tr("Fields marked * are required. Tell us a little about what you need.|Pflichtfelder sind mit * markiert. Beschreiben Sie kurz Ihr Anliegen.|Les champs marqués * sont obligatoires. Décrivez brièvement votre besoin.|I campi con * sono obbligatori. Descrivi brevemente la tua richiesta.")}</p>
        </div>
        <input name="_honey" type="hidden" />
        <label>
          {tr("Your name|Ihr Name|Nom|Nome")} *
          <input autoComplete="name" name="name" required maxLength="100" />
        </label>
        <label>
          Email *
          <input
            autoComplete="email"
            type="email"
            name="email"
            required
            maxLength="160"
          />
        </label>
        <label>
          {tr("Service|Leistung|Service|Servizio")}
          <select
            name="service"
            value={service}
            onChange={(e) => choose(e.target.value)}
          >
            <option value="">
              {tr("Not sure yet|Noch offen|À définir|Da definire")}
            </option>
            {services.map((s, i) => (
              <option key={i} value={i}>
                {s[lang].split("|")[0]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {tr("Budget|Budget|Budget|Budget")} (CHF)
          <select name="budget">
            <option value="">{tr("Not decided|Noch offen|À définir|Da definire")}</option>
            {["< 500", "500 – 1,500", "1,500 – 5,000", "5,000 – 15,000", "15,000 +"].map(
              (b) => (
                <option key={b}>{b}</option>
              ),
            )}
          </select>
        </label>
        <label>
          {tr("Company|Firma|Entreprise|Azienda")}
          <input name="company" maxLength="120" autoComplete="organization" />
        </label>
        <label>
          {tr("Target launch|Zieltermin|Date de lancement|Data di lancio")}
          <input
            type="date"
            name="target"
            min={localDateString()}
          />
        </label>
        <label className="wide">
          {tr(
            "Tell us about your project|Ihr Projekt|Votre projet|Il tuo progetto",
          )}{" "}
          *
          <textarea
            value={brief}
            onChange={(e) => update(e.target.value)}
            required
            name="message"
            rows="5"
            placeholder={tr("Example: automate our Excel reports, connect two systems, or build a customer portal. What is the desired result?|Beispiel: Excel-Berichte automatisieren, Systeme verbinden oder ein Kundenportal entwickeln. Was ist das gewünschte Ergebnis?|Exemple : automatiser des rapports Excel, connecter deux systèmes ou créer un portail client. Quel est le résultat souhaité ?|Esempio: automatizzare report Excel, collegare due sistemi o creare un portale clienti. Qual è il risultato desiderato?")}
            maxLength="3500"
          />
        </label>
        <p className="wide">
          {canSend
            ? tr("Your details are sent securely to our inquiry inbox using Google’s email service. Please omit sensitive information.|Ihre Angaben werden über den E-Mail-Dienst von Google sicher an unser Anfragepostfach übermittelt. Bitte keine sensiblen Daten angeben.|Vos informations sont envoyées de manière sécurisée à notre messagerie via le service de Google. Évitez les données sensibles.|Le informazioni vengono inviate in modo sicuro tramite il servizio email di Google. Evita dati sensibili.")
            : tr("Review your project brief, then open it in your email app or download a copy. No details are sent automatically.|Prüfen Sie Ihre Anfrage und öffnen Sie diese in Ihrem E-Mail-Programm oder speichern Sie eine Kopie. Es wird nichts automatisch gesendet.|Vérifiez votre demande, puis ouvrez-la dans votre messagerie ou téléchargez une copie. Aucun envoi automatique.|Verifica la richiesta, poi aprila nell’app email o scarica una copia. Nessun invio automatico.")}
          {canSend && <span> · <a href="#privacy">{tr("Privacy information|Datenschutz|Confidentialité|Privacy")}</a></span>}
        </p>
        {["review", "error", "busy"].includes(state) && (
          <div className="wide review">
            <pre>{draft}</pre>
            <button
              type="button"
              className="link edit"
              onClick={() => {
                payloadRef.current = null;
                set("");
                requestAnimationFrame(() =>
                  formRef.current?.querySelector("[name=name]").focus(),
                );
              }}
            >
              <ArrowLeft size={16} />
              {tr("Edit details|Angaben ändern|Modifier|Modifica")}
            </button>
            {(!canSend || state === "error") && <a className="btn email-brief" href={emailHref(draft)}><Mail size={18}/>{tr("Open email draft|E-Mail-Entwurf öffnen|Ouvrir le brouillon|Apri bozza email")}<ArrowUpRight size={18}/></a>}
            <a
              className="link"
              download="Ostrotic.txt"
              href={
                "data:text/plain;charset=utf-8," + encodeURIComponent(draft)
              }
            >
              {tr("Save brief|Anfrage speichern|Enregistrer|Salva")} ↓
            </a>
          </div>
        )}
        <button
          className="btn wide"
          type={reviewing ? "button" : "submit"}
          onClick={state === "review" ? sendInquiry : undefined}
          hidden={state === "error" || (!canSend && reviewing)}
          disabled={state === "error" || (!canSend && reviewing)}
        >
          {state === "busy"
            ? "…"
            : state !== "review"
              ? tr(
                  "Review inquiry|Anfrage prüfen|Vérifier la demande|Verifica richiesta",
                )
              : tr("Send inquiry|Anfrage senden|Envoyer|Invia richiesta")}
          <ArrowUpRight />
        </button>
      </fieldset>
      <div role="status">
        {state === "invalid" &&
          tr(
            "Enter a name and message.|Name und Nachricht eingeben.|Ajoutez le nom et le message.|Inserisci nome e messaggio.",
          )}
        {state === "error" && (
          <>
            <p>
              {tr(
                "Delivery could not be confirmed. Save your brief, then edit and retry if needed.|Der Versand konnte nicht bestätigt werden. Speichern Sie Ihre Anfrage und versuchen Sie es bei Bedarf erneut.|L’envoi n’a pas pu être confirmé. Enregistrez votre demande puis réessayez si nécessaire.|Invio non confermato. Salva la richiesta e riprova se necessario.",
              )}
            </p>
          </>
        )}
      </div>
    </form>
  );
}
createRoot(document.getElementById("root")).render(<App />);

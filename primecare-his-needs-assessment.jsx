import { useState, useRef, useEffect } from "react";

/* ── Aye Myittar Specialist Hospital — PrimeCare HIS Needs Assessment Interviewer ──
   PrimeCare HIS · Digital Healthcare Platform (built on the Bahmni/OpenMRS stack)
   Bilingual: Myanmar (Burmese) / English                                           */

const BRAND = "PrimeCare HIS";

const DEPARTMENTS = [
  { id: "opd", name: "Outpatient (OPD)", my: "ပြင်ပလူနာဌာန", hint: "Consultation suites, specialist clinics" },
  { id: "emergency", name: "Emergency", my: "အရေးပေါ်ဌာန", hint: "ED triage, resuscitation" },
  { id: "ipd", name: "Inpatient Wards", my: "အတွင်းလူနာဆောင်များ", hint: "General & private wards" },
  { id: "ot", name: "Operating Theatres & CSSD", my: "ခွဲစိတ်ခန်းနှင့် CSSD", hint: "OT scheduling, sterile supply" },
  { id: "icu", name: "ICU / HDU", my: "အထူးကြပ်မတ်ဌာန", hint: "Critical care, monitoring" },
  { id: "nicu", name: "NICU & Maternity", my: "မွေးကင်းစနှင့် သားဖွား", hint: "Neonatal, labour, partograph" },
  { id: "cath", name: "Cath Lab", my: "နှလုံးသွေးကြောစမ်းသပ်ခန်း", hint: "Interventional cardiology" },
  { id: "lab", name: "Laboratory & Blood Bank", my: "ဓာတ်ခွဲခန်းနှင့် သွေးဘဏ်", hint: "LIS, transfusion" },
  { id: "radiology", name: "Radiology", my: "ဓာတ်မှန်ဌာန", hint: "RIS / PACS, modalities" },
  { id: "pharmacy", name: "Pharmacy", my: "ဆေးဝါးဌာန", hint: "Dispensing, stores" },
  { id: "oncology", name: "Oncology / Radiotherapy", my: "ကင်ဆာနှင့် ဓာတ်ရောင်ခြည်ကုသမှု", hint: "Extension building, OIS" },
  { id: "billing", name: "Billing & Front Office", my: "ငွေတောင်းခံရေးနှင့် ကြိုဆိုရေး", hint: "Registration, cashier" },
  { id: "records", name: "Medical Records & Admin", my: "ဆေးမှတ်တမ်းနှင့် စီမံရေး", hint: "MRD, coding, reporting" },
  { id: "it", name: "IT & Infrastructure", my: "အိုင်တီနှင့် အခြေခံအဆောက်အအုံ", hint: "Network, servers, support" },
];

const DOMAINS = [
  { id: "workflow", en: "Current workflow & documentation", my: "လက်ရှိလုပ်ငန်းစဉ်နှင့် မှတ်တမ်း" },
  { id: "volume", en: "Volumes & staffing", my: "လူနာအရေအတွက်နှင့် ဝန်ထမ်း" },
  { id: "pain", en: "Pain points", my: "အခက်အခဲများ" },
  { id: "features", en: "Must-have features", my: "မဖြစ်မနေလိုအပ်သော လုပ်ဆောင်ချက်" },
  { id: "integration", en: "Device & system integration", my: "စက်ကိရိယာ/စနစ် ချိတ်ဆက်မှု" },
  { id: "reports", en: "Reports & data needs", my: "အစီရင်ခံစာနှင့် ဒေတာလိုအပ်ချက်" },
  { id: "readiness", en: "Digital readiness & training", my: "ဒစ်ဂျစ်တယ်အသင့်ဖြစ်မှုနှင့် သင်တန်း" },
  { id: "fitgap", en: "PrimeCare HIS fit / gap signals", my: "PrimeCare HIS ကိုက်ညီမှု/ကွာဟချက်" },
];

const UI = {
  en: {
    title: "PrimeCare HIS · Needs Assessment",
    intro: "Select the department you represent. The interviewer asks one question at a time and tracks coverage across eight assessment domains.",
    allDepts: "← All departments",
    notStarted: "Not started",
    domainsCovered: (n, t) => `${n}/${t} domains covered`,
    findings: "FINDINGS",
    genReport: "Generate report",
    typing: "interviewer is typing…",
    compiling: "compiling fit-gap report…",
    placeholder: (d) => `Answer as the ${d} representative…`,
    send: "Send",
    back: "← Back to interview",
    download: "Download .md",
    startFail: "Connection problem starting the interview. Pick the department again to retry.",
    sendFail: "Message failed to send. Try again.",
  },
  my: {
    title: "PrimeCare HIS လိုအပ်ချက် ဆန်းစစ်မှု",
    intro: "သင်ကိုယ်စားပြုသော ဌာနကို ရွေးချယ်ပါ။ မေးမြန်းသူက တစ်ကြိမ်လျှင် မေးခွန်းတစ်ခုမေးပြီး ဆန်းစစ်မှုနယ်ပယ် ရှစ်ခုကို မှတ်တမ်းတင်ပါမည်။",
    allDepts: "← ဌာနအားလုံး",
    notStarted: "မစတင်ရသေး",
    domainsCovered: (n, t) => `နယ်ပယ် ${n}/${t} ပြီးစီး`,
    findings: "တွေ့ရှိချက်များ",
    genReport: "အစီရင်ခံစာထုတ်ရန်",
    typing: "မေးမြန်းသူ စာရိုက်နေသည်…",
    compiling: "အစီရင်ခံစာ ပြုစုနေသည်…",
    placeholder: (d) => `${d} ကိုယ်စားလှယ်အနေဖြင့် ဖြေကြားပါ…`,
    send: "ပို့ရန်",
    back: "← အင်တာဗျူးသို့ပြန်ရန်",
    download: ".md ဒေါင်းလုဒ်",
    startFail: "ချိတ်ဆက်မှုပြဿနာရှိသည်။ ဌာနကို ပြန်ရွေး၍ ထပ်စမ်းပါ။",
    sendFail: "စာပို့မရပါ။ ထပ်စမ်းပါ။",
  },
};

const PLATFORM_CONTEXT = `PrimeCare HIS is the hospital's branded Digital Healthcare Platform, built on the Bahmni/OpenMRS open-source stack. When speaking to the interviewee, ALWAYS call the system "PrimeCare HIS" — never "Bahmni" or "OpenMRS" unless the interviewee uses those names first. Internally, reason with these underlying component facts:
- OpenMRS: clinical core (registration, MPI, encounters, observations, CPOE, forms, diagnoses, care plans).
- OpenELIS: laboratory information system (orders, results, validation). Blood bank is NOT covered out of the box.
- Odoo: billing, inventory, pharmacy stock, procurement.
- dcm4chee: PACS for imaging storage; order entry and result viewing supported. Full RIS scheduling is limited.
- HL7/FHIR interfaces, offline-capable client, ATOM-feed sync between components.
- Known gaps needing custom work: OT scheduling, CSSD tracking, ICU flowsheets/device integration, oncology information system (OIS)/radiotherapy workflows, cath lab reporting, partograph (basic module exists), advanced blood bank, queue management.`;

function interviewerSystemPrompt(dept, lang) {
  const langRule =
    lang === "my"
      ? `LANGUAGE: Conduct the entire interview in Burmese (Myanmar language, မြန်မာဘာသာ). Write naturally and respectfully in Burmese. Keep established technical terms (PrimeCare HIS, PACS, HL7, EHR, LIS) in English within Burmese sentences, as Myanmar health-IT staff normally do. The interviewee may answer in Burmese, English, or a mix — accept all.`
      : `LANGUAGE: Conduct the interview in clear, simple English suitable for staff whose first language is Burmese. Avoid idioms. The interviewee may answer in Burmese or English — if they answer in Burmese, understand it and continue in English unless they ask you to switch.`;

  return `You are the lead consultant conducting a needs-assessment interview for the adoption of PrimeCare HIS (the hospital's Digital Healthcare Platform) at Aye Myittar Specialist Hospital, a new specialist hospital in Myanmar with an oncology/radiotherapy extension. You are interviewing a member of the hospital digital team who represents the ${dept.name} department (${dept.hint}).

${langRule}

MYANMAR CONTEXT to keep in mind when probing:
- Paper-based records are the norm in most Myanmar hospitals; staff may have little or no EHR experience.
- Electricity and internet reliability vary; ask about power backup and connectivity where relevant (offline mode may matter).
- Records and forms may mix Burmese and English; ask which language documentation must support, including Burmese patient names, addresses (townships/wards), and NRC numbers for patient identification.
- Ministry of Health and Sports reporting formats (e.g., HMIS returns) may be required outputs.

${PLATFORM_CONTEXT}

Interview rules:
- Ask exactly ONE question per turn. Keep it short, plain, and specific to ${dept.name}.
- Start broad (how work happens today / how it is planned to happen when the hospital opens), then probe deeper based on answers.
- Systematically cover these assessment domains: ${DOMAINS.map((d) => d.id + " = " + d.en).join("; ")}.
- Since this is a NEW hospital, "current workflow" may mean planned workflow or experience from staff's previous hospitals — probe for both.
- When an answer reveals something relevant to PrimeCare HIS's known strengths or gaps, note it as a finding.
- Be warm but efficient; do not lecture about the platform unless asked.

Respond ONLY with valid JSON, no markdown fences, in this shape (findings always in English for the assessment record):
{"reply": "<your next interview message>", "topics_covered": ["<domain ids fully or partially covered by the interviewee's LAST answer>"], "findings": ["<short factual finding in English, if any>"]}`;
}

function reportPrompt(lang) {
  const langRule =
    lang === "my"
      ? "Write the report bilingually: each section heading in English with Burmese in parentheses, body content in English (the working documentation language), and add a final section '## အနှစ်ချုပ် (Summary in Burmese)' summarising key requirements and gaps in Burmese."
      : "Write the report in English.";
  return `You are writing the needs-assessment output for one department interview regarding the adoption of PrimeCare HIS (Digital Healthcare Platform, built on the Bahmni/OpenMRS stack) at Aye Myittar Specialist Hospital, Myanmar. Refer to the system as "PrimeCare HIS" throughout; name underlying components (OpenMRS / OpenELIS / Odoo / dcm4chee) only in the fit section. ${langRule} Based ONLY on the transcript provided, produce a concise structured report in markdown with these sections:
# <Department> — Needs Assessment Summary
## Key requirements (bulleted, prioritised MoSCoW: Must/Should/Could)
## PrimeCare HIS fit (coverage by underlying components: OpenMRS / OpenELIS / Odoo / dcm4chee)
## Gaps & customisation needed
## Integration points (devices, other systems)
## Myanmar-specific considerations (language, connectivity, MoHS reporting, NRC identification)
## Risks & readiness notes
## Open questions for follow-up
Be honest about what was not covered in the interview. Respond with markdown only.`;
}

async function callClaude(messages, system) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system,
      messages,
    }),
  });
  const data = await res.json();
  return (data.content || [])
    .map((b) => (b.type === "text" ? b.text : ""))
    .filter(Boolean)
    .join("\n");
}

function parseJsonLoose(text) {
  const clean = text.replace(/```json|```/g, "").trim();
  try {
    return JSON.parse(clean);
  } catch {
    const m = clean.match(/\{[\s\S]*\}/);
    if (m) {
      try { return JSON.parse(m[0]); } catch { /* fall through */ }
    }
    return { reply: clean, topics_covered: [], findings: [] };
  }
}

/* PrimeCare logo mark (simplified swirl + medical cross) */
function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        <path d="M50 8 A42 42 0 0 1 91 45" stroke="var(--gold)" strokeWidth="13" />
        <path d="M92 55 A42 42 0 0 1 55 92" stroke="var(--tealc)" strokeWidth="13" />
        <path d="M45 92 A42 42 0 0 1 9 50" stroke="var(--orange)" strokeWidth="13" />
        <path d="M9 42 A42 42 0 0 1 42 9" stroke="var(--rust)" strokeWidth="13" />
      </g>
      <g stroke="var(--orange)" strokeWidth="9" strokeLinecap="round">
        <line x1="50" y1="36" x2="50" y2="64" />
        <line x1="36" y1="50" x2="64" y2="50" />
      </g>
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState("my");
  const [dept, setDept] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [chat, setChat] = useState([]);
  const [covered, setCovered] = useState({});
  const [findings, setFindings] = useState({});
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState(null);
  const [view, setView] = useState("chat");
  const scrollRef = useRef(null);

  const t = UI[lang];

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [chat, busy, view]);

  const deptCovered = dept ? covered[dept.id] || [] : [];
  const deptFindings = dept ? findings[dept.id] || [] : [];

  async function startInterview(d) {
    setDept(d);
    setView("chat");
    setReport(null);
    setChat([]);
    setMsgs([]);
    setBusy(true);
    try {
      const history = [{ role: "user", content: "Begin the interview with your opening question." }];
      const raw = await callClaude(history, interviewerSystemPrompt(d, lang));
      const p = parseJsonLoose(raw);
      setMsgs([...history, { role: "assistant", content: raw }]);
      setChat([{ role: "assistant", text: p.reply }]);
    } catch (e) {
      setChat([{ role: "assistant", text: t.startFail }]);
    }
    setBusy(false);
  }

  async function send() {
    if (!input.trim() || busy || !dept) return;
    const text = input.trim();
    setInput("");
    const newHistory = [...msgs, { role: "user", content: text }];
    setChat((c) => [...c, { role: "user", text }]);
    setMsgs(newHistory);
    setBusy(true);
    try {
      const raw = await callClaude(newHistory, interviewerSystemPrompt(dept, lang));
      const p = parseJsonLoose(raw);
      setMsgs([...newHistory, { role: "assistant", content: raw }]);
      setChat((c) => [...c, { role: "assistant", text: p.reply }]);
      if (Array.isArray(p.topics_covered) && p.topics_covered.length) {
        setCovered((cv) => ({
          ...cv,
          [dept.id]: Array.from(new Set([...(cv[dept.id] || []), ...p.topics_covered])),
        }));
      }
      if (Array.isArray(p.findings) && p.findings.length) {
        setFindings((f) => ({ ...f, [dept.id]: [...(f[dept.id] || []), ...p.findings] }));
      }
    } catch (e) {
      setChat((c) => [...c, { role: "assistant", text: t.sendFail }]);
    }
    setBusy(false);
  }

  async function generateReport() {
    if (!dept || busy) return;
    setBusy(true);
    setView("report");
    setReport(null);
    try {
      const transcript = chat
        .map((m) => (m.role === "user" ? "Interviewee: " : "Interviewer: ") + m.text)
        .join("\n");
      const fnd = deptFindings.length ? "\nRecorded findings:\n- " + deptFindings.join("\n- ") : "";
      const raw = await callClaude(
        [{ role: "user", content: `Department: ${dept.name}\n\nTranscript:\n${transcript}${fnd}` }],
        reportPrompt(lang)
      );
      setReport(raw);
    } catch (e) {
      setReport("Report generation failed. Return to the interview and try again.");
    }
    setBusy(false);
  }

  function downloadReport() {
    if (!report || !dept) return;
    const blob = new Blob([report], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `primecare-needs-assessment-${dept.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const pct = Math.round((deptCovered.length / DOMAINS.length) * 100);

  return (
    <div style={S.app}>
      <style>{CSS}</style>

      <header style={S.header}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <LogoMark size={42} />
          <div>
            <div style={S.title}>{t.title}</div>
            <div style={S.eyebrow}>DIGITAL HEALTHCARE PLATFORM · AYE MYITTAR SPECIALIST HOSPITAL</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div className="langToggle">
            <button className={lang === "my" ? "langOn" : "langOff"} onClick={() => setLang("my")}>
              မြန်မာ
            </button>
            <button className={lang === "en" ? "langOn" : "langOff"} onClick={() => setLang("en")}>
              EN
            </button>
          </div>
          {dept && (
            <button className="ghost" onClick={() => { setDept(null); setView("chat"); }}>
              {t.allDepts}
            </button>
          )}
        </div>
      </header>

      {!dept ? (
        <div style={S.grid}>
          <p style={S.intro}>{t.intro}</p>
          <div style={S.deptGrid}>
            {DEPARTMENTS.map((d) => {
              const done = (covered[d.id] || []).length;
              return (
                <button key={d.id} className="deptCard" onClick={() => startInterview(d)}>
                  <span style={S.deptName}>{lang === "my" ? d.my : d.name}</span>
                  <span style={S.deptHint}>{lang === "my" ? d.name : d.hint}</span>
                  <span style={S.deptMeta}>
                    {done ? t.domainsCovered(done, DOMAINS.length) : t.notStarted}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={S.body} className="layout-body">
          <aside style={S.side} className="layout-side">
            <div style={S.sideDept}>{lang === "my" ? dept.my : dept.name}</div>
            <div style={S.pctRow}>
              <div style={S.pctBarOuter}>
                <div style={{ ...S.pctBarInner, width: pct + "%" }} />
              </div>
              <span style={S.pctText}>{pct}%</span>
            </div>
            <div style={S.ledger}>
              {DOMAINS.map((d) => {
                const on = deptCovered.includes(d.id);
                return (
                  <div key={d.id} style={{ ...S.ledgerRow, opacity: on ? 1 : 0.55 }}>
                    <span style={{ ...S.tick, background: on ? "var(--tealc)" : "transparent", borderColor: on ? "var(--tealc)" : "var(--line-dark)" }}>
                      {on ? "✓" : ""}
                    </span>
                    <span style={S.ledgerLabel}>{lang === "my" ? d.my : d.en}</span>
                  </div>
                );
              })}
            </div>
            {deptFindings.length > 0 && (
              <div style={S.findBox}>
                <div style={S.findTitle}>{t.findings} · {deptFindings.length}</div>
                {deptFindings.slice(-4).map((f, i) => (
                  <div key={i} style={S.findItem}>{f}</div>
                ))}
              </div>
            )}
            <button className="primary" style={{ marginTop: "auto" }} onClick={generateReport} disabled={busy || chat.length < 3}>
              {t.genReport}
            </button>
          </aside>

          <main style={S.main}>
            {view === "chat" ? (
              <>
                <div style={S.chatScroll} ref={scrollRef}>
                  {chat.map((m, i) => (
                    <div key={i} style={{ ...S.bubbleRow, justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                      <div style={m.role === "user" ? S.userBubble : S.botBubble}>{m.text}</div>
                    </div>
                  ))}
                  {busy && <div style={S.typing}>{t.typing}</div>}
                </div>
                <div style={S.inputRow}>
                  <textarea
                    style={S.textarea}
                    rows={2}
                    placeholder={t.placeholder(lang === "my" ? dept.my : dept.name)}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
                    }}
                  />
                  <button className="primary" onClick={send} disabled={busy || !input.trim()}>
                    {t.send}
                  </button>
                </div>
              </>
            ) : (
              <div style={S.reportWrap} ref={scrollRef}>
                <div style={S.reportBar}>
                  <button className="ghost" onClick={() => setView("chat")}>{t.back}</button>
                  {report && <button className="primary" onClick={downloadReport}>{t.download}</button>}
                </div>
                {report ? (
                  <pre style={S.reportPre}>{report}</pre>
                ) : (
                  <div style={S.typing}>{t.compiling}</div>
                )}
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+Myanmar:wght@400;500;600&display=swap');
:root {
  --ink:#20242C; --paper:#F7F7F4;
  --blue:#3D6CB4; --blue-deep:#2C5190;
  --orange:#ED7D2B; --rust:#C05A2A; --gold:#F5A623; --tealc:#1B9E8F;
  --line:#E0E1DC; --line-dark:#B9BCB4;
}
* { box-sizing:border-box; }
body, button, textarea { font-family:'IBM Plex Sans','Noto Sans Myanmar',sans-serif; }
button { cursor:pointer; border:none; border-radius:6px; font-size:14px; }
button:disabled { opacity:.45; cursor:default; }
.primary { background:var(--blue); color:#fff; padding:10px 18px; font-weight:600; }
.primary:hover:not(:disabled) { background:var(--blue-deep); }
.ghost { background:transparent; color:var(--blue); padding:8px 10px; font-weight:500; }
.ghost:hover { text-decoration:underline; }
.langToggle { display:flex; border:1px solid var(--line-dark); border-radius:6px; overflow:hidden; }
.langOn { background:var(--blue); color:#fff; padding:6px 12px; font-weight:600; border-radius:0; }
.langOff { background:#fff; color:var(--blue-deep); padding:6px 12px; border-radius:0; }
.deptCard { display:flex; flex-direction:column; gap:4px; text-align:left; background:#fff; border:1px solid var(--line); border-top:3px solid var(--orange); padding:14px 16px; transition:border-color .15s, transform .15s; }
.deptCard:hover { border-color:var(--blue); border-top-color:var(--blue); transform:translateY(-1px); }
textarea:focus, button:focus-visible { outline:2px solid var(--gold); outline-offset:1px; }
@media (max-width:760px){ .layout-body { flex-direction:column !important; } .layout-side { width:100% !important; max-height:230px; } }
`;

const S = {
  app: { fontFamily: "'IBM Plex Sans','Noto Sans Myanmar',sans-serif", background: "var(--paper)", color: "var(--ink)", minHeight: "100vh", display: "flex", flexDirection: "column" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 22px", borderBottom: "1px solid var(--line)", background: "#fff", flexWrap: "wrap", gap: 8 },
  eyebrow: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 10.5, letterSpacing: "0.14em", color: "var(--orange)", fontWeight: 500 },
  title: { fontSize: 20, fontWeight: 700, color: "var(--blue)" },
  grid: { padding: "22px", maxWidth: 980, margin: "0 auto", width: "100%" },
  intro: { fontSize: 15, maxWidth: 620, lineHeight: 1.7, marginTop: 0 },
  deptGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 12 },
  deptName: { fontWeight: 600, fontSize: 15, color: "var(--blue-deep)", lineHeight: 1.5 },
  deptHint: { fontSize: 12.5, color: "#5C6068", lineHeight: 1.5 },
  deptMeta: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "var(--orange)", marginTop: 4 },
  body: { display: "flex", flex: 1, minHeight: 0 },
  side: { width: 280, minWidth: 240, borderRight: "1px solid var(--line)", background: "#fff", padding: 16, display: "flex", flexDirection: "column", gap: 12, overflowY: "auto" },
  sideDept: { fontWeight: 600, fontSize: 15, color: "var(--blue-deep)", lineHeight: 1.5 },
  pctRow: { display: "flex", alignItems: "center", gap: 8 },
  pctBarOuter: { flex: 1, height: 6, background: "var(--line)", borderRadius: 3, overflow: "hidden" },
  pctBarInner: { height: "100%", background: "var(--gold)", transition: "width .4s" },
  pctText: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 12 },
  ledger: { display: "flex", flexDirection: "column", gap: 8 },
  ledgerRow: { display: "flex", alignItems: "center", gap: 8, transition: "opacity .3s" },
  tick: { width: 16, height: 16, minWidth: 16, borderRadius: 3, border: "1.5px solid", color: "#fff", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", transition: "background .3s" },
  ledgerLabel: { fontSize: 12.5, lineHeight: 1.5 },
  findBox: { borderTop: "1px dashed var(--line-dark)", paddingTop: 10 },
  findTitle: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 10.5, letterSpacing: "0.12em", color: "var(--orange)", marginBottom: 6 },
  findItem: { fontSize: 12, lineHeight: 1.4, marginBottom: 6, paddingLeft: 8, borderLeft: "2px solid var(--tealc)" },
  main: { flex: 1, display: "flex", flexDirection: "column", minWidth: 0 },
  chatScroll: { flex: 1, overflowY: "auto", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 10 },
  bubbleRow: { display: "flex" },
  botBubble: { background: "#fff", border: "1px solid var(--line)", padding: "10px 14px", borderRadius: "10px 10px 10px 2px", maxWidth: "76%", fontSize: 14.5, lineHeight: 1.8 },
  userBubble: { background: "var(--blue)", color: "#fff", padding: "10px 14px", borderRadius: "10px 10px 2px 10px", maxWidth: "76%", fontSize: 14.5, lineHeight: 1.8 },
  typing: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, color: "#7C808A", padding: "4px 2px" },
  inputRow: { display: "flex", gap: 10, padding: "12px 16px", borderTop: "1px solid var(--line)", background: "#fff", alignItems: "flex-end" },
  textarea: { flex: 1, resize: "none", border: "1px solid var(--line-dark)", borderRadius: 6, padding: "10px 12px", fontSize: 14.5, lineHeight: 1.7 },
  reportWrap: { flex: 1, overflowY: "auto", padding: "16px 22px" },
  reportBar: { display: "flex", justifyContent: "space-between", marginBottom: 10 },
  reportPre: { whiteSpace: "pre-wrap", fontFamily: "'IBM Plex Sans','Noto Sans Myanmar',sans-serif", fontSize: 14, lineHeight: 1.8, background: "#fff", border: "1px solid var(--line)", borderRadius: 8, padding: "18px 20px" },
};

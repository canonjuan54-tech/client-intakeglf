import React from "react";
import { useState } from "react";

const FONTS_LINK = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Public+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap";

const INK = "#22301F";
const PAPER = "#F6F5EF";
const CARD = "#FCFBF7";
const BRASS = "#8C6A2E";
const BRASS_DARK = "#5F4A20";
const EMERALD = "#2F5233";
const EMERALD_LIGHT = "#E7EEE4";
const LINE = "#DAD5C4";
const MUTED = "#75705F";

const inputStyle = {
  width: "100%",
  padding: "11px 13px",
  borderRadius: 6,
  border: `1px solid ${LINE}`,
  background: "#fff",
  fontFamily: "'Public Sans', sans-serif",
  fontSize: 14.5,
  color: INK,
  outline: "none",
  boxSizing: "border-box",
};

function YesNo({ value, onChange }) {
  const opts = [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
  ];
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {opts.map((o) => {
        const selected = value === o.value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            style={{
              padding: "8px 20px",
              borderRadius: 6,
              border: selected ? `1.5px solid ${EMERALD}` : `1px solid ${LINE}`,
              background: selected ? EMERALD_LIGHT : "#fff",
              fontFamily: "'Public Sans', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: selected ? EMERALD : INK,
              cursor: "pointer",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function TextField({ value, onChange, placeholder, area }) {
  const Tag = area ? "textarea" : "input";
  return (
    <Tag
      value={value || ""}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      rows={area ? 3 : undefined}
      style={{ ...inputStyle, ...(area ? { resize: "vertical" } : {}) }}
    />
  );
}

function Question({ number, label, sub, children, indented }) {
  return (
    <div
      style={{
        padding: "18px 0",
        borderBottom: `1px solid ${LINE}`,
        marginLeft: indented ? 24 : 0,
        borderLeft: indented ? `2px solid ${BRASS}` : "none",
        paddingLeft: indented ? 16 : 0,
      }}
    >
      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        {number && (
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: BRASS_DARK, flexShrink: 0, paddingTop: 2 }}>
            {number}
          </span>
        )}
        <div>
          <div style={{ fontFamily: "'Public Sans', sans-serif", fontSize: 15, fontWeight: 500, color: INK, lineHeight: 1.4 }}>
            {label}
          </div>
          {sub && (
            <div style={{ fontFamily: "'Public Sans', sans-serif", fontSize: 12.5, color: MUTED, marginTop: 2 }}>
              {sub}
            </div>
          )}
        </div>
      </div>
      <div style={{ marginLeft: number ? 26 : 0 }}>{children}</div>
    </div>
  );
}

export default function App() {
  const [a, setA] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const set = (key) => (val) => setA((prev) => ({ ...prev, [key]: val }));

  const answered = (keys) => keys.every((k) => a[k] !== undefined && a[k] !== "");
  const requiredKeys = [
    "fullName", "email_or_phone", "estatePlanForSelf", "yearsInFlorida", "goalTimeframe",
    "hasExistingDocs", "isMarried", "ages", "occupation", "homeAddress", "hasChildren",
    "assetsOver10M", "isBusinessOwner",
  ];
  const contactOk = a.contact && (a.contact.email || a.contact.phone);
  const canSubmit =
    a.fullName &&
    contactOk &&
    a.estatePlanForSelf &&
    (a.estatePlanForSelf !== "no" || a.planBeneficiary) &&
    a.yearsInFlorida &&
    a.goalTimeframe &&
    a.hasExistingDocs &&
    a.isMarried &&
    a.ages &&
    a.occupation &&
    a.homeAddress &&
    a.hasChildren &&
    (a.hasChildren !== "yes" || a.childrenDetail) &&
    a.assetsOver10M &&
    a.isBusinessOwner &&
    (a.isBusinessOwner !== "yes" || a.numBusinesses);

  if (submitted) {
    return (
      <div style={{ minHeight: 400, background: PAPER, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <link rel="stylesheet" href={FONTS_LINK} />
        <div style={{ textAlign: "center", maxWidth: 420 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", border: `1.5px solid ${EMERALD}`, margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center", color: EMERALD, fontFamily: "'Fraunces', serif", fontSize: 22 }}>
            ✓
          </div>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 24, color: INK, margin: "0 0 8px" }}>
            Intake received
          </h2>
          <p style={{ fontFamily: "'Public Sans', sans-serif", fontSize: 14, color: MUTED, margin: "0 0 24px" }}>
            Thank you, {a.fullName ? a.fullName.split(" ")[0] : "there"}. We'll follow up using the contact details you provided.
          </p>
          <button
            onClick={() => { setSubmitted(false); setA({}); }}
            style={{ padding: "10px 20px", borderRadius: 6, border: `1px solid ${LINE}`, background: CARD, fontFamily: "'Public Sans', sans-serif", fontSize: 14, color: INK, cursor: "pointer" }}
          >
            Start a new intake
          </button>
        </div>
      </div>
    );
  }

  let n = 0;
  const num = () => { n += 1; return String(n).padStart(2, "0"); };

  return (
    <div style={{ minHeight: 560, background: PAPER, display: "flex", justifyContent: "center", padding: "32px 20px" }}>
      <link rel="stylesheet" href={FONTS_LINK} />
      <div style={{ width: "100%", maxWidth: 640 }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.06em", color: BRASS_DARK, textTransform: "uppercase", marginBottom: 8 }}>
            Estate planning intake
          </div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 26, color: INK, margin: 0 }}>
            Client intake form
          </h1>
        </div>

        <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 10, padding: "8px 28px" }}>

          <Question number={num()} label="Full legal name">
            <TextField value={a.fullName} onChange={set("fullName")} placeholder="Full legal name" />
          </Question>

          <Question number={num()} label="Best way to reach you">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <TextField
                value={a.contact?.email}
                onChange={(v) => set("contact")({ ...(a.contact || {}), email: v })}
                placeholder="Email address"
              />
              <TextField
                value={a.contact?.phone}
                onChange={(v) => set("contact")({ ...(a.contact || {}), phone: v })}
                placeholder="Phone number"
              />
            </div>
          </Question>

          <Question number={num()} label="Is the estate plan for you?">
            <YesNo value={a.estatePlanForSelf} onChange={set("estatePlanForSelf")} />
          </Question>

          {a.estatePlanForSelf === "no" && (
            <Question label="Who is the estate plan for?" indented>
              <TextField value={a.planBeneficiary} onChange={set("planBeneficiary")} placeholder="Name and relationship to you" />
            </Question>
          )}

          <Question number={num()} label="How long have you lived in Florida?">
            <TextField value={a.yearsInFlorida} onChange={set("yearsInFlorida")} placeholder="e.g. 6 years" />
          </Question>

          <Question number={num()} label="What is your goal timeframe for completing your estate plan?">
            <TextField value={a.goalTimeframe} onChange={set("goalTimeframe")} placeholder="e.g. within the next 2 months" />
          </Question>

          <Question number={num()} label="Do you currently have any estate-planning documents in place?">
            <YesNo value={a.hasExistingDocs} onChange={set("hasExistingDocs")} />
          </Question>

          <Question number={num()} label="Are you currently married?">
            <YesNo value={a.isMarried} onChange={set("isMarried")} />
          </Question>

          <Question number={num()} label="How old or young are you (and your spouse, if applicable)?">
            <TextField value={a.ages} onChange={set("ages")} placeholder="e.g. 47, spouse is 45" />
          </Question>

          <Question number={num()} label="What do you do for work?">
            <TextField value={a.occupation} onChange={set("occupation")} placeholder="Occupation" />
          </Question>

          <Question number={num()} label="What is your home address?">
            <TextField value={a.homeAddress} onChange={set("homeAddress")} placeholder="Street, city, state" />
          </Question>

          <Question number={num()} label="Do you have children?">
            <YesNo value={a.hasChildren} onChange={set("hasChildren")} />
          </Question>

          {a.hasChildren === "yes" && (
            <>
              <Question label="How many children do you have? Are they minors or adults?" indented>
                <TextField value={a.childrenDetail} onChange={set("childrenDetail")} placeholder="e.g. two children, ages 10 and 14" />
              </Question>

              {a.isMarried === "yes" && (
                <Question label="Are all the children from the marriage?" indented>
                  <YesNo value={a.childrenFromMarriage} onChange={set("childrenFromMarriage")} />
                </Question>
              )}

              <Question label="Adult children: do they still depend on you?" indented>
                <TextField value={a.adultChildrenDependent} onChange={set("adultChildrenDependent")} placeholder="Describe, or note if not applicable" />
              </Question>

              <Question label="Do any children have special needs?" indented>
                <YesNo value={a.childrenSpecialNeeds} onChange={set("childrenSpecialNeeds")} />
              </Question>
            </>
          )}

          <Question number={num()} label="Do you own more than $10 million in assets?">
            <YesNo value={a.assetsOver10M} onChange={set("assetsOver10M")} />
          </Question>

          <Question number={num()} label="Are you a business owner?">
            <YesNo value={a.isBusinessOwner} onChange={set("isBusinessOwner")} />
          </Question>

          {a.isBusinessOwner === "yes" && (
            <Question label="How many businesses?" indented>
              <TextField value={a.numBusinesses} onChange={set("numBusinesses")} placeholder="Number of businesses" />
            </Question>
          )}

          <div style={{ borderBottom: "none", padding: "18px 0" }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: BRASS_DARK, flexShrink: 0, paddingTop: 2 }}>
                {num()}
              </span>
              <div style={{ fontFamily: "'Public Sans', sans-serif", fontSize: 15, fontWeight: 500, color: INK, lineHeight: 1.4 }}>
                Do you have any additional questions or concerns you want to make sure are addressed during your consultation?
              </div>
            </div>
            <div style={{ marginLeft: 26 }}>
              <TextField value={a.additionalConcerns} onChange={set("additionalConcerns")} placeholder="Optional" area />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
          <button
            onClick={() => setSubmitted(true)}
            disabled={!canSubmit}
            style={{
              padding: "11px 24px",
              borderRadius: 6,
              border: "none",
              background: canSubmit ? EMERALD : LINE,
              fontFamily: "'Public Sans', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: canSubmit ? "#fff" : MUTED,
              cursor: canSubmit ? "pointer" : "default",
            }}
          >
            Submit intake
          </button>
        </div>
      </div>
    </div>
  );
}
import { useState, useCallback, useRef, useMemo, useEffect } from "react";

const AG_LOGO_B64 = "data:image/png;base64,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";




// ─── PSYCHROMETRIC ENGINE ────────────────────────────────────────────────────
const PATM = 14.696;

function satPressure(T) {
  const Tc = (T - 32) * 5 / 9;
  const Pa = Tc >= 0
    ? 610.78 * Math.exp(17.2694 * Tc / (Tc + 237.29))
    : 610.78 * Math.exp(21.875 * Tc / (Tc + 265.5));
  return Pa * 0.000145038;
}
function wFromRH(T, rh) {
  const Pws = satPressure(T);
  const Pw = rh * Pws;
  if (PATM - Pw <= 0) return 0;
  return 0.62198 * Pw / (PATM - Pw);
}
function wFromWB(T, Twb) {
  const Ws = wFromRH(Twb, 1.0);
  const d = 1093 + 0.444 * T - Twb;
  if (d === 0) return Ws;
  return ((1093 - 0.556 * Twb) * Ws - 0.240 * (T - Twb)) / d;
}
function enthalpyFn(T, W) { return 0.240 * T + W * (1061 + 0.444 * T); }
function specVolFn(T, W) { return 0.370486 * (T + 459.67) * (1 + 1.6078 * W) / PATM; }
function dewPt(W) {
  if (W <= 0) return -100;
  const Pw = W * PATM / (0.62198 + W);
  let lo = -60, hi = 200;
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    satPressure(m) < Pw ? (lo = m) : (hi = m);
  }
  return (lo + hi) / 2;
}
function wetBulbFromW(T, W) {
  let lo = -40, hi = T;
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    wFromWB(T, m) > W ? (hi = m) : (lo = m);
  }
  return (lo + hi) / 2;
}
function rhFromW(T, W) {
  const Pws = satPressure(T);
  if (Pws === 0) return 0;
  const Pw = W * PATM / (0.62198 + W);
  return Math.min(1, Math.max(0, Pw / Pws));
}
function calcPsych(dbt, rh_pct) {
  const T = parseFloat(dbt);
  const rh = parseFloat(rh_pct) / 100;
  if (isNaN(T) || isNaN(rh) || rh < 0 || rh > 1) return null;
  const W = wFromRH(T, rh);
  const Wg = W * 7000;
  return {
    T, W, Wg, rh,
    dp: dewPt(W),
    wb: wetBulbFromW(T, W),
    h: enthalpyFn(T, W),
    v: specVolFn(T, W),
    pvInHg: (W * PATM / (0.62198 + W)) * 2.03602,
  };
}

// ─── CHART GEOMETRY ──────────────────────────────────────────────────────────
const MARGIN = { top: 44, right: 92, bottom: 72, left: 86 };
const SVG_W = 1180, SVG_H = 760;
const CW = SVG_W - MARGIN.left - MARGIN.right;
const CH = SVG_H - MARGIN.top - MARGIN.bottom;
const T_MIN = -10, T_MAX = 130, WG_MAX = 200;
const tx  = (T)  => MARGIN.left + (T - T_MIN) / (T_MAX - T_MIN) * CW;
const wy  = (Wg) => MARGIN.top + CH - Wg / WG_MAX * CH;
const xt  = (x)  => T_MIN + (x - MARGIN.left) / CW * (T_MAX - T_MIN);
const yw  = (y)  => (MARGIN.top + CH - y) / CH * WG_MAX;
const toPoly = (arr) => arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
function genSat() {
  const pts = [];
  for (let T = T_MIN; T <= T_MAX; T += 0.5) {
    const Wg = wFromRH(T, 1) * 7000;
    if (Wg <= WG_MAX + 2) pts.push([tx(T), wy(Wg)]);
  }
  return pts;
}
function genRHCurve(rh) {
  const pts = [];
  for (let T = T_MIN; T <= T_MAX; T += 1) {
    const Wg = wFromRH(T, rh) * 7000;
    if (Wg >= 0 && Wg <= WG_MAX) pts.push([tx(T), wy(Wg)]);
  }
  return pts;
}
function genWBLine(Twb) {
  const pts = [[tx(Twb), wy(wFromRH(Twb, 1) * 7000)]];
  for (let T = Twb + 0.5; T <= T_MAX; T += 0.5) {
    const Wg = wFromWB(T, Twb) * 7000;
    if (Wg < -2) break;
    pts.push([tx(T), wy(Math.max(0, Wg))]);
  }
  return pts;
}
function genHLine(h_val) {
  const pts = [];
  for (let T = T_MIN; T <= T_MAX; T += 1) {
    const W = (h_val - 0.240 * T) / (1061 + 0.444 * T);
    const Wg = W * 7000;
    if (Wg >= -1 && Wg <= WG_MAX + 1) pts.push([tx(T), wy(Math.max(0, Wg))]);
  }
  return pts;
}
function genVLine(v_val) {
  const pts = [];
  for (let T = T_MIN; T <= T_MAX; T += 1) {
    const W = (v_val * PATM / (0.370486 * (T + 459.67)) - 1) / 1.6078;
    const Wg = W * 7000;
    if (Wg >= 0 && Wg <= WG_MAX) pts.push([tx(T), wy(Wg)]);
  }
  return pts;
}

// ─── BRAND THEME — Air Guardian Inc. ────────────────────────────────────────
const AG = {
  blue:        "#1565C0",
  blueDark:    "#0D47A1",
  blueLight:   "#1976D2",
  bluePale:    "#E3F2FD",
  blueRule:    "rgba(21,101,192,0.15)",
  green:       "#2E7D32",
  greenLight:  "#388E3C",
  greenPale:   "#E8F5E9",
  white:       "#FFFFFF",
  bg:          "#F4F8FF",
  bgAlt:       "#EEF4FF",
  card:        "#FFFFFF",
  border:      "#D0E4F7",
  borderLight: "#E8F2FB",
  text:        "#1A2A3A",
  textMed:     "#4A6278",
  textLight:   "#7B94AA",
  shadow:      "0 2px 10px rgba(21,101,192,0.09)",
  shadowMd:    "0 4px 20px rgba(21,101,192,0.13)",
};

// ─── DOMAIN CONSTANTS ────────────────────────────────────────────────────────
const PROPS = {
  dbt: { name: "Dry Bulb Temperature", abbr: "DBT", unit: "°F", color: "#D84315", desc: "Air temperature measured by a standard thermometer — no moisture effect. The X-axis of the chart.", why: "Drives all sensible heating and cooling loads. Peak DBT determines equipment sizing." },
  wbt: { name: "Wet Bulb Temperature", abbr: "WBT", unit: "°F", color: "#00838F", desc: "Temperature measured with a wick-covered thermometer. Drier air evaporates faster, reads lower. At 100% RH, WBT = DBT.", why: "Sets the floor for evaporative cooling. Critical for cooling tower design and heat-stress calculations." },
  dpt: { name: "Dew Point Temperature", abbr: "DPT", unit: "°F", color: "#1565C0", desc: "Temperature at which moisture condenses when air is cooled at constant pressure. Below this on a surface → condensation.", why: "Key indicator for mold risk, vapor barrier placement, and condensation on cold surfaces." },
  rh:  { name: "Relative Humidity",     abbr: "RH",  unit: "%",  color: "#2E7D32", desc: "Ratio of actual moisture to maximum possible at that temperature. Same RH at 80°F has far more water than at 40°F.", why: "Mold growth risk above 65–70%. Affects comfort, wood expansion, and electronics." },
  w:   { name: "Humidity Ratio",        abbr: "W",   unit: "gr/lb", color: "#1565C0", desc: "Mass of water vapor per pound of dry air (grains; 7,000 gr = 1 lb). Conserved when heating or cooling air until condensation.", why: "The true moisture metric. Dehumidification load: Gr/Hr = 4.5 × CFM × ΔGr/Lb" },
  h:   { name: "Enthalpy",              abbr: "h",   unit: "BTU/lb", color: "#E65100", desc: "Total heat energy per pound of dry air — sensible (temperature) + latent (moisture). Referenced to 0 BTU/lb at 0°F, 0 humidity.", why: "Enthalpy difference is the exact energy for a process: BTU = 4.5 × CFM × Δh" },
  v:   { name: "Specific Volume",       abbr: "v",   unit: "ft³/lb", color: "#6A1B9A", desc: "Volume occupied by one pound of dry air. Increases with temperature. The inverse of air density.", why: "Converts mass flow to volume flow. Corrects fan CFM ratings for altitude and temperature." },
  vp:  { name: "Vapor Pressure",        abbr: "Pv",  unit: "in. Hg", color: "#AD1457", desc: "Partial pressure exerted by water vapor. At saturation (100% RH) equals the saturation vapor pressure.", why: "Drives moisture migration through walls from high to low pressure. Governs vapor retarder placement." },
};

const CHART_FACTORS = {
  LGR:          { "1": 100, "2": 50,  "3": 40, "4": 40   },
  Conventional: { "1": 100, "2": 40,  "3": 30, "4": null },
};
const DAMAGE_CLASSES = [
  { val: "1", label: "Class 1", desc: "Slow evaporation — small area, minimal moisture absorbed into materials (carpet only)" },
  { val: "2", label: "Class 2", desc: "Fast evaporation — whole room, carpet/pad saturated, wicking up walls less than 24\"" },
  { val: "3", label: "Class 3", desc: "Fastest evaporation — water came from above, ceilings/walls/insulation saturated" },
  { val: "4", label: "Class 4", desc: "Specialty drying — hardwood, concrete, plaster requiring low specific humidity conditions" },
];
const WATER_CATS = [
  { val: "1", label: "Cat 1 — Clean Water", color: AG.blue,  desc: "Sanitary source: supply lines, sink overflow, rainwater" },
  { val: "2", label: "Cat 2 — Gray Water",  color: "#E65100", desc: "Significant contamination: dishwasher, washing machine, toilet overflow (no feces)" },
  { val: "3", label: "Cat 3 — Black Water", color: "#B71C1C", desc: "Grossly contaminated: sewage, floodwater, toilet with feces" },
];

function makeNewJob() {
  return {
    id: Date.now().toString(),
    created: new Date().toISOString(),
    customer: { name: "", address: "", phone: "" },
    adjuster: { name: "", company: "", claim: "" },
    room: { length: "", width: "", height: "", rooms: "1" },
    damageClass: "2", waterCat: "1",
    dehu: { type: "LGR", cfm: "", aham: "" },
    areas: { floor: "", wall: "", insets: "0" },
    readings: [],
  };
}

const STORE_KEY = "psychro_pro_jobs_v1";
async function loadJobs() {
  try {
    const data = localStorage.getItem(STORE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) { return []; }
}
async function saveJobs(jobs) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(jobs)); }
  catch (e) { /* storage unavailable */ }
}

// ─── SHARED BUTTON STYLES ─────────────────────────────────────────────────────
const primaryBtn = {
  background: `linear-gradient(135deg, ${AG.blue}, ${AG.blueDark})`,
  border: "none",
  borderRadius: 7,
  padding: "8px 18px",
  color: "#fff",
  fontSize: 11,
  cursor: "pointer",
  fontFamily: "inherit",
  fontWeight: 700,
  letterSpacing: "0.04em",
  boxShadow: "0 2px 8px rgba(21,101,192,0.25)",
};
const greenBtn = {
  background: `linear-gradient(135deg, ${AG.green}, #1B5E20)`,
  border: "none",
  borderRadius: 7,
  padding: "8px 18px",
  color: "#fff",
  fontSize: 11,
  cursor: "pointer",
  fontFamily: "inherit",
  fontWeight: 700,
  letterSpacing: "0.04em",
  boxShadow: "0 2px 8px rgba(46,125,50,0.25)",
};
const outlineBtn = {
  background: AG.white,
  border: `1px solid ${AG.border}`,
  borderRadius: 7,
  padding: "7px 14px",
  color: AG.textMed,
  fontSize: 11,
  cursor: "pointer",
  fontFamily: "inherit",
  letterSpacing: "0.03em",
};

// ─── HOW TO USE MODAL ─────────────────────────────────────────────────────────
const HELP_TABS = [
  { id: "why",         label: "Why Use This?" },
  { id: "overview",    label: "Overview"      },
  { id: "restoration", label: "Restoration"   },
  { id: "chart",       label: "Psych Chart"   },
  { id: "storage",     label: "Data & Files"  },
  { id: "glossary",    label: "Glossary"      },
];

function HelpModal({ onClose }) {
  const [tab, setTab] = useState("why");

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(13,71,161,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: AG.white, borderRadius: 14, width: "100%", maxWidth: 720, maxHeight: "88vh", display: "flex", flexDirection: "column", boxShadow: "0 20px 60px rgba(13,71,161,0.3)", overflow: "hidden" }}
      >
        {/* Modal header */}
        <div style={{ background: `linear-gradient(135deg, ${AG.blue}, ${AG.blueDark})`, padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 2 }}>
              <img src={AG_LOGO_B64} alt="Air Guardian Inc." style={{ height: 36, width: "auto", objectFit: "contain" }} />
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", letterSpacing: "0.06em" }}>Psychro Pro — How To Use</div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "6px 12px", color: "#fff", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
            ✕ Close
          </button>
        </div>

        {/* Tab bar */}
        <div style={{ display: "flex", borderBottom: `2px solid ${AG.border}`, background: AG.bg, flexShrink: 0, overflowX: "auto" }}>
          {HELP_TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "10px 18px", background: "none", border: "none", cursor: "pointer", fontSize: 11, color: tab === t.id ? AG.blue : AG.textMed, borderBottom: `3px solid ${tab === t.id ? AG.blue : "transparent"}`, fontFamily: "inherit", fontWeight: tab === t.id ? 700 : 400, whiteSpace: "nowrap", marginBottom: -2 }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "24px" }}>

          {tab === "why" && (
            <div>
              <p style={{ fontSize:13, fontWeight:700, color:AG.text, marginBottom:14 }}>Psychro Pro automates the three most powerful things a psychrometric chart can do — the tools restoration techs and HVAC engineers rely on every day.</p>
              <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
                {[
                  { num:"1", color:AG.blue, title:"The Two-Measurement Magic", body:"Every reading form only asks for Dry Bulb Temperature and Relative Humidity. From those two numbers the app instantly calculates all 8 hidden air properties — wet bulb, dew point, humidity ratio, enthalpy, specific volume, and more. No extra tools, no manual chart reading." },
                  { num:"2", color:"#D84315", title:"Predicting Condensation Before It Happens", body:"The app calculates exact Dew Point on every reading and flags it in red when it hits 65°F — the threshold where standard wall and floor surfaces are at risk. Know before you leave the job site whether secondary moisture damage is forming on surfaces." },
                  { num:"3", color:AG.green, title:"Proving Your Equipment Works", body:"Grain depression (room GPP minus exhaust GPP) is calculated live on every reading card, alongside moisture removed in gr/hr. That's the hard physical proof — for clients and insurance adjusters — that your dehumidifiers are actively pulling weight out of the air. The Xactimate Summary turns that proof into billable documentation." },
                ].map((item) => (
                  <div key={item.num} style={{ display:"flex", gap:14, padding:"14px 16px", background:AG.bg, borderRadius:10, border:`1px solid ${AG.border}` }}>
                    <div style={{ width:32, height:32, borderRadius:"50%", background:item.color, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:900, flexShrink:0 }}>{item.num}</div>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:item.color, marginBottom:5 }}>{item.title}</div>
                      <p style={{ fontSize:11, color:AG.textMed, lineHeight:1.75, margin:0 }}>{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background:AG.greenPale, borderRadius:8, padding:"12px 14px", border:"1px solid rgba(46,125,50,0.2)" }}>
                <div style={{ fontSize:11, fontWeight:700, color:AG.green, marginBottom:5 }}>The Xactimate Connection</div>
                <p style={{ fontSize:11, color:AG.textMed, lineHeight:1.75, margin:0 }}>Every reading you log — every grain depression, every moisture removed calculation, every visit date — feeds directly into the Xactimate Equipment Summary export. Equipment unit-days, triggered line item categories, and the full drying log, pre-formatted for your estimator. The field work becomes the billing documentation automatically.</p>
              </div>
            </div>
          )}

          {tab === "overview" && (
            <div>
              <HSection color={AG.blue} icon="⬡" title="What is Psychro Pro?">
                <p style={hp}>Psychro Pro is Air Guardian Inc.'s field tool for <b>water damage restoration</b> and <b>HVAC diagnostics</b>. It runs the psychrometric engine used by IICRC-certified technicians — the same math behind every drying decision — right in your browser, with no login or internet dependency once loaded.</p>
                <p style={hp}>It has two modes, accessible from the top navigation:</p>
              </HSection>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                <HCard color={AG.green} icon="💧" title="Restoration Mode">
                  Track active water loss jobs day by day. Log readings, get IICRC S500 equipment counts, see drying progress charts, and generate insurance-ready reports.
                </HCard>
                <HCard color={AG.blue} icon="📊" title="Psychrometric Chart">
                  Interactive I-P psychrometric chart for engineers and inspectors. Plot state points, analyze processes, and export calculated property tables.
                </HCard>
              </div>
              <HSection color={AG.blue} icon="📱" title="Works on Phone and Desktop">
                <p style={hp}>The layout automatically adapts for mobile field use. On a phone, the chart scrolls horizontally and properties display below. On desktop, everything is side-by-side. All features work offline once the page is loaded.</p>
              </HSection>
            </div>
          )}

          {tab === "restoration" && (
            <div>
              <HSection color={AG.green} icon="1️⃣" title="Day 1 — Create the Job">
                <p style={hp}>Tap <b>💧 Restoration</b> in the top nav, then <b>+ New Job</b>. Go to the <b>⚙️ Setup</b> tab and fill in:</p>
                <HList items={["Customer name, address, and phone","Adjuster name, insurance company, and claim number","Room dimensions (Length × Width × Height)","Number of rooms affected","Water Damage Class (1–4) and Water Category (1–3)","Wet floor area, wet ceiling/wall area, wall insets","Dehumidifier type (LGR or Conventional), CFM, and AHAM rating"]}/>
                <p style={hp}>Once room dimensions and dehu specs are entered, the app instantly calculates <b>air mover count</b> and <b>dehumidifier count</b> per IICRC S500.</p>
              </HSection>

              <HSection color={AG.green} icon="2️⃣" title="Log a Reading (Every Visit)">
                <p style={hp}>Go to the <b>📋 Readings</b> tab and tap <b>+ Log Today's Reading</b>. Enter three sets of readings:</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, margin: "12px 0" }}>
                  {[
                    { label: "🌤️ Outdoor Air", desc: "Temperature and RH outside — critical for ventilation decisions" },
                    { label: "🏠 Room Air", desc: "Inside the affected space — what you're trying to dry down" },
                    { label: "💨 Dehu Exhaust", desc: "Air leaving the dehumidifier — shows how hard the machine is working" },
                  ].map((s) => (
                    <div key={s.label} style={{ background: AG.bluePale, borderRadius: 8, padding: "10px 12px", border: `1px solid ${AG.blueRule}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: AG.blue, marginBottom: 4 }}>{s.label}</div>
                      <div style={{ fontSize: 10, color: AG.textMed, lineHeight: 1.5 }}>{s.desc}</div>
                    </div>
                  ))}
                </div>
                <p style={hp}>Each reading needs a <b>Dry Bulb Temperature (°F)</b> and <b>Relative Humidity (%)</b>. Everything else — wet bulb, dew point, grains per pound, enthalpy — is calculated automatically.</p>
                <p style={hp}>The app also shows you a <b>ventilation recommendation</b>: whether to open windows based on whether outdoor air has less moisture than the room.</p>
              </HSection>

              <HSection color={AG.blue} icon="3️⃣" title="Track Progress Over Days">
                <p style={hp}>After 2+ visits, the <b>📈 Progress</b> tab shows a trend chart of room GPP declining over time, alongside outdoor GPP. You'll see:</p>
                <HList items={["Total grain reduction and percent drop from Day 1","Average daily reduction rate (healthy jobs: 15–25+ gr/lb/day)","Alerts if progress is slow or dew point poses condensation risk","Full visit-by-visit table with delta column"]}/>
              </HSection>

              <HSection color={AG.green} icon="4️⃣" title="Export When Done">
                <p style={hp}>From the <b>📄 Report</b> tab:</p>
                <HList items={["Print Insurance Report — formatted HTML document with all readings, opens your print dialog (save as PDF for adjusters)","Export Readings as CSV — all daily data with full psychrometric calculations in spreadsheet format","Export Job File (JSON) — complete job backup; import on any device to continue the job or hand off to another tech"]}/>
              </HSection>

              <HSection color={AG.blue} icon="⚡" title="Key Formulas Used">
                <div style={{ background: AG.bg, borderRadius: 8, padding: "12px 14px", border: `1px solid ${AG.border}` }}>
                  {[
                    ["Grain Depression",    "Room GPP − Exhaust GPP"],
                    ["Moisture Removed",    "4.5 × CFM × Grain Depression (gr/hr)"],
                    ["Latent Heat",         "0.69 × CFM × Grain Depression (BTU/hr)"],
                    ["Sensible Heat",       "1.085 × CFM × Temp Difference (BTU/hr)"],
                    ["Total Heat",          "4.5 × CFM × Enthalpy Difference (BTU/hr)"],
                    ["Dehu Count (IICRC)",  "(ft³ ÷ Chart Factor) ÷ AHAM Rating"],
                  ].map(([label, formula]) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: `1px solid ${AG.border}`, gap: 12 }}>
                      <span style={{ fontSize: 11, color: AG.textMed }}>{label}</span>
                      <span style={{ fontSize: 10, color: AG.blue, fontWeight: 600 }}>{formula}</span>
                    </div>
                  ))}
                </div>
              </HSection>
            </div>
          )}

          {tab === "chart" && (
            <div>
              <HSection color={AG.blue} icon="📊" title="Using the Psychrometric Chart">
                <p style={hp}>The chart plots air conditions on industry-standard I-P axes: <b>Dry Bulb Temperature (°F)</b> on the X-axis and <b>Humidity Ratio (grains/lb)</b> on the Y-axis, at sea level (29.921 inHg barometric pressure).</p>
              </HSection>

              <HSection color={AG.blue} icon="🎯" title="Placing State Points">
                <p style={hp}>There are two ways to place a state point:</p>
                <HList items={["Click directly on the chart — tap or click any point inside the chart boundary","Type it in — use the Input tab in the left sidebar, enter Dry Bulb °F and either RH% or Wet Bulb °F, then click Place"]}/>
                <p style={hp}>Toggle between Point 1 (red) and Point 2 (blue) using the buttons at the top of the screen. When both points are placed, a dashed process line connects them and the right panel shows the delta analysis including process type identification and Sensible Heat Ratio.</p>
              </HSection>

              <HSection color={AG.blue} icon="🗺️" title="Chart Layers">
                <p style={hp}>Use the <b>Layers</b> tab in the left sidebar to toggle optional overlay lines:</p>
                <HList items={["WB Lines — diagonal wet bulb temperature lines (useful for evaporative processes)","Enthalpy Lines — lines of constant total heat content (BTU/lb)","Volume Lines — lines of constant specific volume (ft³/lb)"]}/>
              </HSection>

              <HSection color={AG.green} icon="💡" title="Inspector Use Case">
                <p style={hp}>For pre-purchase or IAQ inspections: place outdoor conditions as Point 1 and indoor conditions as Point 2. The delta panel will show direction of moisture drive (high to low vapor pressure). If the dew point exceeds typical surface temperatures (65°F), the app flags condensation risk automatically.</p>
              </HSection>
            </div>
          )}

          {tab === "storage" && (
            <div>
              <HSection color={AG.blue} icon="💾" title="How Jobs Are Saved">
                <p style={hp}>Jobs save automatically to your browser's <strong>localStorage</strong> every time you make a change — no Save button, no account needed. As long as you're on the same device and browser, your jobs will be there when you come back.</p>
                <div style={{ background:"#FFF8E1", border:"1px solid #FFECB3", borderLeft:`4px solid #FFC107`, borderRadius:7, padding:"10px 13px", marginBottom:10 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"#795548", marginBottom:4 }}>⚠️ Important</div>
                  <p style={{ fontSize:11, color:"#795548", lineHeight:1.65, margin:0 }}>Clearing your browser cache or site data will erase saved jobs. Always export a JSON backup for any job that matters before clearing your browser.</p>
                </div>
              </HSection>

              <HSection color={AG.green} icon="🔄" title="Moving Jobs Between Devices">
                <p style={hp}>Because jobs live in the browser, you need to export and import to move them. This takes about 30 seconds:</p>
                <div style={{ display:"flex", flexDirection:"column", gap:8, margin:"10px 0 14px" }}>
                  {[
                    { step:"1", label:"On the source device", desc:'Open the job → Report tab → tap "Export Job File (JSON)" → save or share the file.' },
                    { step:"2", label:"Send the file", desc:"AirDrop it, email it, send via text, save to iCloud/Google Drive, or drop it in a shared folder." },
                    { step:"3", label:"On the destination device", desc:'Open the app → Job Files screen → tap "↑ Import Job" → select the JSON file. The job appears instantly.' },
                  ].map((s) => (
                    <div key={s.step} style={{ display:"flex", gap:12, padding:"11px 13px", background:AG.bg, borderRadius:9, border:`1px solid ${AG.border}` }}>
                      <div style={{ width:26, height:26, borderRadius:"50%", background:AG.green, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, flexShrink:0 }}>{s.step}</div>
                      <div>
                        <div style={{ fontSize:11, fontWeight:700, color:AG.text, marginBottom:3 }}>{s.label}</div>
                        <p style={{ fontSize:11, color:AG.textMed, lineHeight:1.65, margin:0 }}>{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </HSection>

              <HSection color={AG.blue} icon="👥" title="Handing Off Between Technicians">
                <div style={{ background:AG.greenPale, borderRadius:8, padding:"12px 14px", border:"1px solid rgba(46,125,50,0.2)", marginBottom:10 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:AG.green, marginBottom:6 }}>Recommended Field Workflow</div>
                  <HList items={[
                    "Office creates job → exports JSON → emails or AirDrops to field tech",
                    "Tech imports JSON on job-site device → logs each daily reading",
                    "At end of visit: tech exports updated JSON → sends back to office",
                    "Office imports final JSON → generates insurance report and Xactimate summary",
                    "Store the final JSON as the permanent job record",
                  ]} color={AG.green}/>
                </div>
              </HSection>

              <HSection color={AG.blue} icon="📦" title="Export Options">
                <HList items={[
                  "Export Job File (JSON) — complete job backup, re-importable on any device running this app",
                  "Export Readings as CSV — all daily readings with full psychrometric calculations, opens in Excel or Google Sheets",
                  "Print Insurance Report — branded HTML document with all readings, opens your print dialog (save as PDF for adjusters)",
                  "Xactimate Equipment Summary — equipment unit-days, triggered line items, and visit log formatted for your estimator",
                ]}/>
              </HSection>
            </div>
          )}

          {tab === "glossary" && (
            <div>
              <HSection color={AG.blue} icon="📖" title="Psychrometric Property Reference">
                <p style={hp}>Hover any property row in the chart view for contextual definitions. Quick reference below:</p>
              </HSection>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {Object.values(PROPS).map((p) => (
                  <div key={p.abbr} style={{ background: AG.bg, borderRadius: 8, padding: "10px 14px", border: `1px solid ${AG.border}`, display: "flex", gap: 12 }}>
                    <div style={{ width: 4, borderRadius: 2, background: p.color, flexShrink: 0 }} />
                    <div>
                      <div style={{ display: "flex", gap: 8, alignItems: "baseline", marginBottom: 4 }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: AG.text }}>{p.name}</span>
                        <span style={{ fontSize: 10, color: p.color, fontWeight: 600 }}>{p.abbr}</span>
                        <span style={{ fontSize: 10, color: AG.textLight }}>{p.unit}</span>
                      </div>
                      <p style={{ ...hp, marginBottom: 4 }}>{p.desc}</p>
                      <div style={{ fontSize: 10, color: AG.blue }}><b>HVAC relevance:</b> {p.why}</div>
                    </div>
                  </div>
                ))}
              </div>
              <HSection color={AG.green} icon="📏" title="IICRC S500 Chart Factors">
                <div style={{ background: AG.bg, borderRadius: 8, padding: "12px 14px", border: `1px solid ${AG.border}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", gap: 6, marginBottom: 6 }}>
                    {["Type", "Class 1", "Class 2", "Class 3", "Class 4"].map((h) => (
                      <div key={h} style={{ fontSize: 9, fontWeight: 700, color: AG.textMed, letterSpacing: "0.06em" }}>{h}</div>
                    ))}
                  </div>
                  {[["LGR", "100", "50", "40", "40"], ["Conventional", "100", "40", "30", "N/A"]].map((row) => (
                    <div key={row[0]} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", gap: 6, padding: "5px 0", borderTop: `1px solid ${AG.border}` }}>
                      {row.map((cell, i) => (
                        <div key={i} style={{ fontSize: 11, color: cell === "N/A" ? "#B71C1C" : i === 0 ? AG.text : AG.blue, fontWeight: i === 0 ? 600 : 400 }}>{cell}</div>
                      ))}
                    </div>
                  ))}
                  <p style={{ ...hp, marginTop: 8 }}>Formula: <span style={{ color: AG.blue, fontWeight: 600 }}>(Room ft³ ÷ Chart Factor) ÷ Dehu AHAM Rating = Dehumidifiers needed</span></p>
                </div>
              </HSection>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Help component helpers
const hp = { fontSize: 11, color: AG.textMed, lineHeight: 1.7, margin: "0 0 10px" };
function HSection({ color, icon, title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 16 }}>{icon}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: color }}>{title}</span>
      </div>
      {children}
    </div>
  );
}
function HCard({ color, icon, title, children }) {
  return (
    <div style={{ background: AG.bg, borderRadius: 10, padding: "14px", border: `1px solid ${AG.border}` }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 18 }}>{icon}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: color }}>{title}</span>
      </div>
      <p style={{ ...hp, margin: 0 }}>{children}</p>
    </div>
  );
}
function HList({ items, color }) {
  return (
    <ul style={{ margin: "6px 0 12px", paddingLeft: 18 }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: 11, color: AG.textMed, lineHeight: 1.7, marginBottom: 2 }}>{item}</li>
      ))}
    </ul>
  );
}

// ─── LOGO SHIELD SVG ─────────────────────────────────────────────────────────
function LogoShield({ size = 36 }) {
  return (
    <svg viewBox="0 0 100 112" width={size} height={Math.round(size * 1.12)} style={{ flexShrink: 0, display: "block" }}>
      <defs>
        <linearGradient id="dash_sb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A6AE8"/>
          <stop offset="100%" stopColor="#0A3595"/>
        </linearGradient>
        <linearGradient id="dash_lf" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#80D820"/>
          <stop offset="100%" stopColor="#1C7808"/>
        </linearGradient>
      </defs>
      {/* White sticker outline */}
      <path d="M50 1 L97 17 L97 57 Q97 91 50 112 Q3 91 3 57 L3 17 Z" fill="white"/>
      {/* Shield body */}
      <path d="M50 6 L92 21 L92 57 Q92 88 50 108 Q8 88 8 57 L8 21 Z" fill="url(#dash_sb)"/>
      {/* Inner border */}
      <path d="M50 12 L87 26 L87 57 Q87 84 50 103 Q13 84 13 57 L13 26 Z" fill="none" stroke="#5AB4EC" strokeWidth="2" opacity="0.65"/>
      {/* Stars */}
      <text x="26" y="31" fill="white" fontSize="13" fontFamily="Arial" letterSpacing="5" opacity="0.95">★★★</text>
      {/* House roof + walls */}
      <path d="M34 65 L34 48 L50 34 L66 48 L66 65 Z" fill="white" opacity="0.96"/>
      {/* Window */}
      <rect x="43" y="51" width="14" height="14" fill="#1A50C8" opacity="0.45" rx="1"/>
      {/* Water waves */}
      <path d="M16 74 Q33 69 50 74 Q67 79 84 74" fill="none" stroke="#8AD8F4" strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M16 82 Q33 77 50 82 Q67 87 84 82" fill="none" stroke="#5AB4EC" strokeWidth="3" strokeLinecap="round" opacity="0.85"/>
      {/* Green leaf sweeping across */}
      <path d="M16 100 Q50 46 88 20 Q82 60 54 80 Q37 91 16 100 Z" fill="url(#dash_lf)" opacity="0.94"/>
    </svg>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [appTab, setAppTab]       = useState("restoration");
  const [isMobile, setIsMobile]   = useState(window.innerWidth < 760);
  const [showHelp, setShowHelp]   = useState(false);
  const [jobContext, setJobContext] = useState(null);

  useEffect(() => {
    document.title = "Psychro Pro — Air Guardian Inc.";
  }, []);

  useEffect(() => {
    function onResize() { setIsMobile(window.innerWidth < 760); }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: AG.bg, fontFamily: "'Inter','Segoe UI',Arial,sans-serif", overflow: "hidden", color: AG.text }}>
      {/* ── TOP HEADER ── */}
      <div style={{ background: `linear-gradient(135deg, ${AG.blue} 0%, ${AG.blueDark} 100%)`, borderBottom: "none", padding: "0 16px", display: "flex", alignItems: "center", gap: 12, height: 54, flexShrink: 0, boxShadow: "0 2px 16px rgba(13,71,161,0.3)" }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={AG_LOGO_B64} alt="Air Guardian Inc." style={{ height: 44, width: "auto", flexShrink: 0, display: "block" }} />
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontSize: isMobile ? 13 : 17, fontWeight: 800, color: "#fff", letterSpacing: "0.03em" }}>
              Psychro Pro
            </div>
            {!isMobile && (
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.65)", letterSpacing: "0.14em", marginTop: 1 }}>
                RESTORATION & CHART · I-P · SEA LEVEL · v1.0
              </div>
            )}
          </div>
        </div>
        {/* Nav tabs */}
        <div style={{ display: "flex", gap: 4, marginLeft: isMobile ? 8 : 16 }}>
          {[{ id: "restoration", label: "💧 Restoration" }, { id: "chart", label: "📊 Chart" }].map((t) => (
            <button
              key={t.id}
              onClick={() => setAppTab(t.id)}
              style={{
                background: appTab === t.id ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.08)",
                border: `1px solid ${appTab === t.id ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.15)"}`,
                borderRadius: 7,
                padding: isMobile ? "5px 10px" : "6px 16px",
                color: appTab === t.id ? "#fff" : "rgba(255,255,255,0.65)",
                fontSize: isMobile ? 10 : 11,
                cursor: "pointer",
                fontFamily: "inherit",
                fontWeight: appTab === t.id ? 700 : 400,
                letterSpacing: "0.03em",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Help button */}
        <div style={{ marginLeft: "auto" }}>
          <button
            onClick={() => setShowHelp(true)}
            style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 7, padding: isMobile ? "5px 10px" : "6px 14px", color: "rgba(255,255,255,0.85)", fontSize: isMobile ? 10 : 11, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
          >
            ? How To Use
          </button>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{ flex: 1, overflow: "hidden", minHeight: 0 }}>
        {appTab === "chart"
          ? <ChartView isMobile={isMobile} jobContext={jobContext} />
          : <RestorationView isMobile={isMobile} onJobContext={setJobContext} />
        }
      </div>

      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}

      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 8px; height: 10px; }
        ::-webkit-scrollbar-track { background: ${AG.bg}; }
        ::-webkit-scrollbar-thumb { background: ${AG.blue}; border-radius: 5px; opacity: 0.7; }
        ::-webkit-scrollbar-thumb:hover { background: ${AG.textLight}; }
        select option { background: #fff; color: ${AG.text}; }
        input::placeholder { color: ${AG.textLight}; }
        textarea::placeholder { color: ${AG.textLight}; }
        button:hover { opacity: 0.88; }
        input[type='range'] { -webkit-appearance: none; appearance: none; background: transparent; }
        input[type='range']::-webkit-slider-runnable-track { height: 6px; border-radius: 3px; background: #D0E4F7; }
        input[type='range']::-webkit-slider-thumb { -webkit-appearance: none; width: 26px; height: 26px; border-radius: 50%; background: #1565C0; cursor: pointer; margin-top: -10px; box-shadow: 0 2px 6px rgba(21,101,192,0.4); }
        input[type='range']::-moz-range-track { height: 6px; border-radius: 3px; background: #D0E4F7; }
        input[type='range']::-moz-range-thumb { width: 26px; height: 26px; border-radius: 50%; background: #1565C0; cursor: pointer; border: none; box-shadow: 0 2px 6px rgba(21,101,192,0.4); }
      `}</style>
    </div>
  );
}

// ─── RESTORATION VIEW ────────────────────────────────────────────────────────
function RestorationView({ isMobile, onJobContext }) {
  const [jobs, setJobs]         = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loaded, setLoaded]     = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    loadJobs().then((j) => { setJobs(j); setLoaded(true); });
  }, []);

  // Emit job context whenever active job or its readings change
  // Only UPDATE when we have an active job — never clear it when returning to list
  useEffect(() => {
    const job = jobs.find(j => j.id === activeId);
    if (job && onJobContext) {
      const lastR = job.readings.length > 0 ? job.readings[job.readings.length - 1] : null;
      onJobContext({
        jobName:         job.customer.name || "Unnamed Job",
        jobId:           job.id,
        visitCount:      job.readings.length,
        cfm:             job.dehu.cfm || "",
        dehuType:        job.dehu.type,
        lastReading:     lastR,
        lastReadingDate: lastR ? new Date(lastR.date).toLocaleDateString() : null,
      });
    }
  }, [activeId, jobs]);

  async function persistJobs(updated) {
    setJobs(updated);
    await saveJobs(updated);
  }
  function createJob() {
    const j = makeNewJob();
    persistJobs([j, ...jobs]);
    setActiveId(j.id);
  }
  function updateJob(updated) {
    persistJobs(jobs.map((j) => (j.id === updated.id ? updated : j)));
  }
  function deleteJob(id) {
    if (!window.confirm("Delete this job? This cannot be undone.")) return;
    persistJobs(jobs.filter((j) => j.id !== id));
    if (activeId === id) setActiveId(null);
  }
  function exportJobJSON(job) {
    const blob = new Blob([JSON.stringify(job, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `psych-${(job.customer.name || "job").replace(/\s+/g, "-").toLowerCase()}-${job.id}.json`;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function onFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const job = JSON.parse(ev.target.result);
        if (!job.id || !job.readings) throw new Error();
        const exists = jobs.find((j) => j.id === job.id);
        let updated;
        if (exists) {
          if (!window.confirm("A job with this ID already exists. Overwrite it?")) return;
          updated = jobs.map((j) => (j.id === job.id ? job : j));
        } else {
          updated = [job, ...jobs];
        }
        persistJobs(updated);
        setActiveId(job.id);
      } catch (err) {
        alert("Could not read job file. Make sure it is a valid Psych Pro JSON export.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  if (!loaded) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: AG.textLight, fontSize: 13 }}>
        Loading...
      </div>
    );
  }

  const activeJob = jobs.find((j) => j.id === activeId);
  if (activeJob) {
    return (
      <JobView
        job={activeJob}
        onUpdate={updateJob}
        onBack={() => setActiveId(null)}
        onExport={() => exportJobJSON(activeJob)}
        onDelete={() => deleteJob(activeJob.id)}
        isMobile={isMobile}
      />
    );
  }

  return (
    <div style={{ height: "100%", overflow: "auto", padding: 16, background: AG.bg }}>
      <input type="file" ref={fileRef} accept=".json" onChange={onFileChange} style={{ display: "none" }} />
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: AG.text }}>Job Files</div>
            <div style={{ fontSize: 11, color: AG.textMed }}>Jobs auto-save to this device · Export JSON to transfer between devices</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button onClick={() => fileRef.current.click()} style={outlineBtn}>↑ Import Job</button>
            <button onClick={createJob} style={primaryBtn}>+ New Job</button>
          </div>
        </div>

        {jobs.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>💧</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: AG.text, marginBottom: 6 }}>No jobs yet</div>
            <div style={{ fontSize: 12, color: AG.textMed, marginBottom: 20 }}>Create a new job or import an existing file. Tap <b>? How To Use</b> in the header for a full walkthrough.</div>
            <button onClick={createJob} style={primaryBtn}>+ Create First Job</button>
          </div>
        ) : (
          <>
            <div style={{ background:AG.bluePale, border:`1px solid ${AG.blueRule}`, borderRadius:9, padding:"10px 14px", marginBottom:14, display:"flex", alignItems:"flex-start", gap:10 }}>
              <span style={{ fontSize:18, flexShrink:0 }}>🔄</span>
              <div>
                <div style={{ fontSize:11, fontWeight:700, color:AG.blue, marginBottom:2 }}>Transferring jobs between devices?</div>
                <div style={{ fontSize:10, color:AG.textMed, lineHeight:1.6 }}>Open a job → <strong>Report tab</strong> → <strong>Export Job File (JSON)</strong>. Send the file via AirDrop, email, or iCloud. On the new device tap <strong>↑ Import Job</strong> above. See <strong>Data & Files</strong> in the How To Use guide for the full field workflow.</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
              {jobs.map((job) => <JobCard key={job.id} job={job} onClick={() => setActiveId(job.id)} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function JobCard({ job, onClick }) {
  const lastR    = job.readings[job.readings.length - 1];
  const lastCalc = lastR ? calcPsych(lastR.room.dbt, lastR.room.rh) : null;
  const catColor = (WATER_CATS.find((c) => c.val === job.waterCat) || WATER_CATS[0]).color;
  const cls      = DAMAGE_CLASSES.find((c) => c.val === job.damageClass);
  const [hov, setHov] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ background: AG.white, borderRadius: 12, border: `1.5px solid ${hov ? AG.blue : AG.border}`, padding: 16, cursor: "pointer", transition: "border-color 0.15s, box-shadow 0.15s", boxShadow: hov ? AG.shadowMd : AG.shadow }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: AG.text }}>{job.customer.name || "Unnamed Job"}</div>
          <div style={{ fontSize: 11, color: AG.textMed, marginTop: 1 }}>{job.customer.address || "No address"}</div>
        </div>
        <span style={{ fontSize: 9, background: `${catColor}14`, border: `1px solid ${catColor}40`, borderRadius: 5, padding: "3px 8px", color: catColor, whiteSpace: "nowrap", fontWeight: 600 }}>
          Cat {job.waterCat}
        </span>
      </div>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 10 }}>
        {[cls?.label, job.dehu.type, `${job.readings.length} visit${job.readings.length !== 1 ? "s" : ""}`, job.adjuster.claim ? `#${job.adjuster.claim}` : null].filter(Boolean).map((tag) => (
          <span key={tag} style={{ fontSize: 9, background: AG.bluePale, border: `1px solid ${AG.blueRule}`, borderRadius: 4, padding: "2px 7px", color: AG.blue, fontWeight: 500 }}>{tag}</span>
        ))}
      </div>
      {lastCalc && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
          {[
            { label: "LAST GPP", val: lastCalc.Wg.toFixed(1), color: AG.blue },
            { label: "LAST RH",  val: `${(lastCalc.rh * 100).toFixed(0)}%`, color: lastCalc.rh > 0.7 ? "#B71C1C" : AG.green },
            { label: "DEW PT",   val: `${lastCalc.dp.toFixed(1)}°F`, color: lastCalc.dp > 65 ? "#B71C1C" : AG.textMed },
          ].map((s) => (
            <div key={s.label} style={{ background: AG.bg, borderRadius: 6, padding: "6px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 8, color: AG.textLight, marginBottom: 2, letterSpacing: "0.06em" }}>{s.label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.val}</div>
            </div>
          ))}
        </div>
      )}
      <div style={{ fontSize: 9, color: AG.textLight, marginTop: 10 }}>Created {new Date(job.created).toLocaleDateString()}</div>
    </div>
  );
}

// ─── JOB VIEW ────────────────────────────────────────────────────────────────
function JobView({ job, onUpdate, onBack, onExport, onDelete, isMobile }) {
  const [tab, setTab] = useState("readings");

  function setField(path, val) {
    const keys = path.split(".");
    const updated = JSON.parse(JSON.stringify(job));
    let obj = updated;
    for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
    obj[keys[keys.length - 1]] = val;
    onUpdate(updated);
  }
  function addReading(r) { onUpdate({ ...job, readings: [...job.readings, r] }); }
  function deleteReading(idx) {
    if (!window.confirm("Remove this reading?")) return;
    onUpdate({ ...job, readings: job.readings.filter((_, i) => i !== idx) });
  }

  const tabs = [
    { id: "readings", label: "📋 Readings" },
    { id: "setup",    label: "⚙️ Setup"    },
    { id: "progress", label: "📈 Progress" },
    { id: "report",   label: "📄 Report"   },
  ];

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden", background: AG.bg }}>
      {/* Job sub-header */}
      <div style={{ background: AG.white, borderBottom: `1px solid ${AG.border}`, padding: "0 16px", display: "flex", alignItems: "center", gap: 10, height: 50, flexShrink: 0, boxShadow: AG.shadow }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: AG.blue, cursor: "pointer", fontSize: 18, padding: "0 6px 0 0", fontWeight: 700 }}>←</button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: AG.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {job.customer.name || "Unnamed Job"}
          </div>
          <div style={{ fontSize: 10, color: AG.textMed }}>{job.customer.address || "No address"} · {job.readings.length} visit{job.readings.length !== 1 ? "s" : ""}</div>
        </div>
        <button onClick={onExport} style={outlineBtn}>↓ Export JSON</button>
        <button onClick={onDelete} style={{ ...outlineBtn, borderColor: "#FFCDD2", color: "#B71C1C" }}>🗑</button>
      </div>

      {/* Tab bar */}
      <div style={{ display: "flex", background: AG.white, borderBottom: `1px solid ${AG.border}`, flexShrink: 0 }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{ flex: 1, padding: "10px 0", background: "none", border: "none", cursor: "pointer", fontSize: isMobile ? 9 : 10, color: tab === t.id ? AG.blue : AG.textMed, borderBottom: `3px solid ${tab === t.id ? AG.blue : "transparent"}`, fontFamily: "inherit", fontWeight: tab === t.id ? 700 : 400, letterSpacing: "0.03em" }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>
        {tab === "setup"    && <SetupTab job={job} setField={setField} isMobile={isMobile} />}
        {tab === "readings" && <ReadingsTab job={job} addReading={addReading} deleteReading={deleteReading} isMobile={isMobile} />}
        {tab === "progress" && <ProgressTab job={job} isMobile={isMobile} />}
        {tab === "report"   && <ReportTab job={job} isMobile={isMobile} />}
      </div>
    </div>
  );
}

// ─── SETUP TAB ───────────────────────────────────────────────────────────────
function SetupTab({ job, setField, isMobile }) {
  const L = parseFloat(job.room.length), W = parseFloat(job.room.width), H = parseFloat(job.room.height);
  const cubicFt = !isNaN(L) && !isNaN(W) && !isNaN(H) ? L * W * H : null;
  const sqFt    = !isNaN(L) && !isNaN(W) ? L * W : null;

  return (
    <div style={{ padding: 16, maxWidth: 820, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
      <RCard title="👤 Customer & Adjuster">
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 10, marginBottom: 10 }}>
          <div><RLabel>Customer Name</RLabel><RInput value={job.customer.name} onChange={(e) => setField("customer.name", e.target.value)} placeholder="John Smith" /></div>
          <div><RLabel>Phone</RLabel><RInput value={job.customer.phone} onChange={(e) => setField("customer.phone", e.target.value)} placeholder="(555) 555-5555" /></div>
        </div>
        <div style={{ marginBottom: 10 }}>
          <RLabel>Property Address</RLabel>
          <RInput value={job.customer.address} onChange={(e) => setField("customer.address", e.target.value)} placeholder="123 Main St, City, ST 12345" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: 10 }}>
          <div><RLabel>Adjuster Name</RLabel><RInput value={job.adjuster.name} onChange={(e) => setField("adjuster.name", e.target.value)} placeholder="Jane Doe" /></div>
          <div><RLabel>Insurance Company</RLabel><RInput value={job.adjuster.company} onChange={(e) => setField("adjuster.company", e.target.value)} placeholder="State Farm" /></div>
          <div><RLabel>Claim Number</RLabel><RInput value={job.adjuster.claim} onChange={(e) => setField("adjuster.claim", e.target.value)} placeholder="CLM-123456" /></div>
        </div>
      </RCard>

      <RCard title="🏠 Room Dimensions & Classification">
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 10 }}>
          <div><RLabel>Length (ft)</RLabel><RInput value={job.room.length} onChange={(e) => setField("room.length", e.target.value)} placeholder="20" /></div>
          <div><RLabel>Width (ft)</RLabel><RInput value={job.room.width} onChange={(e) => setField("room.width", e.target.value)} placeholder="15" /></div>
          <div><RLabel>Height (ft)</RLabel><RInput value={job.room.height} onChange={(e) => setField("room.height", e.target.value)} placeholder="9" /></div>
          <div><RLabel>Rooms Affected</RLabel><RInput value={job.room.rooms} onChange={(e) => setField("room.rooms", e.target.value)} placeholder="1" /></div>
        </div>
        {cubicFt !== null && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
            <StatPill label="Cubic Footage" val={`${cubicFt.toFixed(0)} ft³`} color={AG.blue} />
            <StatPill label="Square Footage" val={`${sqFt.toFixed(0)} ft²`} color={AG.blue} />
          </div>
        )}
        <RLabel>Water Damage Class (IICRC S500)</RLabel>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: 6, marginBottom: 8 }}>
          {DAMAGE_CLASSES.map((c) => (
            <button key={c.val} onClick={() => setField("damageClass", c.val)} style={{ background: job.damageClass === c.val ? AG.bluePale : AG.bg, border: `1.5px solid ${job.damageClass === c.val ? AG.blue : AG.border}`, borderRadius: 7, padding: "7px 4px", color: job.damageClass === c.val ? AG.blue : AG.textMed, fontSize: 10, cursor: "pointer", fontFamily: "inherit", fontWeight: job.damageClass === c.val ? 700 : 400 }}>
              {c.label}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 11, color: AG.textMed, padding: "7px 10px", background: AG.bluePale, borderRadius: 6, borderLeft: `3px solid ${AG.blue}`, marginBottom: 12 }}>
          {DAMAGE_CLASSES.find((c) => c.val === job.damageClass)?.desc}
        </div>
        <RLabel>Water Category</RLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {WATER_CATS.map((c) => (
            <button key={c.val} onClick={() => setField("waterCat", c.val)} style={{ background: job.waterCat === c.val ? `${c.color}10` : AG.bg, border: `1.5px solid ${job.waterCat === c.val ? c.color : AG.border}`, borderRadius: 7, padding: "8px 12px", color: job.waterCat === c.val ? c.color : AG.textMed, fontSize: 11, cursor: "pointer", fontFamily: "inherit", textAlign: "left", fontWeight: job.waterCat === c.val ? 700 : 400 }}>
              <span style={{ fontWeight: 700 }}>{c.label}</span>{" — "}<span style={{ fontSize: 10 }}>{c.desc}</span>
            </button>
          ))}
        </div>
      </RCard>

      <RCard title="🌊 Wet Areas">
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: 10 }}>
          <div><RLabel>Wet Floor Area (ft²)</RLabel><RInput value={job.areas.floor} onChange={(e) => setField("areas.floor", e.target.value)} placeholder="e.g. 250" /></div>
          <div><RLabel>Wet Ceiling / Wall above 2 ft (ft²)</RLabel><RInput value={job.areas.wall} onChange={(e) => setField("areas.wall", e.target.value)} placeholder="e.g. 100" /></div>
          <div><RLabel>Wall Insets / Offsets over 18 inches</RLabel><RInput value={job.areas.insets} onChange={(e) => setField("areas.insets", e.target.value)} placeholder="0" /></div>
        </div>
      </RCard>

      <RCard title="⚙️ Dehumidifier Specs">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 10 }}>
          {["LGR", "Conventional"].map((t) => (
            <button key={t} onClick={() => setField("dehu.type", t)} style={{ background: job.dehu.type === t ? AG.bluePale : AG.bg, border: `1.5px solid ${job.dehu.type === t ? AG.blue : AG.border}`, borderRadius: 7, padding: "8px 0", color: job.dehu.type === t ? AG.blue : AG.textMed, fontSize: 11, cursor: "pointer", fontFamily: "inherit", fontWeight: job.dehu.type === t ? 700 : 400 }}>
              {t}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div><RLabel>Airflow (CFM)</RLabel><RInput value={job.dehu.cfm} onChange={(e) => setField("dehu.cfm", e.target.value)} placeholder="e.g. 350" /></div>
          <div><RLabel>AHAM Rating (pints / day)</RLabel><RInput value={job.dehu.aham} onChange={(e) => setField("dehu.aham", e.target.value)} placeholder="e.g. 100" /></div>
        </div>
      </RCard>

      <EquipmentCard job={job} />
    </div>
  );
}

function EquipmentCard({ job }) {
  const L = parseFloat(job.room.length), W = parseFloat(job.room.width), H = parseFloat(job.room.height);
  const rooms = parseInt(job.room.rooms) || 1;
  const wf = parseFloat(job.areas.floor) || 0;
  const ww = parseFloat(job.areas.wall)  || 0;
  const wi = parseInt(job.areas.insets)  || 0;
  const aham = parseFloat(job.dehu.aham);
  const cubicFt = !isNaN(L) && !isNaN(W) && !isNaN(H) ? L * W * H : null;
  if (cubicFt === null) return null;

  const amFloor = Math.ceil(wf / 50);
  const amWall  = Math.ceil(ww / 100);
  const airMovers = rooms + amFloor + amWall + wi;
  const chartFactor = CHART_FACTORS[job.dehu.type][job.damageClass];
  const dehuCount = !isNaN(aham) && aham > 0 && chartFactor ? Math.ceil((cubicFt / chartFactor) / aham) : null;

  return (
    <RCard title="🔧 IICRC S500 Equipment Sizing">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div style={{ background: AG.bluePale, border: `1.5px solid ${AG.blueRule}`, borderRadius: 10, padding: 14, textAlign: "center" }}>
          <div style={{ fontSize: 10, color: AG.blue, fontWeight: 700, letterSpacing: "0.08em", marginBottom: 4 }}>AIR MOVERS</div>
          <div style={{ fontSize: 42, fontWeight: 900, color: AG.blue, lineHeight: 1 }}>{airMovers}</div>
        </div>
        <div style={{ background: AG.greenPale, border: "1.5px solid rgba(46,125,50,0.2)", borderRadius: 10, padding: 14, textAlign: "center" }}>
          <div style={{ fontSize: 10, color: AG.green, fontWeight: 700, letterSpacing: "0.08em", marginBottom: 4 }}>DEHUMIDIFIERS</div>
          {dehuCount !== null ? (
            <div style={{ fontSize: 42, fontWeight: 900, color: AG.green, lineHeight: 1 }}>{dehuCount}</div>
          ) : (
            <div style={{ fontSize: 11, color: AG.textMed, marginTop: 10 }}>
              {job.dehu.type === "Conventional" && job.damageClass === "4" ? "⚠️ Not rated for Class 4" : "Enter AHAM rating"}
            </div>
          )}
        </div>
      </div>
      <div style={{ background: AG.bg, borderRadius: 8, padding: "10px 12px", border: `1px solid ${AG.border}` }}>
        {[[`${rooms} affected room${rooms > 1 ? "s" : ""}`, rooms], [`Wet floor ${wf} ft² ÷ 50`, amFloor], [`Wet wall/ceiling ${ww} ft² ÷ 100`, amWall], [`Wall insets over 18"`, wi]].map(([label, count]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", fontSize: 11, color: AG.textMed, borderBottom: `1px solid ${AG.border}` }}>
            <span>{label}</span>
            <span style={{ color: AG.blue, fontWeight: 600 }}>+{count}</span>
          </div>
        ))}
        {chartFactor && (
          <div style={{ marginTop: 8, fontSize: 10, color: AG.textMed }}>
            Dehu formula: <span style={{ color: AG.blue, fontWeight: 600 }}>{cubicFt.toFixed(0)} ft³ ÷ {chartFactor} ÷ {job.dehu.aham || "?"} AHAM</span>
          </div>
        )}
      </div>
    </RCard>
  );
}

// ─── READINGS TAB ────────────────────────────────────────────────────────────
function ReadingsTab({ job, addReading, deleteReading, isMobile }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ padding: 16, maxWidth: 920, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: AG.text }}>Daily Moisture Readings</div>
          <div style={{ fontSize: 11, color: AG.textMed }}>{job.readings.length} visit{job.readings.length !== 1 ? "s" : ""} logged</div>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={showForm ? outlineBtn : primaryBtn}>
          {showForm ? "✕ Cancel" : "+ Log Today's Reading"}
        </button>
      </div>

      {showForm && <ReadingForm job={job} onAdd={(r) => { addReading(r); setShowForm(false); }} isMobile={isMobile} />}

      {job.readings.length === 0 && !showForm && (
        <div style={{ textAlign: "center", padding: "40px 20px", color: AG.textMed, fontSize: 11 }}>
          No readings yet. Log the first reading to start tracking drying progress.
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[...job.readings].reverse().map((r, revIdx) => {
          const idx = job.readings.length - 1 - revIdx;
          const roomCalc = calcPsych(r.room.dbt, r.room.rh);
          const exhCalc  = calcPsych(r.exhaust.dbt, r.exhaust.rh);
          const outCalc  = calcPsych(r.outdoor.dbt, r.outdoor.rh);
          const grainDep = roomCalc && exhCalc ? roomCalc.Wg - exhCalc.Wg : null;
          const cfm = parseFloat(job.dehu.cfm);
          const moistRemoved = grainDep !== null && !isNaN(cfm) && cfm > 0 ? 4.5 * cfm * grainDep : null;
          const ventRec = roomCalc && outCalc ? (roomCalc.Wg > outCalc.Wg ? "OPEN windows — outdoor air is drier" : "KEEP CLOSED — outdoor has more moisture") : null;
          const ventColor = roomCalc && outCalc ? (roomCalc.Wg > outCalc.Wg ? AG.green : "#B71C1C") : AG.textMed;

          return (
            <div key={r.id} style={{ background: AG.white, borderRadius: 12, border: `1px solid ${AG.border}`, overflow: "hidden", boxShadow: AG.shadow }}>
              <div style={{ padding: "10px 14px", background: AG.bluePale, borderBottom: `1px solid ${AG.blueRule}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: AG.blue }}>Visit {idx + 1}</span>
                  <span style={{ fontSize: 10, color: AG.textMed, marginLeft: 10 }}>
                    {new Date(r.date).toLocaleDateString()} {new Date(r.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                  {r.tech && <span style={{ fontSize: 10, color: AG.textMed, marginLeft: 10 }}>· {r.tech}</span>}
                </div>
                <button onClick={() => deleteReading(idx)} style={{ background: "none", border: "none", color: AG.textLight, cursor: "pointer", fontSize: 13 }}>✕</button>
              </div>
              <div style={{ padding: "12px 14px" }}>
                <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: 8, marginBottom: 10 }}>
                  {[
                    { label: "🌤️ Outdoor Air",   calc: outCalc,  raw: r.outdoor, col: AG.textMed },
                    { label: "🏠 Room Air",       calc: roomCalc, raw: r.room,    col: AG.blue    },
                    { label: "💨 Dehu Exhaust",   calc: exhCalc,  raw: r.exhaust, col: AG.green   },
                  ].map((s) => (
                    <div key={s.label} style={{ background: AG.bg, borderRadius: 8, padding: "9px 11px", border: `1px solid ${AG.border}` }}>
                      <div style={{ fontSize: 9, color: s.col, fontWeight: 700, letterSpacing: "0.08em", marginBottom: 5 }}>{s.label}</div>
                      <div style={{ fontSize: 10, color: AG.textMed }}>{s.raw.dbt}°F / {s.raw.rh}% RH</div>
                      {s.calc && (
                        <>
                          <div style={{ fontSize: 10, color: AG.textLight }}>WBT {s.calc.wb.toFixed(1)}°F · DP {s.calc.dp.toFixed(1)}°F</div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: s.col, marginTop: 3 }}>{s.calc.Wg.toFixed(1)} gr/lb · {s.calc.h.toFixed(1)} BTU/lb</div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: 6, marginBottom: r.notes ? 10 : 0 }}>
                  {grainDep !== null && <MiniStat label="Grain Depression" val={`${grainDep.toFixed(1)} gr/lb`} color={grainDep > 10 ? AG.green : grainDep > 0 ? "#E65100" : "#B71C1C"} />}
                  {moistRemoved !== null && <MiniStat label="Moisture Removed" val={`${moistRemoved.toFixed(0)} gr/hr`} color={AG.blue} />}
                  {ventRec && <MiniStat label="Ventilation" val={ventRec} color={ventColor} />}
                  {roomCalc && <MiniStat label="Dew Point" val={`${roomCalc.dp.toFixed(1)}°F${roomCalc.dp >= 65 ? " ⚠️" : ""}`} color={roomCalc.dp >= 65 ? "#B71C1C" : AG.textMed} />}
                </div>
                {r.notes && (
                  <div style={{ fontSize: 11, color: AG.textMed, padding: "8px 10px", background: AG.bg, borderRadius: 6, borderLeft: `3px solid ${AG.border}` }}>
                    {r.notes}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReadingForm({ job, onAdd, isMobile }) {
  const [form, setForm] = useState({ tech: "", outdoor: { dbt: "", rh: "" }, room: { dbt: "", rh: "" }, exhaust: { dbt: "", rh: "" }, notes: "" });
  const [err, setErr] = useState("");

  function sf(path, v) {
    setForm((f) => {
      const u = JSON.parse(JSON.stringify(f));
      const keys = path.split(".");
      let o = u;
      for (let i = 0; i < keys.length - 1; i++) o = o[keys[i]];
      o[keys[keys.length - 1]] = v;
      return u;
    });
  }
  function submit() {
    if (!form.room.dbt || !form.room.rh) { setErr("Room air DBT and RH are required"); return; }
    onAdd({ id: Date.now().toString(), date: new Date().toISOString(), ...form });
  }

  const roomCalc = calcPsych(form.room.dbt, form.room.rh);
  const exhCalc  = calcPsych(form.exhaust.dbt, form.exhaust.rh);
  const outCalc  = calcPsych(form.outdoor.dbt, form.outdoor.rh);
  const sections = [
    { label: "🌤️ OUTDOOR AIR",   key: "outdoor", col: AG.textMed, calc: outCalc  },
    { label: "🏠 ROOM AIR *",     key: "room",    col: AG.blue,    calc: roomCalc },
    { label: "💨 DEHU EXHAUST",   key: "exhaust", col: AG.green,   calc: exhCalc  },
  ];

  return (
    <div style={{ background: AG.white, borderRadius: 12, border: `1.5px solid ${AG.blue}`, padding: 16, marginBottom: 14, boxShadow: AG.shadowMd }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: AG.blue, marginBottom: 12 }}>Log Reading — {new Date().toLocaleDateString()}</div>
      <div style={{ marginBottom: 10 }}><RLabel>Tech Name (optional)</RLabel><RInput value={form.tech} onChange={(e) => sf("tech", e.target.value)} placeholder="Your name" /></div>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: 12, marginBottom: 10 }}>
        {sections.map((sec) => (
          <div key={sec.key}>
            <div style={{ fontSize: 9, color: sec.col, fontWeight: 700, letterSpacing: "0.1em", marginBottom: 7 }}>{sec.label}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              <div><RLabel>DBT (°F)</RLabel><RInput value={form[sec.key].dbt} onChange={(e) => sf(`${sec.key}.dbt`, e.target.value)} placeholder="°F" /></div>
              <div><RLabel>RH (%)</RLabel><RInput value={form[sec.key].rh} onChange={(e) => sf(`${sec.key}.rh`, e.target.value)} placeholder="%" /></div>
            </div>
            {sec.calc && <div style={{ marginTop: 5, fontSize: 9, color: AG.textLight }}>{sec.calc.Wg.toFixed(1)} gr/lb · DP {sec.calc.dp.toFixed(1)}°F</div>}
          </div>
        ))}
      </div>
      <div style={{ marginBottom: 12 }}>
        <RLabel>Notes</RLabel>
        <textarea value={form.notes} onChange={(e) => sf("notes", e.target.value)} placeholder="Observations, equipment adjustments, material readings..." rows={2} style={{ width: "100%", background: AG.bg, border: `1px solid ${AG.border}`, borderRadius: 7, padding: "8px 10px", color: AG.text, fontSize: 11, fontFamily: "inherit", lineHeight: 1.5, resize: "vertical", outline: "none", boxSizing: "border-box" }} />
      </div>
      {err && <div style={{ fontSize: 11, color: "#B71C1C", marginBottom: 10, padding: "6px 10px", background: "#FFEBEE", borderRadius: 6 }}>{err}</div>}
      <button onClick={submit} style={greenBtn}>Save Reading</button>
    </div>
  );
}

// ─── PROGRESS TAB ────────────────────────────────────────────────────────────
function ProgressTab({ job, isMobile }) {
  if (job.readings.length < 2) {
    return (
      <div style={{ padding: 24, textAlign: "center", color: AG.textMed, fontSize: 11, lineHeight: 1.8 }}>
        Log at least 2 readings to see drying progress charts.
      </div>
    );
  }

  const pts = job.readings.map((r, i) => {
    const room = calcPsych(r.room.dbt, r.room.rh);
    const out  = calcPsych(r.outdoor.dbt, r.outdoor.rh);
    return { i, date: new Date(r.date).toLocaleDateString([], { month: "numeric", day: "numeric" }), roomGPP: room ? room.Wg : null, roomRH: room ? room.rh * 100 : null, roomDP: room ? room.dp : null, outdoorGPP: out ? out.Wg : null };
  });

  const validPts = pts.filter((p) => p.roomGPP !== null);
  const allGPP   = validPts.map((p) => p.roomGPP);
  const allOut   = validPts.map((p) => p.outdoorGPP).filter(Boolean);
  const maxGPP   = Math.max(...allGPP, ...allOut) + 5;
  const minGPP   = Math.max(0, Math.min(...allGPP, ...allOut) - 5);

  const GW = 580, GH = 190, PL = 42, PR = 14, PT = 16, PB = 36;
  const gcw = GW - PL - PR, gch = GH - PT - PB;
  const gx  = (i) => validPts.length < 2 ? PL : (i / (validPts.length - 1)) * gcw + PL;
  const gy  = (v) => PT + gch - (v - minGPP) / (maxGPP - minGPP) * gch;

  const roomPoly = validPts.map((p, i) => `${gx(i).toFixed(1)},${gy(p.roomGPP).toFixed(1)}`).join(" ");
  const outPoly  = validPts.filter((p) => p.outdoorGPP !== null).map((p, i) => `${gx(i).toFixed(1)},${gy(p.outdoorGPP).toFixed(1)}`).join(" ");

  const first = validPts[0]?.roomGPP;
  const last  = validPts[validPts.length - 1]?.roomGPP;
  const totalDrop = first && last ? first - last : null;
  const pctDrop   = totalDrop && first ? (totalDrop / first * 100) : null;
  const perDay    = totalDrop && validPts.length > 1 ? totalDrop / (validPts.length - 1) : null;

  const alerts = [];
  if (last) {
    if (last > 100) alerts.push({ level: "danger", msg: `Room GPP is ${last.toFixed(1)} gr/lb — critically saturated. Verify equipment is running and positioned correctly.` });
    else if (last > 70) alerts.push({ level: "warn", msg: `Room GPP is ${last.toFixed(1)} gr/lb — above target range. Continue monitoring daily.` });
    else alerts.push({ level: "ok", msg: `Room GPP is ${last.toFixed(1)} gr/lb — progressing toward dry standard.` });
  }
  if (perDay !== null && perDay < 5 && validPts.length >= 3) alerts.push({ level: "warn", msg: `Average grain reduction of ${perDay.toFixed(1)} gr/lb/day is low. Check for hidden moisture or equipment issues.` });
  const lastOut = pts.filter((p) => p.outdoorGPP !== null).slice(-1)[0];
  if (last && lastOut?.outdoorGPP && last > lastOut.outdoorGPP + 5) alerts.push({ level: "info", msg: `Outdoor air (${lastOut.outdoorGPP.toFixed(1)} gr/lb) is significantly drier. Consider ventilation if structure permits.` });

  return (
    <div style={{ padding: 16, maxWidth: 920, margin: "0 auto", display: "flex", flexDirection: "column", gap: 10 }}>
      {alerts.map((a, i) => {
        const styles = {
          danger: { bg: "#FFEBEE", border: "#FFCDD2", text: "#B71C1C", icon: "🚨" },
          warn:   { bg: "#FFF8E1", border: "#FFECB3", text: "#E65100", icon: "⚠️" },
          ok:     { bg: AG.greenPale, border: "rgba(46,125,50,0.2)", text: AG.green, icon: "✅" },
          info:   { bg: AG.bluePale, border: AG.blueRule, text: AG.blue, icon: "💡" },
        }[a.level];
        return (
          <div key={i} style={{ padding: "10px 14px", borderRadius: 8, background: styles.bg, border: `1px solid ${styles.border}`, display: "flex", gap: 10 }}>
            <span style={{ fontSize: 14, flexShrink: 0 }}>{styles.icon}</span>
            <span style={{ fontSize: 11, color: styles.text, lineHeight: 1.6 }}>{a.msg}</span>
          </div>
        );
      })}

      <RCard title="📈 Humidity Ratio Trend (gr/lb)">
        <div style={{ overflowX: "auto" }}>
          <svg viewBox={`0 0 ${GW} ${GH}`} style={{ width: "100%", minWidth: 300, display: "block" }}>
            <rect x={PL} y={PT} width={gcw} height={gch} fill={AG.bg} rx={5} stroke={AG.border} strokeWidth={1} />
            {[0, 25, 50, 75, 100].map((pct) => {
              const v = minGPP + (maxGPP - minGPP) * pct / 100;
              const yy = gy(v);
              return (
                <g key={pct}>
                  <line x1={PL} y1={yy} x2={PL + gcw} y2={yy} stroke={AG.border} strokeWidth={1} />
                  <text x={PL - 4} y={yy + 3.5} textAnchor="end" fontSize={8} fill={AG.textLight}>{v.toFixed(0)}</text>
                </g>
              );
            })}
            {outPoly && <polyline points={outPoly} fill="none" stroke="rgba(100,130,100,0.5)" strokeWidth={1.5} strokeDasharray="5,4" />}
            {roomPoly && <polyline points={roomPoly} fill="none" stroke={AG.blue} strokeWidth={2.5} />}
            {validPts.map((p, i) => <circle key={i} cx={gx(i)} cy={gy(p.roomGPP)} r={5} fill={AG.white} stroke={AG.blue} strokeWidth={2} />)}
            {validPts.map((p, i) => <text key={i} x={gx(i)} y={GH - PB + 14} textAnchor="middle" fontSize={9} fill={AG.textMed}>{p.date}</text>)}
            <text x={PL + gcw - 4} y={PT + 11} textAnchor="end" fontSize={9} fill={AG.blue} fontWeight="700">● Room GPP</text>
            <text x={PL + gcw - 4} y={PT + 22} textAnchor="end" fontSize={9} fill="rgba(100,130,100,0.8)">-- Outdoor GPP</text>
          </svg>
        </div>
      </RCard>

      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: 8 }}>
        <StatPill label="Starting GPP" val={first ? `${first.toFixed(1)} gr/lb` : "—"} color="#B71C1C"  />
        <StatPill label="Current GPP"  val={last  ? `${last.toFixed(1)} gr/lb`  : "—"} color={AG.blue}  />
        <StatPill label="Total Drop"   val={pctDrop ? `${pctDrop.toFixed(0)}%` : "—"} color={AG.green}  />
        <StatPill label="Avg / Day"    val={perDay ? `${perDay.toFixed(1)} gr/lb` : "—"} color="#E65100" />
      </div>

      <RCard title="📅 Visit Log Summary">
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
            <thead>
              <tr>
                {["Visit", "Date", "Room GPP", "RH", "Dew Pt", "Outdoor GPP", "Δ Prev"].map((h) => (
                  <th key={h} style={{ padding: "6px 8px", textAlign: "left", color: AG.textMed, borderBottom: `2px solid ${AG.border}`, fontSize: 9, letterSpacing: "0.06em", fontWeight: 700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pts.map((p, i) => {
                const prev  = i > 0 ? pts[i - 1] : null;
                const delta = p.roomGPP && prev?.roomGPP ? p.roomGPP - prev.roomGPP : null;
                return (
                  <tr key={i} style={{ borderBottom: `1px solid ${AG.borderLight}` }}>
                    <td style={{ padding: "7px 8px", color: AG.textMed }}>{i + 1}</td>
                    <td style={{ padding: "7px 8px", color: AG.textMed }}>{p.date}</td>
                    <td style={{ padding: "7px 8px", fontWeight: 700, color: AG.blue }}>{p.roomGPP?.toFixed(1) || "—"}</td>
                    <td style={{ padding: "7px 8px", color: p.roomRH > 70 ? "#B71C1C" : AG.green, fontWeight: 600 }}>{p.roomRH?.toFixed(0) || "—"}%</td>
                    <td style={{ padding: "7px 8px", color: p.roomDP > 65 ? "#B71C1C" : AG.textMed }}>{p.roomDP?.toFixed(1) || "—"}°F</td>
                    <td style={{ padding: "7px 8px", color: AG.textMed }}>{p.outdoorGPP?.toFixed(1) || "—"}</td>
                    <td style={{ padding: "7px 8px", fontWeight: 700, color: delta === null ? AG.textLight : delta < 0 ? AG.green : "#B71C1C" }}>
                      {delta !== null ? (delta < 0 ? delta.toFixed(1) : `+${delta.toFixed(1)}`) : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </RCard>
    </div>
  );
}

// ─── REPORT TAB ──────────────────────────────────────────────────────────────
function ReportTab({ job, isMobile }) {
  function printReport() {
    const cat = WATER_CATS.find((c) => c.val === job.waterCat);
    const cls = DAMAGE_CLASSES.find((c) => c.val === job.damageClass);
    const L = parseFloat(job.room.length), W = parseFloat(job.room.width), H = parseFloat(job.room.height);
    const cubicFt = !isNaN(L) && !isNaN(W) && !isNaN(H) ? L * W * H : null;
    const readingRows = job.readings.map((r, i) => {
      const room = calcPsych(r.room.dbt, r.room.rh);
      const exh  = calcPsych(r.exhaust.dbt, r.exhaust.rh);
      const gd   = room && exh ? room.Wg - exh.Wg : null;
      return `<tr><td>${i + 1}</td><td>${new Date(r.date).toLocaleDateString()}</td><td>${r.tech || "—"}</td><td>${r.room.dbt}°F / ${r.room.rh}%</td><td>${room?.Wg.toFixed(1) || "—"}</td><td>${room?.dp.toFixed(1) || "—"}</td><td>${gd?.toFixed(1) || "—"}</td><td>${r.notes || "—"}</td></tr>`;
    }).join("");
    const html = `<!DOCTYPE html><html><head><title>Drying Report — Air Guardian Inc.</title>
<style>body{font-family:Arial,sans-serif;font-size:11px;color:#1a2a3a;padding:24px;}
.hdr{background:linear-gradient(135deg,#1565C0,#0D47A1);color:#fff;padding:16px 20px;border-radius:8px;margin-bottom:16px;}
.hdr h1{margin:0 0 4px;font-size:20px;} .hdr p{margin:0;font-size:10px;opacity:0.75;}
h2{font-size:12px;color:#1565C0;border-bottom:2px solid #E3F2FD;padding-bottom:4px;margin:16px 0 8px;}
table{width:100%;border-collapse:collapse;margin-bottom:12px;}
th{background:#E3F2FD;padding:5px 8px;text-align:left;font-size:9px;letter-spacing:0.06em;border:1px solid #D0E4F7;color:#1565C0;}
td{padding:5px 8px;border:1px solid #E8F2FB;vertical-align:top;}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;}
.cell{padding:8px 12px;background:#F4F8FF;border:1px solid #D0E4F7;border-radius:6px;}
.lbl{font-size:8px;color:#7B94AA;letter-spacing:0.08em;margin-bottom:2px;}
.val{font-size:13px;font-weight:700;color:#1A2A3A;}
.footer{font-size:9px;color:#7B94AA;margin-top:20px;padding-top:10px;border-top:1px solid #E8F2FB;}</style>
</head><body>
<div class="hdr"><h1>🛡️ Air Guardian Inc. — Moisture Drying Report</h1><p>Generated ${new Date().toLocaleString()} · IICRC S500 Standards · I-P Units · Sea Level</p></div>
<h2>Job Information</h2>
<div class="grid">
<div class="cell"><div class="lbl">CUSTOMER</div><div class="val">${job.customer.name || "—"}</div><div>${job.customer.address || ""}</div><div>${job.customer.phone || ""}</div></div>
<div class="cell"><div class="lbl">ADJUSTER / CLAIM</div><div class="val">${job.adjuster.name || "—"}</div><div>${job.adjuster.company || ""}</div><div>Claim: ${job.adjuster.claim || "—"}</div></div>
<div class="cell"><div class="lbl">CLASSIFICATION</div><div class="val">${cls?.label}</div><div>${cat?.label}</div></div>
<div class="cell"><div class="lbl">DIMENSIONS</div><div>${job.room.length || "?"}×${job.room.width || "?"}×${job.room.height || "?"} ft${cubicFt ? ` = ${cubicFt.toFixed(0)} ft³` : ""}</div><div>${job.room.rooms} room(s) affected</div></div>
</div>
<h2>Daily Moisture Readings</h2>
<table><thead><tr><th>#</th><th>Date</th><th>Tech</th><th>Room DBT/RH</th><th>GPP</th><th>Dew Pt</th><th>Grain Dep.</th><th>Notes</th></tr></thead><tbody>${readingRows}</tbody></table>
<div class="footer">Psych Pro by Air Guardian Inc. · Powered by IICRC S500 Standards · I-P Units at Sea Level (29.921 inHg)</div>
</body></html>`;
    const w = window.open("", "_blank");
    w.document.write(html); w.document.close(); w.print();
  }

  function exportCSV() {
    const rows = [["Visit","Date","Tech","Room DBT","Room RH","Room GPP","Room WBT","Room DP","Room h","Exhaust DBT","Exhaust RH","Exhaust GPP","Grain Depression","Outdoor DBT","Outdoor RH","Outdoor GPP","Notes"]];
    job.readings.forEach((r, i) => {
      const room = calcPsych(r.room.dbt, r.room.rh);
      const exh  = calcPsych(r.exhaust.dbt, r.exhaust.rh);
      const out  = calcPsych(r.outdoor.dbt, r.outdoor.rh);
      const gd   = room && exh ? room.Wg - exh.Wg : null;
      rows.push([i+1,new Date(r.date).toLocaleString(),r.tech||"",r.room.dbt,r.room.rh,room?.Wg.toFixed(2)||"",room?.wb.toFixed(2)||"",room?.dp.toFixed(2)||"",room?.h.toFixed(3)||"",r.exhaust.dbt,r.exhaust.rh,exh?.Wg.toFixed(2)||"",gd?.toFixed(2)||"",r.outdoor.dbt,r.outdoor.rh,out?.Wg.toFixed(2)||"",r.notes||""]);
    });
    const csv = rows.map((r) => r.map((c) => `"${String(c).replaceAll('"','""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `psych-${(job.customer.name || "job").replace(/\s+/g, "-")}-readings.csv`;
    document.body.appendChild(a); a.click(); a.remove();
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(job, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `psych-${(job.customer.name || "job").replace(/\s+/g, "-").toLowerCase()}-${job.id}.json`;
    document.body.appendChild(a); a.click(); a.remove();
  }

  function printXactimate() {
    const cat = WATER_CATS.find((c) => c.val === job.waterCat);
    const cls = DAMAGE_CLASSES.find((c) => c.val === job.damageClass);
    const L = parseFloat(job.room.length), W = parseFloat(job.room.width), H = parseFloat(job.room.height);
    const cubicFt = !isNaN(L) && !isNaN(W) && !isNaN(H) ? L * W * H : null;
    const rooms = parseInt(job.room.rooms) || 1;
    const wf = parseFloat(job.areas.floor) || 0;
    const ww = parseFloat(job.areas.wall) || 0;
    const wi = parseInt(job.areas.insets) || 0;
    const aham = parseFloat(job.dehu.aham);
    const amFloor = Math.ceil(wf / 50);
    const amWall  = Math.ceil(ww / 100);
    const airMovers = rooms + amFloor + amWall + wi;
    const chartFactor = CHART_FACTORS[job.dehu.type][job.damageClass];
    const dehuCount = cubicFt && !isNaN(aham) && aham > 0 && chartFactor ? Math.ceil((cubicFt / chartFactor) / aham) : null;
    const visits = job.readings.length;
    const firstVisit = visits > 0 ? new Date(job.readings[0].date).toLocaleDateString() : "—";
    const lastVisit  = visits > 0 ? new Date(job.readings[visits - 1].date).toLocaleDateString() : "—";
    const firstCalc  = visits > 0 ? calcPsych(job.readings[0].room.dbt, job.readings[0].room.rh) : null;
    const lastCalc   = visits > 0 ? calcPsych(job.readings[visits - 1].room.dbt, job.readings[visits - 1].room.rh) : null;
    const pctDrop    = firstCalc && lastCalc && firstCalc.Wg > 0 ? ((firstCalc.Wg - lastCalc.Wg) / firstCalc.Wg * 100).toFixed(1) : null;
    const isGray  = job.waterCat === "2";
    const isBlack = job.waterCat === "3";
    const isClass3or4 = job.damageClass === "3" || job.damageClass === "4";
    const isClass4    = job.damageClass === "4";
    const dehuCode = job.dehu.type === "LGR" ? "WTRDAM LAR" : "WTRDAM DEH";

    const equipRows = [
      dehuCount ? `<tr><td>${job.dehu.type} Dehumidifier</td><td class="code">${dehuCode}</td><td>${dehuCount}</td><td>${visits}</td><td class="total">${dehuCount * visits}</td><td>${aham ? `${aham} pt/day AHAM · ${cubicFt ? cubicFt.toFixed(0) : "?"} ft³ ÷ ${chartFactor} ÷ ${aham}` : "—"}</td></tr>` : `<tr><td>${job.dehu.type} Dehumidifier</td><td class="code">${dehuCode}</td><td>—</td><td>${visits}</td><td class="total">—</td><td>Enter AHAM rating in Setup to calculate</td></tr>`,
      `<tr><td>Air Mover (Axial)</td><td class="code">WTRDAM AF</td><td>${airMovers}</td><td>${visits}</td><td class="total">${airMovers * visits}</td><td>${rooms} room(s) + ${amFloor} floor + ${amWall} wall + ${wi} inset(s)</td></tr>`,
      `<tr><td>Daily Monitoring Visit</td><td class="code">WTRDAM MNTR</td><td>1</td><td>${visits}</td><td class="total">${visits}</td><td>Per IICRC S500 — one per technician visit</td></tr>`,
      (isGray || isBlack) ? `<tr class="triggered"><td>Antimicrobial Application</td><td class="code">WTRDAM AMB</td><td>—</td><td>—</td><td class="total">—</td><td>${cat?.label} — verify sq ft scope with estimator</td></tr>` : "",
      isClass3or4 ? `<tr class="triggered"><td>Specialty / Structural Drying</td><td class="code">WTRDAM SDC</td><td>—</td><td>—</td><td class="total">—</td><td>${cls?.label} — verify scope and method</td></tr>` : "",
      isBlack ? `<tr class="triggered"><td>Structural Demo / Tear-Out</td><td class="code">WTRDAM</td><td>—</td><td>—</td><td class="total">—</td><td>Cat 3 — contaminated materials; confirm scope</td></tr>` : "",
    ].filter(Boolean).join("");

    const triggerRows = [
      [true,                  "Water Mitigation — Equipment",        `${dehuCount || "?"} dehu(s) + ${airMovers} air movers`],
      [true,                  "Daily Monitoring Visits",             `${visits} visit(s) · ${firstVisit} through ${lastVisit}`],
      [isGray || isBlack,     "Antimicrobial Application",           `Triggered by ${cat?.label}`],
      [isClass3or4,           "Specialty / Structural Drying",       `Triggered by ${cls?.label}`],
      [isBlack || isClass3or4,"Structural Demo / Tear-Out",          "Verify scope — field documentation required"],
      [isBlack,               "Content Manipulation / Pack-Out",     "Cat 3 contamination — verify necessity"],
    ].map(([triggered, label, note]) =>
      `<tr class="${triggered ? "trig-yes" : "trig-no"}"><td>${triggered ? "✓" : "✗"}</td><td>${label}</td><td>${triggered ? note : "Not triggered by current classification"}</td></tr>`
    ).join("");

    const visitTableRows = job.readings.map((r, i) => {
      const rc = calcPsych(r.room.dbt, r.room.rh);
      const ec = calcPsych(r.exhaust.dbt, r.exhaust.rh);
      const gd = rc && ec ? (rc.Wg - ec.Wg).toFixed(1) : "—";
      const cfm = parseFloat(job.dehu.cfm);
      const mr  = gd !== "—" && !isNaN(cfm) && cfm > 0 ? (4.5 * cfm * parseFloat(gd)).toFixed(0) : "—";
      return `<tr><td>${i + 1}</td><td>${new Date(r.date).toLocaleDateString()}</td><td>${r.tech || "—"}</td><td>${rc ? rc.Wg.toFixed(1) : "—"}</td><td>${rc ? (rc.rh * 100).toFixed(0) + "%" : "—"}</td><td>${rc ? rc.dp.toFixed(1) + "°F" : "—"}</td><td>${gd}</td><td>${mr}</td><td>${dehuCount || "—"}</td><td>${airMovers}</td></tr>`;
    }).join("");

    const html = `<!DOCTYPE html><html><head><title>Xactimate Summary — Air Guardian Inc.</title>
<style>
*{box-sizing:border-box;}
body{font-family:Arial,sans-serif;font-size:11px;color:#1a2a3a;padding:24px;max-width:980px;margin:0 auto;}
.hdr{background:linear-gradient(135deg,#1565C0,#0D47A1);color:#fff;padding:16px 20px;border-radius:8px;margin-bottom:18px;}
.hdr h1{margin:0 0 4px;font-size:17px;}.hdr .sub{font-size:9px;opacity:0.7;margin:0;}
.hdr .meta{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:12px;}
.hdr .mc{background:rgba(255,255,255,0.12);border-radius:6px;padding:8px 11px;}
.hdr .ml{font-size:8px;letter-spacing:0.1em;opacity:0.65;margin-bottom:2px;}
.hdr .mv{font-size:13px;font-weight:700;}.hdr .ms{font-size:10px;opacity:0.8;}
h2{font-size:11px;color:#1565C0;border-bottom:2px solid #E3F2FD;padding-bottom:4px;margin:18px 0 9px;letter-spacing:0.07em;text-transform:uppercase;}
table{width:100%;border-collapse:collapse;margin-bottom:14px;font-size:10.5px;}
th{background:#E3F2FD;padding:6px 8px;text-align:left;font-size:8.5px;letter-spacing:0.07em;border:1px solid #D0E4F7;color:#1565C0;text-transform:uppercase;}
td{padding:6px 8px;border:1px solid #E8F2FB;vertical-align:middle;}
tr:nth-child(even) td{background:#F9FCFF;}
td.code{font-family:monospace;font-weight:700;color:#1565C0;font-size:10px;letter-spacing:0.04em;}
td.total{font-weight:800;font-size:14px;color:#1A2A3A;text-align:center;}
.triggered td{background:#FFF8E1!important;}
.trig-yes td:first-child{color:#2E7D32;font-weight:800;font-size:15px;}
.trig-no td{color:#BDBDBD;}.trig-no td:first-child{font-size:15px;}
.stats{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px;}
.stat{background:#F4F8FF;border:1px solid #D0E4F7;border-radius:7px;padding:9px 11px;}
.sl{font-size:8px;color:#7B94AA;letter-spacing:0.08em;margin-bottom:2px;text-transform:uppercase;}
.sv{font-size:16px;font-weight:800;color:#1565C0;}
.notice{background:#FFF8E1;border:1px solid #FFECB3;border-left:4px solid #FFC107;border-radius:6px;padding:9px 13px;font-size:10px;color:#5D4037;margin-bottom:14px;line-height:1.65;}
.footer{font-size:8.5px;color:#7B94AA;margin-top:20px;padding-top:8px;border-top:1px solid #E8F2FB;}
@media print{body{padding:10px;}.notice{-webkit-print-color-adjust:exact;print-color-adjust:exact;}}
</style></head><body>
<div class="hdr">
  <h1>🛡️ Air Guardian Inc. — Xactimate Equipment Summary</h1>
  <p class="sub">Generated ${new Date().toLocaleString()} · IICRC S500 Standards · Reference Only — All Line Items Must Be Verified in Xactimate</p>
  <div class="meta">
    <div class="mc"><div class="ml">CUSTOMER / JOB</div><div class="mv">${job.customer.name || "—"}</div><div class="ms">${job.customer.address || "No address"} · ${job.customer.phone || ""}</div></div>
    <div class="mc"><div class="ml">CLAIM / ADJUSTER</div><div class="mv">Claim: ${job.adjuster.claim || "—"}</div><div class="ms">${job.adjuster.company || "—"} · ${job.adjuster.name || "—"}</div></div>
    <div class="mc"><div class="ml">CLASSIFICATION</div><div class="mv">${cls?.label || "—"}</div><div class="ms">${cat?.label || "—"} · ${job.dehu.type} Dehu</div></div>
  </div>
</div>

<div class="notice">⚠️ <strong>Reference Document Only.</strong> Xactimate line item codes are provided as a field guide. All quantities, line items, and pricing must be independently verified and entered in Xactimate by a licensed estimator. Local pricing, carrier requirements, and scope conditions may vary.</div>

<h2>Drying Summary</h2>
<div class="stats">
  <div class="stat"><div class="sl">Total Visits</div><div class="sv">${visits}</div></div>
  <div class="stat"><div class="sl">Date Range</div><div class="sv" style="font-size:11px;line-height:1.3">${firstVisit}<br>${lastVisit}</div></div>
  <div class="stat"><div class="sl">Start GPP</div><div class="sv" style="color:#B71C1C">${firstCalc ? firstCalc.Wg.toFixed(1) : "—"}</div></div>
  <div class="stat"><div class="sl">End GPP</div><div class="sv" style="color:#2E7D32">${lastCalc ? lastCalc.Wg.toFixed(1) : "—"}</div></div>
  <div class="stat"><div class="sl">Reduction</div><div class="sv" style="color:#2E7D32">${pctDrop ? pctDrop + "%" : "—"}</div></div>
</div>

<h2>Equipment Schedule</h2>
<table>
  <thead><tr><th>Equipment</th><th>Xactimate Code Ref</th><th>Units</th><th>Days / Visits</th><th style="text-align:center">Total Unit-Days</th><th>Basis / Notes</th></tr></thead>
  <tbody>${equipRows}</tbody>
</table>

<h2>Triggered Line Item Categories</h2>
<table>
  <thead><tr><th style="width:30px"></th><th>Category</th><th>Basis</th></tr></thead>
  <tbody>${triggerRows}</tbody>
</table>

<h2>Daily Visit Log</h2>
<table>
  <thead><tr><th>#</th><th>Date</th><th>Tech</th><th>Room GPP</th><th>RH</th><th>Dew Pt</th><th>Grain Dep.</th><th>Moisture Removed</th><th>Dehus</th><th>Air Movers</th></tr></thead>
  <tbody>${visitTableRows}</tbody>
</table>

<div class="footer">Psych Pro by Air Guardian Inc. · IICRC S500 Equipment Sizing · I-P Units at Sea Level (29.921 inHg) · This document is a field reference only and does not constitute a complete or binding Xactimate estimate. All line item codes, quantities, and pricing must be verified by a licensed estimator in Xactimate software.</div>
</body></html>`;

    const w = window.open("", "_blank");
    w.document.write(html);
    w.document.close();
    w.print();
  }

  return (
    <div style={{ padding: 16, maxWidth: 700, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
      <RCard title="📄 Export Options">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { icon: "🖨️", title: "Print Insurance Report",  desc: "Formatted Air Guardian branded report with all readings and drying data. Opens print dialog — save as PDF for adjusters.", action: printReport, label: "Print / Save PDF", style: primaryBtn },
            { icon: "📊", title: "Export Readings as CSV",  desc: "All daily readings with full psychrometric calculations in spreadsheet format.", action: exportCSV, label: "Download CSV", style: outlineBtn },
            { icon: "💾", title: "Export Job File (JSON)",  desc: "Complete job backup — import on any device to continue the job or hand off to another technician.", action: exportJSON, label: "Export JSON", style: outlineBtn },
            { icon: "📋", title: "Xactimate Equipment Summary", desc: "Equipment schedule with unit-days, Xactimate line item code references, triggered category checklist, and full visit log — formatted for your estimator.", action: printXactimate, label: "Generate Summary", style: greenBtn },
          ].map((opt) => (
            <div key={opt.title} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", background: AG.bg, borderRadius: 10, border: `1px solid ${AG.border}` }}>
              <div style={{ fontSize: 22, flexShrink: 0 }}>{opt.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: AG.text, marginBottom: 2 }}>{opt.title}</div>
                <div style={{ fontSize: 10, color: AG.textMed, lineHeight: 1.5 }}>{opt.desc}</div>
              </div>
              <button onClick={opt.action} style={{ ...opt.style, flexShrink: 0 }}>{opt.label}</button>
            </div>
          ))}
        </div>
      </RCard>

      <RCard title="ℹ️ Job Summary">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {[
            ["Customer",      job.customer.name    || "—"],
            ["Address",       job.customer.address || "—"],
            ["Claim #",       job.adjuster.claim   || "—"],
            ["Insurance",     job.adjuster.company || "—"],
            ["Damage Class",  DAMAGE_CLASSES.find((c) => c.val === job.damageClass)?.label],
            ["Water Category",WATER_CATS.find((c) => c.val === job.waterCat)?.label],
            ["Dehu Type",     job.dehu.type],
            ["Total Visits",  job.readings.length],
            ["Created",       new Date(job.created).toLocaleDateString()],
            ["Last Reading",  job.readings.length ? new Date(job.readings[job.readings.length-1].date).toLocaleDateString() : "None"],
          ].map(([l, v]) => (
            <div key={l} style={{ padding: "5px 0", borderBottom: `1px solid ${AG.borderLight}` }}>
              <div style={{ fontSize: 8, color: AG.textLight, letterSpacing: "0.08em", textTransform: "uppercase" }}>{l}</div>
              <div style={{ fontSize: 11, color: AG.text, fontWeight: 500 }}>{v}</div>
            </div>
          ))}
        </div>
      </RCard>
    </div>
  );
}

// ─── CHART VIEW ───────────────────────────────────────────────────────────────
function ChartView({ isMobile, jobContext = null }) {
  const [pt1, setPt1]         = useState(null);
  const [pt2, setPt2]         = useState(null);
  const [ptOut, setPtOut]     = useState(null);
  const [mode, setMode]       = useState("pt1");
  const [useJobData, setUseJobData] = useState(false);
  const [useJobCfm, setUseJobCfm]   = useState(false);
  const [showWB, setShowWB] = useState(true);
  const [showH, setShowH]   = useState(false);
  const [showV, setShowV]   = useState(false);
  const [hovered, setHovered] = useState(null);
  const [sideTab, setSideTab] = useState("input");
  const [fPt, setFPt]     = useState("pt1");
  const [fByRH, setFByRH] = useState(true);
  const [fDBT, setFDBT]   = useState("");
  const [fSec, setFSec]   = useState("");
  const [fErr, setFErr]   = useState("");
  const [cfmInput, setCfmInput] = useState("");
  const [zoom, setZoom] = useState(100);
  const [scrollX, setScrollX] = useState(0);
  const chartScrollRef = useRef(null);

  // Auto-populate points from last job reading
  useEffect(() => {
    if (useJobData && jobContext?.lastReading) {
      const r = jobContext.lastReading;
      function makePt(dbt, rh_pct) {
        const T = parseFloat(dbt), rh = parseFloat(rh_pct) / 100;
        if (isNaN(T) || isNaN(rh)) return null;
        const W = wFromRH(T, rh);
        const WgSat = wFromRH(T, 1) * 7000;
        return { T, W: Math.min(W, wFromRH(T, 1)), Wg: Math.min(W * 7000, WgSat) };
      }
      setPt1(makePt(r.room.dbt, r.room.rh));
      setPt2(makePt(r.exhaust.dbt, r.exhaust.rh));
      setPtOut(makePt(r.outdoor.dbt, r.outdoor.rh));
      setMode("pt1");
    } else if (!useJobData) {
      setPtOut(null);
    }
  }, [useJobData, jobContext]);

  // Auto-populate CFM from job
  useEffect(() => {
    if (useJobCfm && jobContext?.cfm) setCfmInput(String(jobContext.cfm));
    else if (!useJobCfm && jobContext?.cfm) setCfmInput("");
  }, [useJobCfm, jobContext]);
  const svgRef = useRef(null);

  const satPts  = useMemo(() => genSat(), []);
  const rhCurves = useMemo(() => [0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9].map((rh) => ({ rh, str: toPoly(genRHCurve(rh)) })), []);
  const wbLines  = useMemo(() => [20,30,40,45,50,55,60,65,70,75,80,85,90].map((T) => ({ T, str: toPoly(genWBLine(T)) })), []);
  const hLines   = useMemo(() => [5,10,15,20,25,30,35,40,45,50,55].map((h) => ({ h, str: toPoly(genHLine(h)) })), []);
  const vLines   = useMemo(() => [12.5,13.0,13.5,14.0,14.5].map((v) => ({ v, str: toPoly(genVLine(v)) })), []);

  const handleClick = useCallback((e) => {
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const sx = SVG_W / rect.width, sy = SVG_H / rect.height;
    const x = (e.clientX - rect.left) * sx;
    const y = (e.clientY - rect.top) * sy;
    const T = xt(x), Wg = yw(y);
    if (T < T_MIN || T > T_MAX || Wg < 0 || Wg > WG_MAX) return;
    const WgSat = wFromRH(T, 1) * 7000;
    if (Wg > WgSat + 1) return;
    const pt = { T, W: Math.min(Wg, WgSat) / 7000, Wg: Math.min(Wg, WgSat) };
    if (mode === "pt1") setPt1(pt); else setPt2(pt);
  }, [mode]);

  function calcPt(pt) {
    if (!pt) return null;
    const { T, W, Wg } = pt;
    return { T, W, Wg, rh: rhFromW(T, W), dp: dewPt(W), wb: wetBulbFromW(T, W), h: enthalpyFn(T, W), v: specVolFn(T, W), pvInHg: (W * PATM / (0.62198 + W)) * 2.03602 };
  }
  const c1   = calcPt(pt1);
  const c2   = calcPt(pt2);
  const cOut = calcPt(ptOut);

  function placePoint() {
    setFErr("");
    const T = parseFloat(fDBT);
    if (isNaN(T) || T < T_MIN || T > T_MAX) { setFErr(`DBT must be ${T_MIN}–${T_MAX} °F`); return; }
    const sec = parseFloat(fSec);
    if (isNaN(sec)) { setFErr("Enter a second value"); return; }
    let W;
    if (fByRH) {
      if (sec < 0 || sec > 100) { setFErr("RH must be 0–100"); return; }
      W = wFromRH(T, sec / 100);
    } else {
      if (sec > T) { setFErr("WBT cannot exceed DBT"); return; }
      W = Math.max(0, wFromWB(T, sec));
    }
    const WgSat = wFromRH(T, 1) * 7000;
    const Wg = Math.min(W * 7000, WgSat);
    const pt = { T, W: Math.min(W, wFromRH(T, 1)), Wg };
    if (fPt === "pt1") { setPt1(pt); setMode("pt1"); } else { setPt2(pt); setMode("pt2"); }
  }

  function exportCSV() {
    const ts = new Date().toISOString().replace(/[:.]/g, "-");
    const rows = [];
    function addPt(label, calc) {
      if (!calc) return;
      rows.push([label,"DBT",calc.T.toFixed(2),"°F"]);
      rows.push([label,"WBT",calc.wb.toFixed(2),"°F"]);
      rows.push([label,"DPT",calc.dp.toFixed(2),"°F"]);
      rows.push([label,"RH",(calc.rh*100).toFixed(2),"%"]);
      rows.push([label,"W",calc.Wg.toFixed(2),"gr/lb"]);
      rows.push([label,"h",calc.h.toFixed(3),"BTU/lb"]);
      rows.push([label,"v",calc.v.toFixed(4),"ft³/lb"]);
      rows.push([label,"Pv",calc.pvInHg.toFixed(5),"in.Hg"]);
    }
    addPt("Point 1", c1);
    if (c1 && c2) rows.push(["","","",""]);
    addPt("Point 2", c2);
    if (c1 && c2) {
      rows.push(["","","",""]);
      rows.push(["Δ","Enthalpy",(c2.h-c1.h).toFixed(3),"BTU/lb"]);
      rows.push(["Δ","Humidity Ratio",(c2.Wg-c1.Wg).toFixed(2),"gr/lb"]);
      rows.push(["Δ","Dry Bulb",(c2.T-c1.T).toFixed(2),"°F"]);
    }
    const csv = [["Sect","Property","Value","Unit"],...rows].map((r) => r.map((c) => `"${String(c).replaceAll('"','""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `psych-chart-${ts}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
  }


  function handleScrollSlider(val) {
    setScrollX(val);
    if (chartScrollRef.current) {
      const el = chartScrollRef.current;
      const maxScroll = el.scrollWidth - el.clientWidth;
      el.scrollLeft = (val / 100) * maxScroll;
    }
  }
  function handleChartScroll(e) {
    const el = e.currentTarget;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll > 0) setScrollX(Math.round((el.scrollLeft / maxScroll) * 100));
  }
  const xTicks = [-10,0,10,20,30,40,50,60,70,80,90,100,110,120,130];
  const yTicks = [0,20,40,60,80,100,120,140,160,180,200];
  const sfp = satPts.length > 0
    ? `M ${satPts.map(([x, y]) => `${x},${y}`).join(" L ")} L ${MARGIN.left+CW},${MARGIN.top} L ${MARGIN.left},${MARGIN.top} Z`
    : "";

  const chartSVG = (
    <svg ref={svgRef} viewBox={`0 0 ${SVG_W} ${SVG_H}`} onClick={handleClick} style={{ width: SVG_W * zoom / 100, height: SVG_H * zoom / 100, cursor: "crosshair", display: "block", background: "#fff", borderRadius: 12, boxShadow: AG.shadowMd, flexShrink: 0 }}>
      <defs>
        <clipPath id="chartClip"><rect x={MARGIN.left} y={MARGIN.top} width={CW} height={CH} /></clipPath>
        <filter id="glowF" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="softF" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <linearGradient id="chartBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#f8fbff"/></linearGradient>
      </defs>
      <rect x={MARGIN.left} y={MARGIN.top} width={CW} height={CH} fill="url(#chartBg)" stroke="#94a3b8" strokeWidth={1}/>
      <g clipPath="url(#chartClip)">
        {xTicks.map((T) => <line key={`gx${T}`} x1={tx(T)} y1={MARGIN.top} x2={tx(T)} y2={MARGIN.top+CH} stroke="#DBEAFE" strokeWidth={1}/>)}
        {yTicks.map((Wg) => <line key={`gy${Wg}`} x1={MARGIN.left} y1={wy(Wg)} x2={MARGIN.left+CW} y2={wy(Wg)} stroke="#DBEAFE" strokeWidth={1}/>)}
        {sfp && <path d={sfp} fill="rgba(21,101,192,0.07)" stroke="none"/>}
        {showV && vLines.map(({v,str}) => str && <polyline key={`v${v}`} points={str} fill="none" stroke="rgba(106,27,154,0.3)" strokeWidth={0.7} strokeDasharray="2,4"/>)}
        {showH && hLines.map(({h,str}) => str && <polyline key={`h${h}`} points={str} fill="none" stroke="rgba(230,81,0,0.32)" strokeWidth={0.7} strokeDasharray="5,4"/>)}
        {showWB && wbLines.map(({T,str}) => str && <polyline key={`wb${T}`} points={str} fill="none" stroke="rgba(0,131,143,0.38)" strokeWidth={0.65}/>)}
        {rhCurves.map(({rh,str}) => str && <polyline key={`rh${rh}`} points={str} fill="none" stroke={`rgba(21,101,192,${0.18+rh*0.38})`} strokeWidth={rh===0.5?1.2:0.8}/>)}
        {rhCurves.map(({rh}) => { const lT=20+rh*60; const lWg=wFromRH(lT,rh)*7000; if(lWg<2||lWg>WG_MAX-2)return null; return <text key={`rhl${rh}`} x={tx(lT)+3} y={wy(lWg)-3} fill={`rgba(21,101,192,${0.6+rh*0.3})`} fontSize={10} fontFamily="monospace">{Math.round(rh*100)}%</text>; })}
        {showWB && wbLines.filter((_,i)=>i%2===0).map(({T}) => { const Wg=wFromRH(T,1)*7000; if(Wg>WG_MAX-2)return null; return <text key={`wbl${T}`} x={tx(T)-3} y={wy(Wg)-5} fill="rgba(0,131,143,0.75)" fontSize={9.5} textAnchor="end" fontFamily="monospace">{T}°</text>; })}
        {showH && hLines.map(({h,str}) => { if(!str)return null; const parts=str.split(" "); if(parts.length<1)return null; const[lx,ly]=parts[0].split(",").map(Number); return <text key={`hl${h}`} x={lx-4} y={ly} fill="rgba(230,81,0,0.7)" fontSize={9.5} textAnchor="end" fontFamily="monospace">{h}</text>; })}
        <polyline points={toPoly(satPts)} fill="none" stroke={AG.blue} strokeWidth={2.5} filter="url(#glowF)"/>
        {c1&&c2&&<line x1={tx(c1.T)} y1={wy(c1.Wg)} x2={tx(c2.T)} y2={wy(c2.Wg)} stroke="rgba(100,116,139,0.45)" strokeWidth={1.5} strokeDasharray="6,4"/>}
        {cOut&&<><line x1={tx(cOut.T)} y1={MARGIN.top} x2={tx(cOut.T)} y2={wy(cOut.Wg)} stroke="rgba(230,81,0,0.4)" strokeWidth={1} strokeDasharray="3,3"/><line x1={MARGIN.left} y1={wy(cOut.Wg)} x2={tx(cOut.T)} y2={wy(cOut.Wg)} stroke="rgba(230,81,0,0.4)" strokeWidth={1} strokeDasharray="3,3"/><circle cx={tx(cOut.T)} cy={wy(cOut.Wg)} r={12} fill="rgba(230,81,0,0.15)" stroke="#E65100" strokeWidth={2.5} filter="url(#softF)"/><circle cx={tx(cOut.T)} cy={wy(cOut.Wg)} r={5} fill="#E65100"/><text x={tx(cOut.T)+14} y={wy(cOut.Wg)-10} fill="#E65100" fontSize={11} fontWeight={700} fontFamily="monospace">OUT</text><text x={tx(cOut.T)+14} y={wy(cOut.Wg)+3} fill="#E65100" fontSize={9} fontFamily="monospace">{cOut.T.toFixed(1)}F/{(cOut.rh*100).toFixed(0)}%</text></> }
        {c1&&<><line x1={tx(c1.T)} y1={MARGIN.top} x2={tx(c1.T)} y2={wy(c1.Wg)} stroke="rgba(183,28,28,0.4)" strokeWidth={1} strokeDasharray="3,3"/><line x1={MARGIN.left} y1={wy(c1.Wg)} x2={tx(c1.T)} y2={wy(c1.Wg)} stroke="rgba(183,28,28,0.4)" strokeWidth={1} strokeDasharray="3,3"/><circle cx={tx(c1.T)} cy={wy(c1.Wg)} r={10} fill="rgba(183,28,28,0.1)" stroke="#B71C1C" strokeWidth={2} filter="url(#softF)"/><circle cx={tx(c1.T)} cy={wy(c1.Wg)} r={4} fill="#B71C1C"/><text x={tx(c1.T)+12} y={wy(c1.Wg)-9} fill="#B71C1C" fontSize={10} fontWeight={700} fontFamily="monospace">①</text></>}
        {c2&&<><line x1={tx(c2.T)} y1={MARGIN.top} x2={tx(c2.T)} y2={wy(c2.Wg)} stroke="rgba(21,101,192,0.4)" strokeWidth={1} strokeDasharray="3,3"/><line x1={MARGIN.left} y1={wy(c2.Wg)} x2={tx(c2.T)} y2={wy(c2.Wg)} stroke="rgba(21,101,192,0.4)" strokeWidth={1} strokeDasharray="3,3"/><circle cx={tx(c2.T)} cy={wy(c2.Wg)} r={10} fill="rgba(21,101,192,0.1)" stroke={AG.blue} strokeWidth={2} filter="url(#softF)"/><circle cx={tx(c2.T)} cy={wy(c2.Wg)} r={4} fill={AG.blue}/><text x={tx(c2.T)+12} y={wy(c2.Wg)-9} fill={AG.blue} fontSize={10} fontWeight={700} fontFamily="monospace">②</text></>}
      </g>
      <line x1={MARGIN.left} y1={MARGIN.top+CH} x2={MARGIN.left+CW} y2={MARGIN.top+CH} stroke={AG.blue} strokeWidth={1.5}/>
      {xTicks.map((T) => (<g key={`xt${T}`}><line x1={tx(T)} y1={MARGIN.top+CH} x2={tx(T)} y2={MARGIN.top+CH+4} stroke={AG.blue} strokeWidth={1}/><text x={tx(T)} y={MARGIN.top+CH+16} textAnchor="middle" fill={AG.text} fontSize={12} fontFamily="monospace">{T}</text></g>))}
      <text x={MARGIN.left+CW/2} y={SVG_H-4} textAnchor="middle" fill={AG.text} fontSize={13} fontFamily="monospace" letterSpacing="0.1em">DRY BULB TEMPERATURE — °F</text>
      <line x1={MARGIN.left} y1={MARGIN.top} x2={MARGIN.left} y2={MARGIN.top+CH} stroke={AG.blue} strokeWidth={1.5}/>
      {yTicks.map((Wg) => (<g key={`yt${Wg}`}><line x1={MARGIN.left-4} y1={wy(Wg)} x2={MARGIN.left} y2={wy(Wg)} stroke={AG.blue} strokeWidth={1}/><text x={MARGIN.left-8} y={wy(Wg)+3.5} textAnchor="end" fill={AG.text} fontSize={12} fontFamily="monospace">{Wg}</text></g>))}
      <text transform={`rotate(-90) translate(${-(MARGIN.top+CH/2)}, ${MARGIN.left-56})`} textAnchor="middle" fill={AG.text} fontSize={13} fontFamily="monospace" letterSpacing="0.1em">HUMIDITY RATIO — GRAINS / LB DRY AIR</text>
      {yTicks.map((Wg) => (<text key={`yr${Wg}`} x={MARGIN.left+CW+6} y={wy(Wg)+3.5} fill={AG.textMed} fontSize={11} fontFamily="monospace">{(Wg/7000).toFixed(3)}</text>))}
      <text transform={`rotate(90) translate(${MARGIN.top+CH/2}, ${-(MARGIN.left+CW+62)})`} textAnchor="middle" fill={AG.textMed} fontSize={11} fontFamily="monospace" letterSpacing="0.1em">LB/LB DRY AIR</text>
    </svg>
  );

  if (isMobile) {
    return (
      <div style={{ height: "100%", overflow: "auto", background: AG.bg }}>
        <div style={{ background: AG.white, padding: "8px 12px", borderBottom: `1px solid ${AG.border}`, display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center", flexShrink: 0, boxShadow: AG.shadow }}>
          {["pt1","pt2"].map((p, i) => {
            const col = i===0 ? "#B71C1C" : AG.blue;
            return (
              <button key={p} onClick={() => setMode(p)} style={{ background: mode===p ? `${col}12` : "transparent", border: `1.5px solid ${mode===p ? col : AG.border}`, borderRadius: 6, padding: "5px 11px", color: mode===p ? col : AG.textMed, fontSize: 10, cursor: "pointer", fontFamily: "inherit", fontWeight: mode===p ? 700 : 400 }}>
                ● PT {i+1}
              </button>
            );
          })}
          {pt2 && (
            <button onClick={() => { setPt2(null); setMode("pt2"); }} style={outlineBtn}>✕</button>
          )}
                    <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:"auto" }}>
            <input type="range" min={60} max={180} step={10} value={zoom} onChange={(e) => setZoom(Number(e.target.value))}
              style={{ width:70, accentColor:AG.blue, cursor:"pointer" }} />
            <span style={{ fontSize:10, color:AG.blue, fontWeight:700, minWidth:30 }}>{zoom}%</span>
          </div>
          <button onClick={exportCSV} disabled={!c1} style={{ ...primaryBtn, fontSize: 10, padding: "6px 12px", opacity: c1 ? 1 : 0.5 }}>↓ CSV</button>
        </div>
        <div style={{ overflowX: "auto", padding: "12px 12px 4px" }}>{chartSVG}</div>
        <div style={{ padding: "4px 12px 8px", fontSize: 9, color: AG.textLight, textAlign: "center" }}>← scroll chart · tap to place point</div>
        {!c1 && <div style={{ padding: "20px", textAlign: "center", color: AG.textMed, fontSize: 11 }}>Tap the chart to place a state point</div>}
        {c1 && (
          <div style={{ padding: "8px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
            {/* Condensation alerts */}
            {c1.dp >= 65 && (
              <div style={{ padding:"10px 12px", background:"#FFEBEE", border:"1px solid #FFCDD2", borderLeft:"4px solid #B71C1C", borderRadius:8, display:"flex", gap:8 }}>
                <span style={{ fontSize:14, flexShrink:0 }}>🌡️</span>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:"#B71C1C", marginBottom:2 }}>Condensation Risk — Point 1</div>
                  <div style={{ fontSize:10, color:"#C62828", lineHeight:1.5 }}>Dew point {c1.dp.toFixed(1)}°F — surfaces below this temp will sweat.</div>
                </div>
              </div>
            )}
            {c2 && c2.dp >= 65 && (
              <div style={{ padding:"10px 12px", background:"#FFEBEE", border:"1px solid #FFCDD2", borderLeft:`4px solid ${AG.blue}`, borderRadius:8, display:"flex", gap:8 }}>
                <span style={{ fontSize:14, flexShrink:0 }}>🌡️</span>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:AG.blue, marginBottom:2 }}>Condensation Risk — Point 2</div>
                  <div style={{ fontSize:10, color:AG.blue, lineHeight:1.5 }}>Dew point {c2.dp.toFixed(1)}°F — risk of secondary moisture damage.</div>
                </div>
              </div>
            )}
            {/* Moisture removed calculator */}
            <div style={{ background:AG.white, borderRadius:10, border:`1px solid ${AG.border}`, padding:"12px 14px", boxShadow:AG.shadow }}>
              <div style={{ fontSize:10, fontWeight:700, color:AG.blue, letterSpacing:"0.06em", marginBottom:8 }}>MOISTURE REMOVED CALCULATOR</div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:9, color:AG.textLight, marginBottom:4 }}>Dehu Airflow (CFM)</div>
                  <input value={cfmInput} onChange={(e) => setCfmInput(e.target.value)} placeholder="e.g. 350"
                    style={{ width:"100%", background:AG.bg, border:`1px solid ${AG.border}`, borderRadius:6, padding:"8px 10px", color:AG.text, fontSize:12, fontFamily:"inherit", outline:"none", boxSizing:"border-box" }}
                    onFocus={(e) => e.target.style.borderColor=AG.blue} onBlur={(e) => e.target.style.borderColor=AG.border} />
                </div>
                {c2 && (() => {
                  const cfm = parseFloat(cfmInput);
                  const dWg = c2.Wg - c1.Wg;
                  if (!isNaN(cfm) && cfm > 0 && dWg < 0) {
                    return (
                      <div style={{ background:AG.greenPale, border:"1px solid rgba(46,125,50,0.2)", borderRadius:8, padding:"8px 12px", textAlign:"center", minWidth:90 }}>
                        <div style={{ fontSize:9, color:AG.green, letterSpacing:"0.06em", marginBottom:2 }}>GR / HR</div>
                        <div style={{ fontSize:20, fontWeight:800, color:AG.green }}>{(4.5 * cfm * Math.abs(dWg)).toFixed(0)}</div>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>
            </div>
            <MobilePropsCard label="POINT 1 — ROOM AIR" color="#B71C1C" calc={c1} />
            {c2 && <MobilePropsCard label="POINT 2 — EXHAUST AIR" color={AG.blue} calc={c2} />}
            {c2 && <MobileDeltaCard c1={c1} c2={c2} />}
            {cOut && (
              <div style={{ background:AG.white, borderRadius:10, border:"1.5px solid #E65100", overflow:"hidden", boxShadow:AG.shadow }}>
                <div style={{ padding:"8px 12px", background:"#FFF3E0", borderBottom:"1px solid #FFE0B2", display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontSize:11, color:"#E65100", fontWeight:700 }}>🌤 OUTDOOR AIR</span>
                  <span style={{ fontSize:11, color:AG.textMed }}>{cOut.T.toFixed(1)}°F / {(cOut.rh*100).toFixed(0)}% RH</span>
                </div>
                <div style={{ padding:"10px 12px" }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:8 }}>
                    {[["GPP",`${cOut.Wg.toFixed(1)} gr/lb`],["Dew Pt",`${cOut.dp.toFixed(1)}°F`],["WBT",`${cOut.wb.toFixed(1)}°F`],["Enthalpy",`${cOut.h.toFixed(1)} BTU/lb`]].map(([l,v]) => (
                      <div key={l} style={{ background:"rgba(230,81,0,0.07)", borderRadius:6, padding:"6px 8px" }}>
                        <div style={{ fontSize:9, color:"#BF360C" }}>{l}</div>
                        <div style={{ fontSize:13, fontWeight:700, color:"#E65100" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {c1 && <div style={{ fontSize:11, color:"#BF360C", fontWeight:600, padding:"6px 8px", background:"rgba(230,81,0,0.07)", borderRadius:6 }}>
                    {cOut.Wg < c1.Wg ? `✓ Outdoor drier by ${(c1.Wg - cOut.Wg).toFixed(1)} gr/lb — consider ventilation` : `✗ Outdoor more humid by ${(cOut.Wg - c1.Wg).toFixed(1)} gr/lb — keep closed`}
                  </div>}
                </div>
              </div>
            )}
            {/* Quick formulas */}
            <div style={{ background:AG.white, borderRadius:10, border:`1px solid ${AG.border}`, padding:"12px 14px", boxShadow:AG.shadow }}>
              <div style={{ fontSize:10, fontWeight:700, color:AG.blue, letterSpacing:"0.06em", marginBottom:8 }}>QUICK FORMULAS</div>
              {[["Dehum Gr/Hr","4.5 × CFM × ΔGr/Lb"],["Total BTU","4.5 × CFM × Δh"],["Supply CFM","Gr/Hr ÷ (4.5 × ΔGr)"],["SHR","Qs ÷ Qtotal"]].map(([l,f]) => (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", borderBottom:`1px solid ${AG.borderLight}` }}>
                  <span style={{ fontSize:11, color:AG.textMed }}>{l}</span>
                  <span style={{ fontSize:10, color:AG.blue, fontWeight:600 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {/* Left sidebar */}
      <div style={{ width: 252, minWidth: 252, background: AG.white, borderRight: `1px solid ${AG.border}`, display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "2px 0 8px rgba(21,101,192,0.06)" }}>
        <div style={{ display: "flex", borderBottom: `1px solid ${AG.border}`, flexShrink: 0 }}>
          {[{id:"input",l:"Input"},{id:"layers",l:"Layers"},{id:"ref",l:"Formulas"}].map((t) => (
            <button key={t.id} onClick={() => setSideTab(t.id)} style={{ flex:1, padding:"10px 0", background:"none", border:"none", cursor:"pointer", fontSize:10, letterSpacing:"0.04em", color:sideTab===t.id?AG.blue:AG.textMed, borderBottom:`3px solid ${sideTab===t.id?AG.blue:"transparent"}`, fontFamily:"inherit", fontWeight:sideTab===t.id?700:400 }}>
              {t.l}
            </button>
          ))}
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:"12px 11px", display:"flex", flexDirection:"column", gap:10 }}>
          {sideTab === "input" && (
            <div>
              {/* ── JOB DATA SECTION ── */}
              {jobContext ? (
                <div style={{ marginBottom:14, padding:"10px 12px", background:AG.bluePale, borderRadius:9, border:`1px solid ${AG.blueRule}` }}>
                  <div style={{ fontSize:10, fontWeight:700, color:AG.blue, letterSpacing:"0.05em", marginBottom:6 }}>JOB DATA</div>
                  <div style={{ fontSize:11, fontWeight:700, color:AG.text, marginBottom:2 }}>{jobContext.jobName}</div>
                  <div style={{ fontSize:10, color:AG.textMed, marginBottom:8 }}>
                    {jobContext.visitCount} visit{jobContext.visitCount !== 1 ? "s" : ""}
                    {jobContext.lastReadingDate ? ` · Last: ${jobContext.lastReadingDate}` : " · No readings yet"}
                  </div>
              {jobContext.lastReading ? (
                <>
                  {/* Reading data preview */}
                  <div style={{ marginBottom:8, display:"flex", flexDirection:"column", gap:4 }}>
                    {[
                      { label:"① Room", dbt: jobContext.lastReading.room?.dbt, rh: jobContext.lastReading.room?.rh, color:"#B71C1C" },
                      { label:"② Exhaust", dbt: jobContext.lastReading.exhaust?.dbt, rh: jobContext.lastReading.exhaust?.rh, color:AG.blue },
                      { label:"🌤 Outdoor", dbt: jobContext.lastReading.outdoor?.dbt, rh: jobContext.lastReading.outdoor?.rh, color:"#E65100" },
                    ].map(({ label, dbt, rh, color }) => {
                      const hasData = dbt && rh && !isNaN(parseFloat(dbt)) && !isNaN(parseFloat(rh));
                      return (
                        <div key={label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"4px 7px", background:hasData?`${color}09`:AG.bg, borderRadius:6, border:`1px solid ${hasData?color+"25":AG.border}` }}>
                          <span style={{ fontSize:10, fontWeight:700, color:hasData?color:AG.textLight }}>{label}</span>
                          <span style={{ fontSize:10, color:hasData?AG.text:AG.textLight }}>
                            {hasData ? `${parseFloat(dbt).toFixed(1)}°F / ${parseFloat(rh).toFixed(0)}% RH` : "no data"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  {!jobContext.lastReading.outdoor?.dbt && (
                    <div style={{ fontSize:9, color:"#E65100", marginBottom:8, padding:"5px 7px", background:"#FFF3E0", borderRadius:5, lineHeight:1.5 }}>
                      ⚠️ No outdoor data in last reading. Fill in Outdoor DBT + RH in the Readings tab to plot the 🌤 point.
                    </div>
                  )}
                  <button
                    onClick={() => setUseJobData(v => !v)}
                    style={{ width:"100%", marginBottom:6, padding:"7px 10px", borderRadius:7, border:`1.5px solid ${useJobData ? AG.blue : AG.border}`, background:useJobData ? AG.blue : AG.white, color:useJobData ? "#fff" : AG.textMed, fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"inherit", letterSpacing:"0.04em", transition:"all 0.15s" }}>
                    {useJobData ? "✓ Using Job Readings" : "Plot Last Reading"}
                  </button>
                  <button
                    onClick={() => setUseJobCfm(v => !v)}
                    style={{ width:"100%", padding:"7px 10px", borderRadius:7, border:`1.5px solid ${useJobCfm ? AG.green : AG.border}`, background:useJobCfm ? AG.green : AG.white, color:useJobCfm ? "#fff" : AG.textMed, fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"inherit", letterSpacing:"0.04em", transition:"all 0.15s" }}>
                    {useJobCfm ? `✓ CFM: ${jobContext.cfm || "—"}` : `Use Job CFM (${jobContext.cfm || "not set"})`}
                  </button>
                </>
                  ) : (
                    <div style={{ fontSize:10, color:AG.textLight, fontStyle:"italic" }}>Log a reading in the Restoration tab to plot here</div>
                  )}
                  <div style={{ borderTop:`1px solid ${AG.blueRule}`, marginTop:10, paddingTop:10 }} />
                </div>
              ) : (
                <div style={{ marginBottom:14, padding:"12px", background:"#FFF3E0", borderRadius:9, border:`1px solid #FFE0B2` }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"#E65100", marginBottom:4 }}>No active job</div>
                  <div style={{ fontSize:10, color:AG.textMed, lineHeight:1.6 }}>Go to Restoration → open a job → come back here. The job's last reading will auto-populate the chart.</div>
                </div>
              )}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:14 }}>
                {["pt1","pt2"].map((p, i) => {
                  const col = i===0 ? "#B71C1C" : AG.blue;
                  return (
                    <button key={p} onClick={() => { setFPt(p); setMode(p); }} style={{ background:mode===p?`${col}10`:AG.bg, border:`1.5px solid ${mode===p?col:AG.border}`, borderRadius:6, padding:"8px 0", color:mode===p?col:AG.textMed, fontSize:11, cursor:"pointer", fontFamily:"inherit", fontWeight:mode===p?700:400 }}>
                      ● PT {i+1}
                    </button>
                  );
                })}
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: AG.blue, marginBottom: 8, letterSpacing: "0.04em" }}>PLACE BY TYPING</div>
              <RLabel>Dry Bulb (°F)</RLabel>
              <RInput value={fDBT} onChange={(e) => { setFDBT(e.target.value); setFErr(""); }} placeholder="e.g. 75" />
              <div style={{ marginTop: 10 }}>
                <RLabel>Second property</RLabel>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:7 }}>
                  {[{l:"RH %",v:true},{l:"WBT °F",v:false}].map((opt) => (
                    <button key={opt.l} onClick={() => { setFByRH(opt.v); setFSec(""); setFErr(""); }} style={{ background:fByRH===opt.v?AG.bluePale:AG.bg, border:`1.5px solid ${fByRH===opt.v?AG.blue:AG.border}`, borderRadius:6, padding:"5px 0", color:fByRH===opt.v?AG.blue:AG.textMed, fontSize:10, cursor:"pointer", fontFamily:"inherit" }}>
                      {opt.l}
                    </button>
                  ))}
                </div>
                <RInput value={fSec} onChange={(e) => { setFSec(e.target.value); setFErr(""); }} placeholder={fByRH ? "e.g. 50" : "e.g. 63"} />
              </div>
              {fErr && <div style={{ marginTop:7, padding:"6px 10px", background:"#FFEBEE", borderRadius:6, fontSize:10, color:"#B71C1C", border:"1px solid #FFCDD2" }}>{fErr}</div>}
              <button onClick={placePoint} style={{ ...primaryBtn, width:"100%", marginTop:10, background:fPt==="pt1"?"linear-gradient(135deg,#B71C1C,#7F0000)":`linear-gradient(135deg,${AG.blue},${AG.blueDark})` }}>
                PLACE {fPt === "pt1" ? "POINT 1" : "POINT 2"}
              </button>
              {(c1||c2) && (
                <div style={{ marginTop:12, borderTop:`1px solid ${AG.border}`, paddingTop:10, display:"flex", flexDirection:"column", gap:6 }}>
                  {c1 && (
                    <div style={{ background:AG.bg, borderRadius:7, padding:"7px 10px" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                        <span style={{ fontSize:10, color:"#B71C1C", fontWeight:700 }}>● Point 1</span>
                        <button onClick={() => setPt1(null)} style={{ background:"none", border:"none", color:AG.textLight, cursor:"pointer", fontSize:11, padding:0 }}>✕</button>
                      </div>
                      <div style={{ fontSize:10, color:AG.textMed }}>{c1.T.toFixed(1)}°F · {(c1.rh*100).toFixed(0)}% · {c1.Wg.toFixed(1)} gr/lb</div>
                    </div>
                  )}
                  {c2 && (
                    <div style={{ background:AG.bg, borderRadius:7, padding:"7px 10px" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                        <span style={{ fontSize:10, color:AG.blue, fontWeight:700 }}>● Point 2</span>
                        <button onClick={() => setPt2(null)} style={{ background:"none", border:"none", color:AG.textLight, cursor:"pointer", fontSize:11, padding:0 }}>✕</button>
                      </div>
                      <div style={{ fontSize:10, color:AG.textMed }}>{c2.T.toFixed(1)}°F · {(c2.rh*100).toFixed(0)}% · {c2.Wg.toFixed(1)} gr/lb</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          {sideTab === "layers" && (
            <div>
              <div style={{ fontSize:10, fontWeight:700, color:AG.blue, marginBottom:12, letterSpacing:"0.04em" }}>CHART LAYERS</div>
              {[
                ["⟋ Wet Bulb Lines",showWB,()=>setShowWB(v=>!v),"#00838F"],
                ["– Enthalpy Lines",showH,()=>setShowH(v=>!v),"#E65100"],
                ["·· Volume Lines",showV,()=>setShowV(v=>!v),"#6A1B9A"],
              ].map(([label,active,toggle,col]) => (
                <button key={label} onClick={toggle} style={{ display:"block", width:"100%", marginBottom:7, background:active?`${col}10`:AG.bg, border:`1.5px solid ${active?col:AG.border}`, borderRadius:7, padding:"8px 12px", color:active?col:AG.textMed, fontSize:11, cursor:"pointer", textAlign:"left", fontFamily:"inherit", fontWeight:active?700:400 }}>
                  {label}
                </button>
              ))}
              <div style={{ marginTop:10, borderTop:`1px solid ${AG.border}`, paddingTop:10 }}>
                <RLabel>Active point mode</RLabel>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                  {["pt1","pt2"].map((p,i) => {
                    const col = i===0?"#B71C1C":AG.blue;
                    return (
                      <button key={p} onClick={() => setMode(p)} style={{ background:mode===p?`${col}10`:AG.bg, border:`1.5px solid ${mode===p?col:AG.border}`, borderRadius:6, padding:"6px 0", color:mode===p?col:AG.textMed, fontSize:10, cursor:"pointer", fontFamily:"inherit", fontWeight:mode===p?700:400 }}>
                        ● PT {i+1}
                      </button>
                    );
                  })}
                </div>
                {pt2 && (
                  <button onClick={() => { setPt2(null); setMode("pt2"); }} style={{ ...outlineBtn, width:"100%", marginTop:6 }}>✕ Clear Point 2</button>
                )}
              </div>
              <button onClick={exportCSV} disabled={!c1} style={{ ...primaryBtn, width:"100%", marginTop:14, opacity:c1?1:0.5, cursor:c1?"pointer":"not-allowed" }}>
                ↓ Export CSV
              </button>
            </div>
          )}
          {sideTab === "ref" && (
            <div>
              <div style={{ fontSize:10, fontWeight:700, color:AG.blue, marginBottom:12, letterSpacing:"0.04em" }}>QUICK FORMULAS</div>
              {[["Dehum Gr/Hr","4.5 × CFM × ΔGr/Lb"],["Total BTU","4.5 × CFM × Δh"],["Supply CFM","Gr/Hr ÷ (4.5 × ΔGr)"],["SHR","Qs ÷ Qtotal"]].map(([l,f]) => (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:`1px solid ${AG.borderLight}` }}>
                  <span style={{ fontSize:11, color:AG.textMed }}>{l}</span>
                  <span style={{ fontSize:10, color:AG.blue, fontWeight:600 }}>{f}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div ref={chartScrollRef} onScroll={handleChartScroll} style={{ flex:1, overflow:"auto", padding:"16px", background:AG.bg }}>
        {chartSVG}
        <div style={{ display:"flex", gap:16, padding:"10px 14px", marginTop:12, background:AG.white, border:`1px solid ${AG.border}`, borderRadius:10, flexWrap:"wrap", alignItems:"center", boxShadow:AG.shadow }}>
          {[
            {col:AG.blue,w:2.5,dash:false,label:"Saturation (100% RH)"},
            {col:AG.blue,w:1,dash:false,label:"Relative Humidity"},
            ...(showWB?[{col:"#00838F",w:1,dash:false,label:"Wet Bulb Lines"}]:[]),
            ...(showH?[{col:"#E65100",w:1,dash:true,label:"Enthalpy Lines (BTU/lb)"}]:[]),
            ...(showV?[{col:"#6A1B9A",w:1,dash:true,label:"Specific Volume (ft³/lb)"}]:[]),
            {col:"#B71C1C",w:1,dash:false,label:"① Room Air"},
            {col:AG.blue,w:1,dash:false,label:"② Exhaust Air"},
            ...(cOut?[{col:"#E65100",w:1,dash:false,label:"🌤 Outdoor"}]:[]),
          ].map((item, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:6 }}>
              <svg width={20} height={10}><line x1={0} y1={5} x2={20} y2={5} stroke={item.col} strokeWidth={item.w} strokeDasharray={item.dash?"4,3":undefined}/></svg>
              <span style={{ fontSize:10, color:AG.textMed }}>{item.label}</span>
            </div>
          ))}
          <div style={{ display:"flex", alignItems:"center", gap:10, marginLeft:"auto", flexShrink:0 }}>
            <span style={{ fontSize:10, color:AG.textLight, whiteSpace:"nowrap" }}>Zoom</span>
            <input type="range" min={50} max={200} step={5} value={zoom} onChange={(e) => setZoom(Number(e.target.value))}
              style={{ width:110, accentColor:AG.blue, cursor:"pointer", height:20 }} />
            <span style={{ fontSize:10, color:AG.blue, fontWeight:700, minWidth:36 }}>{zoom}%</span>
            <button onClick={() => setZoom(100)} style={{ fontSize:9, padding:"3px 8px", background:AG.bg, border:`1px solid ${AG.border}`, borderRadius:5, cursor:"pointer", color:AG.textMed, fontFamily:"inherit" }}>Reset</button>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ width:340, minWidth:340, background:AG.white, borderLeft:`1px solid ${AG.border}`, display:"flex", flexDirection:"column", overflow:"hidden", boxShadow:"-2px 0 8px rgba(21,101,192,0.06)" }}>
        {!c1 ? (
          <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24, textAlign:"center", gap:14 }}>
            <div style={{ width:54, height:54, borderRadius:"50%", border:`2px dashed ${AG.blueRule}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>📍</div>
            <div style={{ fontSize:12, color:AG.textMed, lineHeight:1.7, maxWidth:220 }}>Click the chart or use the Input tab to analyze air conditions at that state point</div>
            <div style={{ fontSize:10, color:AG.textLight, lineHeight:1.7 }}>Hover any property row to see its definition and HVAC significance</div>
          </div>
        ) : (
          <div style={{ flex:1, overflow:"auto", display:"flex", flexDirection:"column" }}>
            {/* Condensation alert */}
            {c1 && c1.dp >= 65 && (
              <div style={{ margin:"10px 12px 0", padding:"9px 12px", background:"#FFEBEE", border:"1px solid #FFCDD2", borderLeft:"4px solid #B71C1C", borderRadius:8, display:"flex", gap:8, alignItems:"flex-start" }}>
                <span style={{ fontSize:14, flexShrink:0 }}>🌡️</span>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:"#B71C1C", marginBottom:2 }}>Condensation Risk — Point 1</div>
                  <div style={{ fontSize:10, color:"#C62828", lineHeight:1.5 }}>Dew point is {c1.dp.toFixed(1)}°F. Any surface below this temperature will have moisture condense on it. Check walls, windows, and pipes.</div>
                </div>
              </div>
            )}
            {c2 && c2.dp >= 65 && (
              <div style={{ margin:"8px 12px 0", padding:"9px 12px", background:"#FFEBEE", border:"1px solid #FFCDD2", borderLeft:"4px solid #1565C0", borderRadius:8, display:"flex", gap:8, alignItems:"flex-start" }}>
                <span style={{ fontSize:14, flexShrink:0 }}>🌡️</span>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:"#1565C0", marginBottom:2 }}>Condensation Risk — Point 2</div>
                  <div style={{ fontSize:10, color:"#1565C0", lineHeight:1.5 }}>Dew point is {c2.dp.toFixed(1)}°F. Surfaces below this temperature will sweat. Risk of secondary moisture damage.</div>
                </div>
              </div>
            )}
            {/* CFM + Moisture Removed */}
            <div style={{ margin:"10px 12px 4px", padding:"10px 12px", background:AG.bg, border:`1px solid ${AG.border}`, borderRadius:8 }}>
              <div style={{ fontSize:9, letterSpacing:"0.1em", color:AG.blue, fontWeight:700, marginBottom:7 }}>MOISTURE REMOVED CALCULATOR</div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:9, color:AG.textLight, marginBottom:3 }}>Dehu Airflow (CFM)</div>
                  <input value={cfmInput} onChange={(e) => setCfmInput(e.target.value)} placeholder="e.g. 350" style={{ width:"100%", background:AG.white, border:`1px solid ${AG.border}`, borderRadius:6, padding:"6px 8px", color:AG.text, fontSize:11, fontFamily:"inherit", outline:"none", boxSizing:"border-box" }} onFocus={(e)=>e.target.style.borderColor=AG.blue} onBlur={(e)=>e.target.style.borderColor=AG.border}/>
                </div>
                {c1 && c2 && (() => {
                  const cfm = parseFloat(cfmInput);
                  const dWg = c2.Wg - c1.Wg;
                  if (!isNaN(cfm) && cfm > 0 && dWg < 0) {
                    const grHr = (4.5 * cfm * Math.abs(dWg)).toFixed(0);
                    return (
                      <div style={{ background:AG.greenPale, border:"1px solid rgba(46,125,50,0.2)", borderRadius:7, padding:"6px 10px", textAlign:"center", minWidth:90 }}>
                        <div style={{ fontSize:8, color:AG.green, letterSpacing:"0.06em", marginBottom:2 }}>GR / HR</div>
                        <div style={{ fontSize:18, fontWeight:800, color:AG.green }}>{grHr}</div>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>
              {c1 && c2 && parseFloat(cfmInput) > 0 && (c2.Wg - c1.Wg) >= 0 && (
                <div style={{ fontSize:9, color:"#E65100", marginTop:5 }}>⚠️ Point 2 humidity is higher than Point 1 — no dehumidification occurring in this direction.</div>
              )}
            </div>
            <ChartPanelSection label="POINT 1 — ROOM AIR" color="#B71C1C" badge={`${c1.T.toFixed(1)}°F / ${(c1.rh*100).toFixed(0)}% RH`}/>
            <ChartPropsPanel calc={c1} onHover={setHovered}/>
            {c2 && (
              <>
                <ChartPanelSection label="POINT 2 — EXHAUST AIR" color={AG.blue} badge={`${c2.T.toFixed(1)}°F / ${(c2.rh*100).toFixed(0)}% RH`}/>
                <ChartPropsPanel calc={c2} onHover={setHovered}/>
                <ChartPanelSection label="PROCESS ①→②" color={AG.green}/>
                <ChartDeltaPanel c1={c1} c2={c2}/>
              </>
            )}
            {cOut && (
              <>
                <ChartPanelSection label="🌤 OUTDOOR AIR" color="#E65100" badge={`${cOut.T.toFixed(1)}°F / ${(cOut.rh*100).toFixed(0)}% RH`}/>
                <div style={{ padding:"8px 14px", background:"#FFF3E0", borderBottom:`1px solid #FFE0B2` }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                    {[["GPP",`${cOut.Wg.toFixed(1)} gr/lb`],["Dew Pt",`${cOut.dp.toFixed(1)}°F`],["WBT",`${cOut.wb.toFixed(1)}°F`],["Enthalpy",`${cOut.h.toFixed(1)} BTU/lb`]].map(([l,v]) => (
                      <div key={l} style={{ background:"rgba(230,81,0,0.07)", borderRadius:6, padding:"5px 8px" }}>
                        <div style={{ fontSize:8, color:"#BF360C", letterSpacing:"0.06em" }}>{l}</div>
                        <div style={{ fontSize:12, fontWeight:700, color:"#E65100" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {c1 && <div style={{ marginTop:7, fontSize:10, color:"#BF360C", fontWeight:600 }}>
                    {cOut.Wg < c1.Wg ? `✓ Outdoor is drier by ${(c1.Wg - cOut.Wg).toFixed(1)} gr/lb — consider ventilation` : `✗ Outdoor is more humid by ${(cOut.Wg - c1.Wg).toFixed(1)} gr/lb — keep windows closed`}
                  </div>}
                </div>
              </>
            )}
            <div style={{ margin:"8px 12px 12px", padding:"10px 12px", background:AG.bg, border:`1px solid ${AG.border}`, borderRadius:8 }}>
              <div style={{ fontSize:9, letterSpacing:"0.1em", color:AG.blue, fontWeight:700, marginBottom:7 }}>QUICK FORMULAS</div>
              {[["Dehum Gr/Hr","4.5 × CFM × ΔGr/Lb"],["Total BTU","4.5 × CFM × Δh"],["Supply CFM","Gr/Hr ÷ (4.5 × ΔGr)"],["SHR","Qs ÷ Qtotal"]].map(([l,f]) => (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"3px 0", borderBottom:`1px solid ${AG.borderLight}` }}>
                  <span style={{ fontSize:11, color:AG.textMed }}>{l}</span>
                  <span style={{ fontSize:9, color:AG.blue, fontWeight:600 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {hovered && PROPS[hovered] && (
          <div style={{ padding:14, background:AG.bluePale, borderTop:`2px solid ${AG.blueRule}`, flexShrink:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
              <div style={{ width:4, height:28, borderRadius:2, background:PROPS[hovered].color, flexShrink:0 }}/>
              <div>
                <div style={{ fontSize:11, fontWeight:700, color:PROPS[hovered].color, letterSpacing:"0.03em" }}>{PROPS[hovered].name}</div>
                <div style={{ fontSize:9, color:AG.textMed }}>{PROPS[hovered].abbr} · {PROPS[hovered].unit}</div>
              </div>
            </div>
            <div style={{ fontSize:10, color:AG.textMed, lineHeight:1.65, marginBottom:8 }}>{PROPS[hovered].desc}</div>
            <div style={{ fontSize:10, color:AG.text, lineHeight:1.6, borderTop:`1px solid ${AG.blueRule}`, paddingTop:7 }}>
              <span style={{ color:AG.blue, fontWeight:700 }}>WHY IT MATTERS: </span>{PROPS[hovered].why}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CHART PANEL COMPONENTS ──────────────────────────────────────────────────
function ChartPanelSection({ label, color, badge }) {
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"9px 14px", background:`${color}08`, borderBottom:`1px solid ${color}20`, borderTop:`1px solid ${AG.borderLight}`, flexShrink:0 }}>
      <span style={{ fontSize:11, letterSpacing:"0.06em", color, fontWeight:700 }}>{label}</span>
      {badge && <span style={{ fontSize:10, color:AG.textMed }}>{badge}</span>}
    </div>
  );
}

function ChartPropsPanel({ calc, onHover }) {
  const f = (n, d) => n.toFixed(d);
  const rows = [
    {key:"dbt",label:"Dry Bulb Temp",  val:f(calc.T,1),        unit:"°F"    },
    {key:"wbt",label:"Wet Bulb Temp",  val:f(calc.wb,1),       unit:"°F"    },
    {key:"dpt",label:"Dew Point",      val:f(calc.dp,1),       unit:"°F"    },
    {key:"rh", label:"Rel. Humidity",  val:f(calc.rh*100,1),   unit:"%"     },
    {key:"w",  label:"Humidity Ratio", val:f(calc.Wg,2),       unit:"gr/lb" },
    {key:"h",  label:"Enthalpy",       val:f(calc.h,2),        unit:"BTU/lb"},
    {key:"v",  label:"Specific Volume",val:f(calc.v,3),        unit:"ft³/lb"},
    {key:"vp", label:"Vapor Pressure", val:f(calc.pvInHg,4),   unit:"in. Hg"},
  ];
  return (
    <div>
      {rows.map((row) => (
        <ChartPropRow key={row.key} propKey={row.key} label={row.label} val={row.val} unit={row.unit} accentColor={PROPS[row.key]?.color} onHover={onHover} onLeave={() => onHover(null)} />
      ))}
    </div>
  );
}

function ChartPropRow({ propKey, label, val, unit, accentColor, onHover, onLeave }) {
  const [over, setOver] = useState(false);
  return (
    <div
      onMouseEnter={() => { setOver(true); onHover(propKey); }}
      onMouseLeave={() => { setOver(false); onLeave(); }}
      style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 14px", background:over?AG.bluePale:"transparent", borderBottom:`1px solid ${AG.borderLight}`, cursor:"help", transition:"background 0.12s" }}
    >
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <div style={{ width:3, height:12, borderRadius:2, background:accentColor||AG.blue, flexShrink:0 }}/>
        <div>
          <div style={{ fontSize:9, letterSpacing:"0.05em", color:AG.textLight }}>{PROPS[propKey]?.abbr}</div>
          <div style={{ fontSize:12, color:over?AG.text:AG.textMed }}>{label}</div>
        </div>
      </div>
      <div style={{ textAlign:"right" }}>
        <span style={{ fontSize:17, fontWeight:600, color:over?accentColor:AG.textMed }}>{val}</span>
        <span style={{ fontSize:10, color:AG.textLight, marginLeft:4 }}>{unit}</span>
      </div>
    </div>
  );
}

function ChartDeltaPanel({ c1, c2 }) {
  const dh = c2.h-c1.h, dWg = c2.Wg-c1.Wg, dT = c2.T-c1.T, dWb = c2.wb-c1.wb;
  const shr = Math.abs(dh)>0.001 ? Math.min(1,(0.240*Math.abs(dT))/Math.abs(dh)) : 1;
  const rows = [
    {label:"Δ Enthalpy",       val:dh,  unit:"BTU/lb", desc:dh>0?"heat addition":"heat removal"},
    {label:"Δ Humidity Ratio", val:dWg, unit:"gr/lb",  desc:dWg>0?"humidification":"dehumidification"},
    {label:"Δ Dry Bulb",       val:dT,  unit:"°F",     desc:dT>0?"sensible heating":"sensible cooling"},
    {label:"Δ Wet Bulb",       val:dWb, unit:"°F",     desc:"wet bulb change"},
    {label:"Sensible Heat Ratio",val:shr,unit:"",desc:`${(shr*100).toFixed(0)}% sensible / ${((1-shr)*100).toFixed(0)}% latent`,fixed:3,noSign:true},
  ];
  function processLabel() {
    if(Math.abs(dWg)<0.5&&dT>0.5)  return"→ Sensible Heating";
    if(Math.abs(dWg)<0.5&&dT<-0.5) return"→ Sensible Cooling";
    if(dWg>0.5&&Math.abs(dT)<0.5)  return"→ Isothermal Humidification";
    if(dWg<-0.5&&Math.abs(dT)<0.5) return"→ Isothermal Dehumidification";
    if(dWg<-0.5&&dT<-0.5)          return"→ Cooling and Dehumidification";
    if(dWg>0.5&&dT>0.5)            return"→ Heating and Humidification";
    if(dWg>0.5&&dT<-0.5)           return"→ Evaporative Cooling";
    return"→ Mixed Process";
  }
  return (
    <div style={{ margin:"6px 12px 8px", padding:12, background:AG.bg, borderRadius:10, border:`1px solid ${AG.border}` }}>
      <div style={{ fontSize:12, color:AG.green, fontWeight:700, marginBottom:8, padding:"4px 8px", background:AG.greenPale, borderRadius:5, border:`1px solid rgba(46,125,50,0.2)` }}>
        {processLabel()}
      </div>
      {rows.map((row, i) => (
        <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", padding:"5px 0", borderBottom:i<rows.length-1?`1px solid ${AG.borderLight}`:"none" }}>
          <div>
            <div style={{ fontSize:11, color:AG.text }}>{row.label}</div>
            <div style={{ fontSize:10, color:AG.textLight }}>{row.desc}</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <span style={{ fontSize:16, fontWeight:700, color:row.noSign?AG.textMed:(row.val>0.01?AG.green:row.val<-0.01?"#B71C1C":AG.textMed) }}>
              {!row.noSign&&row.val>0.001?"+":""}{row.val.toFixed(row.fixed??1)}
            </span>
            {row.unit && <span style={{ fontSize:8, color:AG.textLight, marginLeft:3 }}>{row.unit}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

function MobilePropsCard({ label, color, calc }) {
  const f = (n, d) => n.toFixed(d);
  return (
    <div style={{ background:AG.white, borderRadius:10, border:`1px solid ${AG.border}`, overflow:"hidden", boxShadow:AG.shadow }}>
      <div style={{ padding:"8px 12px", background:`${color}08`, borderBottom:`1px solid ${color}18`, display:"flex", justifyContent:"space-between" }}>
        <span style={{ fontSize:11, color, fontWeight:700 }}>{label}</span>
        <span style={{ fontSize:11, color:AG.textMed }}>{calc.T.toFixed(1)}°F / {(calc.rh*100).toFixed(0)}% RH</span>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr" }}>
        {[["WBT",f(calc.wb,1),"°F"],["Dew Pt",f(calc.dp,1),"°F"],["Humidity",f(calc.Wg,2),"gr/lb"],["Enthalpy",f(calc.h,2),"BTU/lb"],["Spec Vol",f(calc.v,3),"ft³/lb"],["Vapor P",f(calc.pvInHg,4),"inHg"]].map(([l,v,u]) => (
          <div key={l} style={{ padding:"7px 10px", borderBottom:`1px solid ${AG.borderLight}` }}>
            <div style={{ fontSize:9, color:AG.textLight }}>{l}</div>
            <span style={{ fontSize:13, fontWeight:600, color:AG.textMed }}>{v}</span>
            <span style={{ fontSize:9, color:AG.textLight, marginLeft:3 }}>{u}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileDeltaCard({ c1, c2 }) {
  const dh=c2.h-c1.h, dWg=c2.Wg-c1.Wg, dT=c2.T-c1.T;
  return (
    <div style={{ background:AG.white, borderRadius:10, border:`1px solid ${AG.border}`, overflow:"hidden", boxShadow:AG.shadow }}>
      <div style={{ padding:"8px 12px", background:AG.greenPale, borderBottom:"1px solid rgba(46,125,50,0.15)" }}>
        <span style={{ fontSize:11, color:AG.green, fontWeight:700 }}>PROCESS ①→②</span>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr" }}>
        {[["Δ Enthalpy",dh,"BTU/lb"],["Δ Humidity",dWg,"gr/lb"],["Δ Dry Bulb",dT,"°F"]].map(([l,v,u]) => (
          <div key={l} style={{ padding:"9px 8px", textAlign:"center", borderRight:`1px solid ${AG.borderLight}` }}>
            <div style={{ fontSize:9, color:AG.textMed, marginBottom:2 }}>{l}</div>
            <div style={{ fontSize:15, fontWeight:700, color:v>0.01?AG.green:v<-0.01?"#B71C1C":AG.textMed }}>
              {v>0.001?"+":""}{v.toFixed(1)}
            </div>
            <div style={{ fontSize:8, color:AG.textLight }}>{u}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SHARED HELPERS ───────────────────────────────────────────────────────────
function RCard({ title, children }) {
  return (
    <div style={{ background:AG.white, borderRadius:10, border:`1px solid ${AG.border}`, overflow:"hidden", boxShadow:AG.shadow }}>
      <div style={{ padding:"8px 16px", borderBottom:`1px solid ${AG.borderLight}`, fontSize:10, letterSpacing:"0.06em", color:AG.blue, fontWeight:700 }}>
        {title}
      </div>
      <div style={{ padding:"14px 16px" }}>{children}</div>
    </div>
  );
}
function RLabel({ children }) {
  return <div style={{ fontSize:10, letterSpacing:"0.04em", color:AG.textMed, marginBottom:5, fontWeight:500 }}>{children}</div>;
}
function RInput({ value, onChange, placeholder }) {
  return (
    <input value={value} onChange={onChange} placeholder={placeholder} style={{ width:"100%", background:AG.bg, border:`1px solid ${AG.border}`, borderRadius:7, padding:"8px 10px", color:AG.text, fontSize:12, fontFamily:"inherit", outline:"none", boxSizing:"border-box", transition:"border-color 0.15s" }}
      onFocus={(e) => e.target.style.borderColor = AG.blue}
      onBlur={(e)  => e.target.style.borderColor = AG.border}
    />
  );
}
function StatPill({ label, val, color }) {
  return (
    <div style={{ background:`${color}0c`, border:`1px solid ${color}25`, borderRadius:8, padding:"9px 12px" }}>
      <div style={{ fontSize:9, color:AG.textLight, letterSpacing:"0.06em", marginBottom:2, textTransform:"uppercase" }}>{label}</div>
      <div style={{ fontSize:18, fontWeight:800, color, lineHeight:1 }}>{val}</div>
    </div>
  );
}
function MiniStat({ label, val, color }) {
  return (
    <div style={{ background:AG.bg, borderRadius:7, padding:"7px 9px", border:`1px solid ${AG.border}` }}>
      <div style={{ fontSize:8, color:AG.textLight, marginBottom:2, letterSpacing:"0.05em" }}>{label}</div>
      <div style={{ fontSize:11, fontWeight:700, color, lineHeight:1.3 }}>{val}</div>
    </div>
  );
}

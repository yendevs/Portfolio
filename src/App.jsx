import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Particles from "./Particles.jsx";
import Fireworks, { useNewYear } from "./Fireworks.jsx";
import {
  A, CONFIG, SECTIONS, NAV, RAIL, SEMINARS, SERVICES, PROJECTS, FILTERS, STEPS,
  GANTT, CAREER, SKILLS, PLAIN_CHIPS, FAQ,
} from "./g3data.js";

const rmQuery = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const fineQuery = () => matchMedia("(pointer:fine)").matches;
const isSet = (v) => !!v && String(v).charAt(0) !== "[";
const hrefFor = (key) => (!isSet(CONFIG[key]) ? null : key === "EMAIL" ? "mailto:" + CONFIG[key] : CONFIG[key]);
const RESUME = A("JSarmiento_RESUME.pdf");
const LOGO = A("g3/logo-cyber.svg");
const ICON = A("g3/icon-cyber.svg");

function go(id) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: rmQuery() ? "auto" : "smooth", block: "start" });
}

// Scroll reveal. Content is visible by default; it is only hidden once the observer is armed.
function R({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setOn(true); return; }
    document.documentElement.classList.add("rv-on");
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px 80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`rv ${className}${on ? " in" : ""}`} {...rest}>{children}</Tag>;
}

function tiltProps(max) {
  return {
    onPointerMove(e) {
      if (e.pointerType !== "mouse" || rmQuery()) return;
      const el = e.currentTarget, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", ((x - 0.5) * max * 2).toFixed(2) + "deg");
      el.style.setProperty("--rx", ((0.5 - y) * max * 2).toFixed(2) + "deg");
      el.style.setProperty("--sx", x * 100 + "%");
      el.style.setProperty("--sy", y * 100 + "%");
    },
    onPointerLeave(e) { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); },
  };
}
const magProps = {
  onPointerMove(e) {
    if (rmQuery() || !fineQuery()) return;
    const b = e.currentTarget, r = b.getBoundingClientRect();
    b.style.setProperty("--bx", ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + "px");
    b.style.setProperty("--by", ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + "px");
  },
  onPointerLeave(e) { e.currentTarget.style.setProperty("--bx", "0px"); e.currentTarget.style.setProperty("--by", "0px"); },
};

function Count({ to, started }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!started || rmQuery()) { setN(to); return; }
    let t0 = null, raf = 0;
    const f = (t) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / 1400), e = p === 1 ? 1 : 1 - Math.pow(2, -9 * p);
      setN(Math.round(to * e));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    setN(0);
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [started, to]);
  return <b>{n}</b>;
}

function CrmSvg() {
  const mono = "Consolas,monospace";
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Mock dashboard of the Vitech Solar CRM: module sidebar, sales funnel bars and first-reply time list. Sample data only.">
      <rect width="640" height="400" fill="#07091a" /><rect width="120" height="400" fill="#0c1030" />
      <g fontFamily={mono} fontSize="11" fill="#aab4d4">
        <text x="14" y="30" fill="#ffb02e" fontWeight="700" fontSize="13">VITECH CRM</text>
        <text x="14" y="70" fill="#19f3ff">{"\u25B8"} Leads</text><text x="14" y="96">Quotes</text><text x="14" y="122">Projects</text><text x="14" y="148">Finance</text>
        <text x="14" y="174">Clients</text><text x="14" y="200">Warehouse</text><text x="14" y="226">Compliance</text><text x="14" y="252">Team</text>
      </g>
      <rect x="140" y="16" width="330" height="26" fill="#10153a" stroke="#19f3ff" strokeOpacity=".4" />
      <text x="152" y="34" fontFamily={mono} fontSize="11" fill="#aab4d4">Search...  Ctrl K</text>
      <g fontFamily={mono} fontSize="11" fill="#f4f6ff">
        <text x="140" y="76" fill="#ff2fd0" fontWeight="700">SALES FUNNEL (sample)</text>
        <rect x="140" y="88" width="400" height="22" fill="#19f3ff" /><text x="146" y="103" fill="#031317">New lead</text>
        <rect x="140" y="118" width="320" height="22" fill="#19f3ff" opacity=".78" /><rect x="140" y="148" width="240" height="22" fill="#19f3ff" opacity=".6" />
        <rect x="140" y="178" width="170" height="22" fill="#19f3ff" opacity=".45" />
        <rect x="140" y="208" width="110" height="22" fill="#ffb02e" /><text x="146" y="223" fill="#190d00">Turned over</text>
        <text x="140" y="262" fill="#ff2fd0" fontWeight="700">FIRST REPLY TIME (sample)</text>
        <text x="140" y="284">Agent A</text><rect x="210" y="274" width="80" height="12" fill="#7dff9a" />
        <text x="140" y="306">Agent B</text><rect x="210" y="296" width="120" height="12" fill="#7dff9a" />
        <text x="140" y="328">Agent C</text><rect x="210" y="318" width="250" height="12" fill="#ff4d6d" /><text x="468" y="328" fill="#ff4d6d">{"> 15 min"}</text>
      </g>
      <g>
        <circle cx="540" cy="140" r="34" fill="none" stroke="#19f3ff" strokeWidth="14" strokeDasharray="90 124" />
        <circle cx="540" cy="140" r="34" fill="none" stroke="#ff2fd0" strokeWidth="14" strokeDasharray="50 164" strokeDashoffset="-90" />
        <circle cx="540" cy="140" r="34" fill="none" stroke="#ffb02e" strokeWidth="14" strokeDasharray="40 174" strokeDashoffset="-140" />
      </g>
      <text x="140" y="380" fontFamily={mono} fontSize="10" fill="#aab4d4">Mock only. Placeholder names, no real client data.</text>
    </svg>
  );
}

function Shots({ p, onZoom }) {
  const [at, setAt] = useState(0);
  const figs = p.mock ? [{ label: "Mock dashboard", mock: true }] : p.figs;
  return (
    <div className="shots" data-name={p.name}>
      <div className="dev">
        <div className="tb"><i /><i /><i /><b>{p.bar}</b></div>
        <div className="scr">
          {figs.map((f, i) => (
            <figure key={i} className={i === at ? "on" : ""} data-label={f.label}>
              {f.mock ? <CrmSvg /> : (
                <button className="zoom" type="button" aria-label={`Enlarge ${p.title}${f.label ? " " + f.label : ""}`} onClick={() => onZoom(p, i)}>
                  <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
                </button>
              )}
            </figure>
          ))}
        </div>
      </div>
      {figs.length > 1 && (
        <div className={p.seg ? "seg" : "tabs"} role="tablist" aria-label={`${p.name} screens`}>
          {figs.map((f, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === at} onClick={() => setAt(i)}>{f.label || `Screen ${i + 1}`}</button>
          ))}
        </div>
      )}
    </div>
  );
}

function Project({ p, idx, cls, onZoom }) {
  const base = p.kind === "cs" ? `proj wide cstudy${p.crm ? " crm" : ""}` : p.kind === "mini" ? "proj mini" : "proj";
  const tl = useMemo(() => tiltProps(3.5), []);
  return (
    <R as="article" className={`${base} ${cls}`} id={p.kind === "cs" || p.id === "pawcare" ? `p-${p.id}` : undefined} data-id={p.id} data-cat={p.cat} style={{ transitionDelay: (idx % 3) * 70 + "ms" }} {...tl}>
      <Shots p={p} onZoom={onZoom} />
      <div className="pb">
        {p.kind === "cs" ? (
          <>
            <p className="tag">{p.tag}</p><h3>{p.title}</h3><p className="role">{p.role}</p>
            <dl className="cs">
              <div><dt>Problem</dt><dd>{p.problem}</dd></div>
              <div><dt>What I built</dt><dd>{p.built}</dd></div>
              <div><dt>Stack</dt><dd><span className="chips">{p.stack.map(([c, t]) => <span key={c} className={"chip" + (t ? " tokc" : "")}>{c}</span>)}</span></dd></div>
              {p.tools && <div><dt>Tools</dt><dd><span className="chips">{p.tools.map((c) => <span key={c} className="chip tokc">{c}</span>)}</span></dd></div>}
            </dl>
            {p.note && <p className="note">{p.note}</p>}
          </>
        ) : (
          <>
            <h3>{p.title}</h3><p className="role">{p.role}</p><p>{p.desc}</p>
            {p.chips && <div className="chips">{p.chips.map((c) => <span key={c} className="chip">{c}</span>)}</div>}
          </>
        )}
        {p.links && <div className="links">{p.links.map(([h, t]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{t}</a>)}</div>}
      </div>
    </R>
  );
}

const ICO = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></>,
  msg: <><path d="M12 3C7 3 3 6.6 3 11.2c0 2.5 1.2 4.7 3.1 6.2V21l3.3-1.8c.8.2 1.6.3 2.6.3 5 0 9-3.6 9-8.2S17 3 12 3z" /><path d="M7.5 13.6l3.2-3.4 2.2 2.2 3.5-2.4-3.2 3.5-2.2-2.2z" /></>,
  wa: <><path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8.2 19.3z" /><path d="M9 8.5c0 3.2 3.3 6.5 6.5 6.5l1-1.6-2.2-1-.9.9c-1-.4-2-1.4-2.4-2.4l.9-.9-1-2.2z" /></>,
};
const Ico = ({ k, w = 1.8 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICO[k]}</svg>
);
const CHANNELS = [
  ["EMAIL", "mail", "Email", CONFIG.EMAIL],
  ["MESSENGER_URL", "msg", "Messenger", CONFIG.MESSENGER_URL],
  ["WHATSAPP_URL", "wa", "WhatsApp", "+63 924 579 4150"],
];

export default function App() {
  const root = document.documentElement;
  const heroRef = useRef(null);
  const nameRef = useRef(null);
  const ny = useNewYear();
  const [cur, setCur] = useState(() => {
    let saved = null; try { saved = localStorage.getItem("g3cur"); } catch (e) { /* ignore */ }
    const lang = (navigator.language || "en-US").toLowerCase();
    const ph = lang === "en-ph" || lang.indexOf("fil") === 0 || lang.indexOf("tl") === 0;
    return saved === "php" || saved === "usd" ? saved : ph ? "php" : "usd";
  });
  const [filter, setFilter] = useState("all");
  const [skill, setSkill] = useState(null);
  const [flash, setFlash] = useState(null);
  const [active, setActive] = useState("about");
  const [fab, setFab] = useState(false);
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({ name: "", email: "", need: "", budget: "" });
  const [started, setStarted] = useState(false);
  const [boot, setBoot] = useState(() => {
    let seen = false; try { seen = sessionStorage.getItem("g3boot") === "1"; } catch (e) { /* ignore */ }
    return rmQuery() || seen ? "off" : "on";
  });
  const [bootLines, setBootLines] = useState(0);
  const [lb, setLb] = useState(null);
  const [pal, setPal] = useState({ q: "", sel: 0 });
  const lbRef = useRef(null);
  const palRef = useRef(null);
  const palIn = useRef(null);
  const toastT = useRef(0);

  const say = useCallback((m) => { setToast(m); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToast(""), 3200); }, []);
  const chooseCur = (c) => { setCur(c); try { localStorage.setItem("g3cur", c); } catch (e) { /* ignore */ } };
  useEffect(() => { root.setAttribute("data-cur", cur); }, [cur, root]);

  // boot sequence: once per session, skippable, never with reduced motion
  const BOOT = ["> init display ........ ok", "> load operator profile  ok", "> link portfolio modules ok", "> status: online"];
  const finishBoot = useCallback(() => {
    try { sessionStorage.setItem("g3boot", "1"); } catch (e) { /* ignore */ }
    setBoot((b) => (b === "on" ? "out" : b));
    setStarted(true);
    setTimeout(() => setBoot("off"), 650);
  }, []);
  useEffect(() => {
    if (boot === "off" && !started) { setStarted(true); return; }
    if (boot !== "on") return;
    const onKey = (e) => { if (e.key === "Enter" || e.key === "Escape" || e.key === " ") { e.preventDefault(); finishBoot(); } };
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => {
      let k = 0;
      const next = () => { if (k < BOOT.length) { k++; setBootLines(k); iv = setTimeout(next, 520); } else iv = setTimeout(finishBoot, 500); };
      iv = setTimeout(next, 0);
    }, 350);
    let iv = 0;
    return () => { clearTimeout(t); clearTimeout(iv); document.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boot]);

  // pointer glow + parallax, scroll progress
  const progRef = useRef(null);
  useEffect(() => {
    const rm = rmQuery(), fine = fineQuery();
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, ticking = false;
    const ease = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      root.style.setProperty("--px", cx.toFixed(3)); root.style.setProperty("--py", cy.toFixed(3));
      raf = Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(ease) : 0;
    };
    const onMove = (e) => {
      root.style.setProperty("--mx", e.clientX + "px"); root.style.setProperty("--my", e.clientY + "px");
      tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(ease);
    };
    const onScroll = () => {
      ticking = false;
      const y = scrollY, max = root.scrollHeight - innerHeight;
      if (progRef.current) progRef.current.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      if (!rm && y < 1100) root.style.setProperty("--sy", y);
    };
    const onS = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
    if (!rm && fine) addEventListener("pointermove", onMove, { passive: true });
    addEventListener("scroll", onS, { passive: true });
    onScroll();
    return () => { removeEventListener("pointermove", onMove); removeEventListener("scroll", onS); cancelAnimationFrame(raf); };
  }, [root]);

  // section tracking
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-42% 0px -52% 0px" });
    SECTIONS.forEach((s) => { const el = document.getElementById(s); if (el) so.observe(el); });
    return () => so.disconnect();
  }, []);

  // career: open the matching log entry
  useEffect(() => {
    const openHash = () => {
      const h = location.hash;
      if (h.indexOf("#r-") !== 0) return;
      const li = document.querySelector(h), dt = li && li.querySelector("details");
      if (dt) dt.open = true;
    };
    addEventListener("hashchange", openHash); openHash();
    return () => removeEventListener("hashchange", openHash);
  }, []);

  // floating Hire me: outside click and Esc
  useEffect(() => {
    if (!fab) return;
    const onDoc = (e) => { if (!e.target.closest || !e.target.closest(".fab")) setFab(false); };
    const onKey = (e) => { if (e.key === "Escape") { setFab(false); document.getElementById("fabbtn")?.focus(); } };
    document.addEventListener("click", onDoc); document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onDoc); document.removeEventListener("keydown", onKey); };
  }, [fab]);

  const focusName = () => setTimeout(() => nameRef.current && nameRef.current.focus({ preventScroll: true }), 500);
  const quote = (e) => { e && e.preventDefault(); go("#contact"); focusName(); };
  const ask = (need) => (e) => { e.preventDefault(); setForm((f) => ({ ...f, need: "I am interested in: " + need + ". " })); go("#contact"); focusName(); };
  const submit = (e) => {
    e.preventDefault();
    if (!isSet(CONFIG.EMAIL)) { say("Set EMAIL in the config so the form can open a mail."); return; }
    const body = `Name: ${form.name}\nEmail: ${form.email}\nBudget range: ${form.budget || "not given"}\n\nWhat I need:\n${form.need}`;
    location.href = "mailto:" + CONFIG.EMAIL + "?subject=" + encodeURIComponent("Project inquiry from " + form.name) + "&body=" + encodeURIComponent(body);
  };

  // filter + skill explorer
  const skillIds = skill ? skill.ids : null;
  const visible = PROJECTS.filter((p) => filter === "all" || p.cat.split(" ").indexOf(filter) > -1);
  const clearSkill = () => setSkill(null);
  const pickSkill = (label, ids, note) => {
    if (skill && skill.label === label) { clearSkill(); return; }
    setFilter("all");
    const list = (ids || "").split(" ").filter(Boolean);
    setSkill({ label, ids: list, note });
    if (list.length) setTimeout(() => { const f = document.querySelector(".proj.hit"); if (f) f.scrollIntoView({ behavior: rmQuery() ? "auto" : "smooth", block: "center" }); }, 60);
  };
  const skinfo = !skill ? "> select a skill"
    : !skill.ids.length ? "> " + (skill.note || "No project card for this skill.")
    : `> ${skill.label}: used in ${skill.ids.length} project${skill.ids.length > 1 ? "s" : ""} above and below (highlighted)`;

  // lightbox
  const zoom = (p, i) => {
    const figs = p.figs.filter((f) => f.src);
    setLb({ set: figs.map((f) => ({ src: f.src, alt: f.alt, cap: p.name + (f.label ? " / " + f.label : "") })), at: i });
  };
  useEffect(() => {
    const d = lbRef.current;
    if (!d) return;
    if (lb && !d.open) d.showModal();
    if (!lb && d.open) d.close();
  }, [lb]);
  const lbStep = (n) => setLb((l) => ({ ...l, at: (l.at + n + l.set.length) % l.set.length }));

  // command palette
  const items = useMemo(() => {
    const out = [
      ["About", "section", () => go("#about")], ["Services", "section", () => go("#services")], ["Selected work", "section", () => go("#work")],
      ["Process", "section", () => go("#process")], ["Career track", "section", () => go("#career")], ["Tech stack", "section", () => go("#skills")],
      ["FAQ", "section", () => go("#faq")], ["Contact", "section", () => go("#contact")],
      ["Get a quote", "action", () => { go("#contact"); focusName(); }],
    ];
    const link = (key, label) => () => {
      const h = hrefFor(key);
      if (!h) { say("Set " + key + " in the config (" + label + ")."); go("#contact"); return; }
      if (key === "EMAIL") location.href = h; else open(h, "_blank", "noopener");
    };
    if (isSet(CONFIG.EMAIL)) out.push(["Email Jeoffrey", "action", link("EMAIL", "email")]);
    if (isSet(CONFIG.MESSENGER_URL)) out.push(["Message on Messenger", "action", link("MESSENGER_URL", "Messenger")]);
    if (isSet(CONFIG.WHATSAPP_URL)) out.push(["Message on WhatsApp", "action", link("WHATSAPP_URL", "WhatsApp")]);
    out.push(["Show prices in PHP", "action", () => chooseCur("php")], ["Show prices in USD", "action", () => chooseCur("usd")],
      ["Download resume (PDF)", "action", () => { const a = document.createElement("a"); a.href = RESUME; a.download = ""; document.body.appendChild(a); a.click(); a.remove(); }],
      ["Open GitHub (yendevs)", "action", () => open("https://github.com/yendevs", "_blank", "noopener")]);
    PROJECTS.forEach((p) => out.push([p.title, "project", () => {
      setSkill(null); setFilter("all");
      setTimeout(() => {
        const el = document.querySelector(`.proj[data-id="${p.id}"]`);
        if (el) el.scrollIntoView({ behavior: rmQuery() ? "auto" : "smooth", block: "center" });
        setFlash(p.id); setTimeout(() => setFlash(null), 2200);
      }, 60);
    }]));
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const view = useMemo(() => {
    const q = pal.q.trim().toLowerCase();
    return items.filter((it) => !q || (it[0] + " " + it[1]).toLowerCase().indexOf(q) > -1);
  }, [items, pal.q]);
  const sel = pal.sel >= view.length ? 0 : pal.sel;
  const openPal = useCallback(() => {
    setPal({ q: "", sel: 0 });
    const d = palRef.current;
    if (d && !d.open) d.showModal();
    setTimeout(() => palIn.current && palIn.current.focus(), 0);
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const d = palRef.current;
        if (d && d.open) d.close(); else openPal();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [openPal]);
  const runPal = (i) => { const it = view[i]; if (!it) return; palRef.current.close(); setTimeout(it[2], 60); };
  useEffect(() => {
    const b = document.querySelectorAll("#pallist button")[sel];
    if (b && b.scrollIntoView) b.scrollIntoView({ block: "nearest" });
  }, [sel, pal.q]);
  const onPalKey = (e) => {
    const n = Math.max(1, view.length);
    if (e.key === "ArrowDown") { e.preventDefault(); setPal((p) => ({ ...p, sel: (sel + 1) % n })); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setPal((p) => ({ ...p, sel: (sel + n - 1) % n })); }
    else if (e.key === "Enter") { e.preventDefault(); runPal(sel); }
  };

  const secNum = SECTIONS.indexOf(active) + 1;
  const quoteProps = { onClick: quote, ...magProps };
  const idTilt = useMemo(() => tiltProps(7), []);

  return (
    <>
      <a className="skip" href="#services">Skip to services</a>
      <div className="prog" aria-hidden="true"><i id="prog" ref={progRef} /></div>
      <div className="fx fx-glow" aria-hidden="true" /><div className="fx fx-vig" aria-hidden="true" /><div className="fx fx-noise" aria-hidden="true" /><div className="fx fx-scan" aria-hidden="true" />

      {boot !== "off" && (
        <div className={"boot " + (boot === "out" ? "on out" : "on")} id="boot" role="dialog" aria-label="Loading screen" onClick={finishBoot}>
          <img src={LOGO} alt="J Sarmiento logo" width="360" height="97" />
          <pre id="bootlog" aria-hidden="true">{BOOT.slice(0, bootLines).join("\n")}</pre>
          <div className="bar" aria-hidden="true"><i style={{ transform: `scaleX(${boot === "out" ? 1 : bootLines / BOOT.length})` }} /></div>
          <button type="button" id="bootskip" autoFocus onClick={finishBoot}>Skip (Enter)</button>
        </div>
      )}

      <ul className="rail" aria-label="Section progress" id="rail">
        {RAIL.map(([id, t]) => <li key={id}><a href={"#" + id} data-s={id} className={active === id ? "on" : ""}><span>{t}</span><b /></a></li>)}
        <li className="cnt" aria-hidden="true">{String(secNum).padStart(2, "0")} / 0{SECTIONS.length}</li>
      </ul>
      <ul className="dock" aria-label="Sections" id="dock">
        {NAV.map(([id, t]) => <li key={id}><a href={"#" + id} data-s={id} className={(id === "contact" ? "hire " : "") + (active === id ? "on" : "")}>{t}</a></li>)}
      </ul>

      <header className="hud"><div className="wrap">
        <a className="brand" href="#top" aria-label="Jeoffrey Sherren Sarmiento, home"><img src={ICON} alt="" width="40" height="40" /><span>J.SARMIENTO<small>WEBSITES + SYSTEMS</small></span></a>
        <nav aria-label="Main"><ul id="nav">
          {NAV.map(([id, t]) => <li key={id}><a href={"#" + id} data-s={id} className={active === id ? "on" : ""}>{t}</a></li>)}
        </ul></nav>
        <button className="kbd nyonly fxbtn" type="button" id="fxbtn" aria-pressed={ny.pref} aria-label="Toggle New Year effects" onClick={ny.toggle}>FX {ny.pref ? "ON" : "OFF"}</button>
        <button className="kbd js-only" type="button" id="palbtn" aria-haspopup="dialog" onClick={openPal}>Command <kbd>Ctrl K</kbd></button>
        <a className="btn m book" href="#contact" {...quoteProps}>Get a quote</a>
      </div></header>

      <main id="top">
        <div className="hero-w" id="hero" ref={heroRef}>
          <div className="scene" aria-hidden="true">
            <div className="L haze" />
            <Particles heroRef={heroRef} />
            <div className="L floor"><i /></div>
          </div>
          <Fireworks key={String(ny.live)} heroRef={heroRef} active={ny.season && ny.pref} heavyRef={ny.heavyRef} />
          <div className="hero">
            <div>
              <p className="kicker">open for new clients &middot; Philippines + worldwide</p>
              <h1 className="glitch" aria-label="Jeoffrey Sherren Sarmiento"><span className="l1">Jeoffrey</span><span className="l2">Sherren</span><span className="l3">Sarmiento</span></h1>
              <p className="pitch">I build <b>websites</b> and <b>business systems</b> that bring in customers and save your team hours.</p>
              <div className="cta"><a className="btn m lg" href="#contact" {...quoteProps}>Get a quote</a></div>
              <div className="nystrip nyonly" id="nystrip" role="timer" aria-label="Countdown to New Year 2027, Philippines time">
                <span className="nylab">T-MINUS 2027</span>
                <span className="nydig" aria-hidden="true">
                  <span className="u"><b>{ny.d}</b><small>DD</small></span><span className="sep">:</span>
                  <span className="u"><b>{ny.h}</b><small>HH</small></span><span className="sep">:</span>
                  <span className="u"><b>{ny.m}</b><small>MM</small></span><span className="sep">:</span>
                  <span className="u"><b>{ny.s}</b><small>SS</small></span>
                </span>
              </div>
              <div className="nybanner nyonly" id="nybanner">
                <p className="nyglitch" data-text="HAPPY NEW YEAR 2027" aria-label="Happy New Year 2027">HAPPY NEW YEAR <b>2027</b></p>
              </div>
              <p className="sr" id="nyterm">Countdown to New Year 2027 in the Philippines: <span id="nycd">{ny.say}</span></p>
              <div className="stats" role="list" aria-label="Facts from the resume">
                <div className="stat" role="listitem"><Count to={6} started={started} /><span>Roles held</span></div>
                <div className="stat" role="listitem"><Count to={3} started={started} /><span>Years since Jun 2023</span></div>
                <div className="stat" role="listitem"><Count to={PROJECTS.length} started={started} /><span>Projects below</span></div>
                <div className="stat" role="listitem"><Count to={8} started={started} /><span>Seminars</span></div>
              </div>
            </div>
            <aside className="idwrap" aria-label="Profile card">
              <div className="idcard" id="idcard" {...idTilt}><div className="in">
                <div className="top"><span>OPERATOR ID</span><span>PH</span></div>
                <div className="ph"><img src={A("panels/about-photo-cutout.png")} alt="Portrait of Jeoffrey Sherren Sarmiento in a cream barong" width="423" height="592" /></div>
                <div className="meta"><h2>SARMIENTO, J.S.</h2><p className="sub">Full-Stack Web Developer</p><p className="st">AVAILABLE FOR PROJECTS</p><div className="bars" aria-hidden="true" /></div>
              </div></div>
            </aside>
          </div>
          <div className="hero-fade" aria-hidden="true" />
        </div>

        <section id="about"><div className="wrap">
          <R className="sh"><small>01</small><h2>Who I <em>am</em></h2></R>
          <R className="about">
            <div className="panel">
              <h3>Profile</h3>
              <p className="lead">Full-stack web developer building responsive websites, PHP/MySQL systems and admin interfaces for healthcare, wellness and e-commerce clients. I own a project end to end: front-end, back-end logic, database design, and CMS or platform setup on WordPress, Webflow and Shopify.</p>
              <p className="lead" style={{ marginTop: 12 }}>Recently finished a BSIT degree with a VR education capstone. I work with an AI-assisted workflow (Claude, Copilot) to move faster without cutting corners.</p>
              <div className="facts">
                <div className="fact"><b>Name</b><span>Jeoffrey Sherren Sarmiento</span></div>
                <div className="fact"><b>Location</b><span>Philippines, working remotely</span></div>
                <div className="fact"><b>Building since</b><span>2023 (first client role, Jun 2023)</span></div>
                <div className="fact"><b>Roles held</b><span>6 on the resume: freelance, volunteer, IT technician, in-house IT</span></div>
              </div>
              <div className="cta"><a className="btn m" href="#contact" {...quoteProps}>Get a quote</a><a className="btn o" href={RESUME} download {...magProps}>Download resume (PDF)</a></div>
            </div>
            <div className="panel">
              <h3>Education</h3>
              <div className="edu"><strong>BS Information Technology</strong><span className="mono" style={{ color: "var(--a)", fontSize: 14 }}>Technological Institute of the Philippines, Quezon City &middot; Graduated 2026</span>
                <p style={{ color: "var(--mu)", marginTop: 10, fontSize: 15 }}>Capstone: Pottery Immersive Atelier, a VR pottery training system in Unity and C#, defended in partnership with Tahanan Pottery &amp; Studio.</p></div>
              <h3 style={{ marginTop: 26 }}>Seminars and trainings</h3>
              <ul className="sem">{SEMINARS.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </R>
        </div></section>

        <section id="services"><div className="wrap">
          <R className="sh"><small>02</small><h2>What I <em>build</em> for you</h2></R>
          <R className="curbar">
            <p>Starting prices, PHP or USD</p>
            <div className="seg" role="group" aria-label="Currency">
              <button type="button" id="cur-php" aria-pressed={cur === "php"} onClick={() => chooseCur("php")}>PHP</button>
              <button type="button" id="cur-usd" aria-pressed={cur === "usd"} onClick={() => chooseCur("usd")}>USD</button>
            </div>
          </R>
          <R className="svcs">
            {SERVICES.map((s) => (
              <article key={s.id} className={"panel svc" + (s.hot ? " hot" : "")} id={s.id}>
                <p className="tag">{s.tag}</p>
                <h3>{s.title}</h3>
                <p className="for"><b>Who it is for</b>{s.who}</p>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <div className="price"><small>Starting at</small><strong>
                  <span className="p-php">{CONFIG.PRICES["PHP_" + s.key]}</span><span className="p-usd">{CONFIG.PRICES["USD_" + s.key]}</span>
                  {s.monthly && <> <em>/ month</em></>}</strong></div>
                <a className={"btn" + (s.hot ? " m" : "")} href="#contact" onClick={ask(s.need)} {...magProps}>Ask about this</a>
              </article>
            ))}
          </R>
          <R as="p" className="svnote">Starting prices only. You get a fixed quote after a free consultation chat, once I know the scope.</R>
        </div></section>

        <section id="work"><div className="wrap">
          <R className="sh"><small>03</small><h2>Case <em>studies</em></h2></R>
          <R as="p" className="lead" style={{ marginBottom: 26 }}>Four real builds, each with the problem, what I built and the stack. More client work follows below.</R>
          <div className="filters js-only flex" role="group" aria-label="Filter projects">
            {FILTERS.map(([f, t]) => <button key={f} className="fbtn" type="button" data-f={f} aria-pressed={filter === f} onClick={() => { setFilter(f); clearSkill(); }}>{t}</button>)}
          </div>
          <p className="count js-only" id="count" role="status" aria-live="polite">{`> showing ${visible.length} of ${PROJECTS.length} projects`}</p>
          <div className="work" id="grid">
            {PROJECTS.map((p, i) => {
              const hide = !visible.includes(p);
              const hit = flash === p.id || (skillIds && skillIds.includes(p.id));
              const dim = skillIds && skillIds.length > 0 && !skillIds.includes(p.id);
              return (
                <Fragment4 key={p.id} head={p.id === "pawcare"}>
                  <Project p={p} idx={i} onZoom={zoom} cls={(hide ? "hide " : "") + (hit ? "hit " : "") + (dim ? "dim" : "")} />
                </Fragment4>
              );
            })}
          </div>
        </div></section>

        <section id="process"><div className="wrap">
          <R className="sh"><small>04</small><h2>How we <em>work</em></h2></R>
          <R as="ol" className="steps">{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</R>
        </div></section>

        <section id="career"><div className="wrap">
          <R className="sh"><small>05</small><h2>Career <em>track</em></h2></R>
          <R className="gantt panel" role="group" aria-label="Career track, June 2023 to present, by month. Select a row to open its details.">
            <div className="axis" aria-hidden="true"><span style={{ left: 0 }}>JUN 2023</span><span style={{ left: "16.28%" }}>2024</span><span style={{ left: "44.19%" }}>2025</span><span style={{ left: "72.09%" }}>2026</span></div>
            {GANTT.map(([id, nm, sm, l, w, live]) => (
              <a key={id} className="gr" href={"#" + id}><span className="nm">{nm}<small>{sm}</small></span><span className="trk"><i className={live ? "live" : ""} style={{ left: l, width: w }} /></span></a>
            ))}
          </R>
          <R as="ol" className="tl">
            {CAREER.map((c) => (
              <li key={c.id} id={c.id}><details open={c.open}>
                <summary><span className="role">{c.role}</span><span className="when">{c.live && <span className="dot" aria-hidden="true" />}{c.when}</span><span className="org">{c.org}</span></summary>
                <div className="body">
                  {c.loc && <p className="loc">{c.loc}</p>}
                  <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  {c.links && <div className="links">{c.links.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</div>}
                </div>
              </details></li>
            ))}
          </R>
        </div></section>

        <section id="skills"><div className="wrap">
          <R className="sh"><small>06</small><h2>Tech <em>stack</em></h2></R>
          <R as="p" className="lead" style={{ marginBottom: 26 }}>Skills from the resume, plus tools used on the projects above. Pick a skill and the projects that used it light up.</R>
          <R className="skills">
            {SKILLS.map(([title, chips], gi) => (
              <div className="panel" key={title}><h3>{title}</h3><div className="chips">
                {chips.map(([label, ids, note]) => (
                  <button key={label} className="chip" type="button" aria-pressed={!!skill && skill.label === label} onClick={() => pickSkill(label, ids, note)}>{label}</button>
                ))}
                {gi === 3 && PLAIN_CHIPS.map((c) => <span key={c} className="chip">{c}</span>)}
              </div></div>
            ))}
          </R>
          <p className="skinfo js-only" id="skinfo" role="status" aria-live="polite">{skinfo}</p>
        </div></section>

        <section id="faq"><div className="wrap">
          <R className="sh"><small>07</small><h2>Common <em>questions</em></h2></R>
          <R className="faq">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}><summary>{q}</summary>
                <div className="ans">{a === "PAY"
                  ? <>A common setup is <b>50% down to start and 50% on launch</b>. <span className="edit">editable</span> This is a suggestion, and we agree the exact terms in your proposal. For monthly support, billing is monthly.</>
                  : a}</div></details>
            ))}
          </R>
        </div></section>

        <section id="contact"><div className="wrap">
          <R className="ct chamf">
            <div>
              <p className="kicker">open channel</p>
              <h2>Let's build <em>something</em></h2>
              <p className="lead">Tell me what you need. I reply with a clear next step, usually a free consultation chat and a quote. Pick whichever channel suits you.</p>
              <div className="chan" id="chan">
                {CHANNELS.map(([key, ic, name, shown]) => {
                  const h = hrefFor(key);
                  if (!h) return null;
                  return (
                    <a key={key} href={h} {...(key !== "EMAIL" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      <Ico k={ic} /><span><b>{name}</b><span className="tok">{shown}</span></span>
                    </a>
                  );
                })}
              </div>
            </div>
            <form className="cform" id="cform" onSubmit={submit}>
              <h3>Get a quote</h3>
              <label>Your name<input ref={nameRef} name="name" type="text" autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label>Your email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              <label>What you need<textarea name="need" required placeholder="A website for my clinic, a CRM for my sales team, monthly support..." value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })} /></label>
              <label>Budget range<input name="budget" type="text" placeholder="Optional, in PHP or USD" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} /></label>
              <button className="btn m lg" type="submit">Send by email</button>
              <p className="fine">This opens your email app with the message ready to send. Nothing is stored on this site.</p>
            </form>
          </R>
        </div></section>
      </main>
      <footer>Jeoffrey Sherren Sarmiento &middot; Philippines &middot; Press Ctrl K for the command palette</footer>

      <div className={"fab" + (fab ? " open" : "")} id="fab">
        <div className="fabmenu" id="fabmenu" role="group" aria-label="Contact options">
          {CHANNELS.map(([key, ic, name]) => {
            const h = hrefFor(key);
            if (!h) return null;
            return <a key={key} href={h} onClick={() => setFab(false)} {...(key !== "EMAIL" ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Ico k={ic} />{name}</a>;
          })}
        </div>
        <a className="fabbtn" id="fabbtn" href="#contact" aria-expanded={fab} aria-controls="fabmenu" onClick={(e) => { e.preventDefault(); setFab((o) => !o); }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>Hire me
        </a>
      </div>

      <dialog className="lb" id="lb" ref={lbRef} aria-label="Screenshot viewer" onClose={() => setLb(null)}
        onClick={(e) => { if (e.target === lbRef.current) setLb(null); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") lbStep(-1); if (e.key === "ArrowRight") lbStep(1); }}>
        {lb && <>
          <header><span id="lbcap">{lb.set[lb.at].cap}</span><button type="button" id="lbx" aria-label="Close viewer" onClick={() => setLb(null)}>Close (Esc)</button></header>
          <img id="lbimg" src={lb.set[lb.at].src} alt={lb.set[lb.at].alt} />
          <nav><button type="button" onClick={() => lbStep(-1)}>&larr; Prev</button><span className="mono" style={{ alignSelf: "center", fontSize: 13 }}>{lb.at + 1} / {lb.set.length}</span><button type="button" onClick={() => lbStep(1)}>Next &rarr;</button></nav>
        </>}
      </dialog>
      <dialog className="pal" id="pal" ref={palRef} aria-label="Command palette" onClick={(e) => { if (e.target === palRef.current) palRef.current.close(); }}>
        <input id="palin" ref={palIn} type="text" placeholder="Jump to a section, project or action..." aria-label="Search commands" autoComplete="off" role="combobox" aria-expanded="true" aria-controls="pallist"
          value={pal.q} onChange={(e) => setPal({ q: e.target.value, sel: 0 })} onKeyDown={onPalKey} />
        <ul id="pallist" role="listbox" aria-label="Results">
          {view.length ? view.map((it, i) => (
            <li key={it[0] + i}><button type="button" role="option" aria-selected={i === sel} tabIndex={-1} onClick={() => runPal(i)} onMouseMove={() => sel !== i && setPal((p) => ({ ...p, sel: i }))}><b>{it[0]}</b><span>{it[1]}</span></button></li>
          )) : <li><button type="button" tabIndex={-1} aria-selected="false">No match</button></li>}
        </ul>
        <p className="hint">Up / Down to move, Enter to run, Esc to close</p>
      </dialog>
      <div className={"toast" + (toast ? " on" : "")} id="toast" role="status" aria-live="polite">{toast}</div>
    </>
  );
}

// Renders the "More client and project work" heading before the first non-case-study card.
function Fragment4({ head, children }) {
  return <>{head && <p className="morehead">More client and project work</p>}{children}</>;
}

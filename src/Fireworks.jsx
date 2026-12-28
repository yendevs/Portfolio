import { useEffect, useRef, useState } from "react";

// New Year 2027 layer. Philippines midnight = 2026-12-31 16:00 UTC.
// Seasonal: 20 Dec 2026 to 7 Jan 2027 (Philippines time). #ny-test previews the midnight state.
const T0 = Date.UTC(2026, 11, 31, 16, 0, 0);
const S0 = Date.UTC(2026, 11, 19, 16, 0, 0);
const S1 = Date.UTC(2027, 0, 7, 16, 0, 0);
const COL = ["0,240,255", "255,43,214", "255,200,97"];
const p2 = (n) => (n < 10 ? "0" : "") + n;
const prefersReduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useNewYear() {
  const [pref, setPref] = useState(() => {
    try { return localStorage.getItem("g2fx") !== "0"; } catch (e) { return true; }
  });
  const [st, setSt] = useState({ season: false, live: false, d: "00", h: "00", m: "00", s: "00", say: "--", heavy: 0 });
  const heavyRef = useRef(0);

  useEffect(() => {
    const rm = prefersReduced();
    let test = /ny-test/.test(location.hash), off = test ? T0 + 500 - Date.now() : 0, liveWas = false;
    function setTest() { test = /ny-test/.test(location.hash); off = test ? T0 + 500 - Date.now() : 0; }
    function tick() {
      const t = Date.now() + off, season = test || (t >= S0 && t < S1), live = season && t >= T0;
      if (live && !liveWas) heavyRef.current = Date.now() + 10000;
      liveWas = live;
      const sec = Math.max(0, Math.floor((T0 - t) / 1000)), dd = Math.floor(sec / 86400), hh = Math.floor((sec % 86400) / 3600), mm = Math.floor((sec % 3600) / 60), ss = sec % 60;
      setSt({
        season, live, d: p2(dd), h: p2(hh), m: p2(mm), s: rm ? "--" : p2(ss),
        say: live ? "HAPPY NEW YEAR 2027" : `${p2(dd)} days ${p2(hh)} hours ${p2(mm)} minutes`,
      });
    }
    const onHash = () => { const was = test; setTest(); if (was !== test) { liveWas = false; tick(); } };
    addEventListener("hashchange", onHash);
    tick();
    const iv = setInterval(tick, rm ? 60000 : 1000);
    return () => { clearInterval(iv); removeEventListener("hashchange", onHash); };
  }, []);

  useEffect(() => {
    const r = document.documentElement.classList;
    r.toggle("ny", st.season);
    r.toggle("ny-live", st.live);
    r.toggle("fx-off", !pref);
  }, [st.season, st.live, pref]);

  const toggle = () => setPref((p) => {
    const n = !p;
    try { localStorage.setItem("g2fx", n ? "1" : "0"); } catch (e) { /* ignore */ }
    return n;
  });
  return { ...st, pref, toggle, heavyRef };
}

// Neon fireworks canvas, sits behind the hero content.
export default function Fireworks({ heroRef, active, heavyRef }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, hero = heroRef.current;
    if (!cv || !hero || !cv.getContext || !active || prefersReduced()) return;
    const ctx = cv.getContext("2d");
    let parts = [], W = 0, H = 0, last = 0, MAX = 480, small = false, raf = 0, timer = 0, vis = true, rt = 0;
    const canRun = () => vis && !document.hidden;

    function size() {
      const r = hero.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      small = W < 700; MAX = small ? 160 : 480;
    }
    function burst(x, y, big) {
      let n = small ? 26 : 56;
      if (big) n = Math.round(n * 1.4);
      n = Math.min(n, MAX - parts.length);
      if (n < 8) return;
      const c = COL[(Math.random() * 3) | 0], c2 = Math.random() < 0.4 ? COL[(Math.random() * 3) | 0] : c;
      const sp = (small ? 2.6 : 3.6) * (0.8 + Math.random() * 0.5);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.2832 + Math.random() * 0.2, v = sp * (0.35 + Math.random() * 0.65);
        parts.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, m: 70 + Math.random() * 40, c: i % 2 ? c : c2 });
      }
    }
    function frame(t) {
      raf = 0;
      if (!canRun()) return;
      const dt = Math.min(6, (t - last) / 16.67 || 1); last = t;
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      const fr = Math.pow(0.97, dt);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.px = p.x; p.py = p.y; p.vx *= fr; p.vy = p.vy * fr + 0.06 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l += dt;
        if (p.l >= p.m) { parts.splice(i, 1); continue; }
        const a = 1 - p.l / p.m;
        ctx.lineWidth = 4.5; ctx.strokeStyle = `rgba(${p.c},${(a * 0.22).toFixed(2)})`; ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
        ctx.lineWidth = 1.8; ctx.strokeStyle = `rgba(${p.c},${a.toFixed(2)})`; ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      if (parts.length) raf = requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
    }
    function kick() { if (!raf && canRun() && parts.length) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function auto() {
      timer = 0;
      if (!canRun()) return;
      const heavy = Date.now() < heavyRef.current, k = heavy ? 2 : 1;
      for (let i = 0; i < k; i++) burst(W * (0.08 + Math.random() * 0.84), H * (0.08 + Math.random() * 0.55), heavy);
      kick();
      timer = setTimeout(auto, heavy ? 220 + Math.random() * 260 : 1800 + Math.random() * 1200);
    }
    function arm() { if (!timer && canRun()) timer = setTimeout(auto, Date.now() < heavyRef.current ? 80 : 600); }
    function sync() {
      if (canRun()) { arm(); kick(); }
      else { clearTimeout(timer); timer = 0; cancelAnimationFrame(raf); raf = 0; parts.length = 0; ctx.clearRect(0, 0, W, H); }
    }
    const onDown = (e) => {
      if (e.button > 0 || !canRun() || (e.target.closest && e.target.closest("a,button,input,.idcard,h1,.pitch,.stats,.nystrip,.nybanner,.kicker"))) return;
      const r = hero.getBoundingClientRect();
      burst(e.clientX - r.left, e.clientY - r.top, false); kick();
    };
    const onResize = () => { clearTimeout(rt); rt = setTimeout(size, 120); };
    hero.addEventListener("pointerdown", onDown);
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", sync);
    let io;
    if ("IntersectionObserver" in window) { io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; sync(); }); io.observe(hero); }
    size(); sync();
    return () => {
      clearTimeout(timer); clearTimeout(rt); cancelAnimationFrame(raf); io && io.disconnect();
      hero.removeEventListener("pointerdown", onDown);
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", sync);
      ctx.clearRect(0, 0, cv.width, cv.height);
    };
  }, [active, heroRef, heavyRef]);
  return <canvas className="fw" id="fw" ref={ref} aria-hidden="true" />;
}

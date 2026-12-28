import { useEffect, useRef } from "react";

// Neon particle network in the hero. Port of the G2/G3 preview canvas.
export default function Particles({ heroRef }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, hw = heroRef.current;
    if (!cv || !hw || !cv.getContext) return;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = cv.getContext("2d");
    const LINK = 120, CUR = 160, CY = "0,240,255", MG = "255,43,214";
    let W = 0, H = 0, pts = [], mx = -9999, my = -9999, run = false, vis = true, id = 0, rt = 0;

    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${p.m ? MG : CY},${((1 - d / LINK) * 0.5).toFixed(3)})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const dx = p.x - mx, dy = p.y - my, d = Math.sqrt(dx * dx + dy * dy);
        if (d < CUR) {
          ctx.strokeStyle = `rgba(${CY},${((1 - d / CUR) * 0.8).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my); ctx.stroke();
          if (!rm) { p.x -= dx * 0.0025; p.y -= dy * 0.0025; }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = `rgba(${p.m ? MG : CY},.95)`;
        ctx.shadowColor = `rgb(${p.m ? MG : CY})`;
        ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      ctx.shadowBlur = 0;
    }
    function build() {
      const r = hw.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      let n = Math.round((W * H) / 12000);
      if (W < 600) n = Math.min(n, 40);
      while (pts.length > n) pts.pop();
      while (pts.length < n) {
        const a = Math.random() * 6.283, s = 0.12 + Math.random() * 0.28;
        pts.push({ x: Math.random() * W, y: Math.random() * H, vx: Math.cos(a) * s, vy: Math.sin(a) * s, m: Math.random() < 0.5, r: 1.2 + Math.random() * 1.4 });
      }
      pts.forEach((p) => { if (p.x > W) p.x = Math.random() * W; if (p.y > H) p.y = Math.random() * H; });
      draw();
    }
    function step() {
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
    }
    function loop() { if (!run) return; step(); draw(); id = requestAnimationFrame(loop); }
    function go() { if (rm || run || !vis || document.hidden) return; run = true; id = requestAnimationFrame(loop); }
    function stop() { run = false; cancelAnimationFrame(id); }

    build();
    const onResize = () => { clearTimeout(rt); rt = setTimeout(build, 120); };
    addEventListener("resize", onResize);
    if (rm) return () => { removeEventListener("resize", onResize); clearTimeout(rt); };

    const onMove = (e) => { const r = hw.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const onLeave = () => { mx = my = -9999; };
    const onVis = () => { if (document.hidden) stop(); else go(); };
    hw.addEventListener("pointermove", onMove, { passive: true });
    hw.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis) go(); else stop(); });
      io.observe(hw);
    } else go();
    return () => {
      stop(); clearTimeout(rt); io && io.disconnect();
      removeEventListener("resize", onResize);
      hw.removeEventListener("pointermove", onMove);
      hw.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [heroRef]);
  return <canvas className="net" id="net" ref={ref} />;
}

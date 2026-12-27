const sideItems = ["Leads", "Quotes", "Projects", "Finance", "Clients", "Warehouse", "Compliance", "Team"];
const funnel = [["New lead", 48, 120], ["Quoted", 39, 98], ["Chose a quote", 28, 72], ["Pushed through", 21, 56], ["Installed", 14, 38], ["Turned over", 11, 30]];
const agents = [["Agent A", "4m", 24], ["Agent B", "9m", 54], ["Agent C", "18m", 108, true], ["Agent D", "7m", 42]];
const sources = [["Messenger", 62, 200], ["Meta Lead Ads", 47, 150], ["Website", 34, 110], ["Affiliate", 25, 80], ["Walk-in", 15, 50]];

export function CrmMock() {
  return (
    <svg className="mock" viewBox="0 0 640 360" role="img" aria-label="Mock dashboard of the Vitech Solar CRM with placeholder data">
      <defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stopColor="#38e8ff" /><stop offset="1" stopColor="#8b5cff" /></linearGradient></defs>
      <rect className="w" x="1" y="1" width="638" height="358" rx="14" />
      <rect className="sb" x="2" y="2" width="108" height="356" rx="13" />
      <text className="h" x="14" y="26">Vitech CRM</text>
      <rect className="act" x="8" y="44" width="96" height="22" rx="11" />
      {sideItems.map((s, i) => (
        <text key={s} className={i === 0 ? "t" : "m"} x="20" y={i === 0 ? 59 : 85 + (i - 1) * 26}>{s}</text>
      ))}
      <text className="m" x="20" y="338">Role home: Finance</text>
      <text className="h" x="126" y="24">Leads overview</text>
      <rect className="p" x="470" y="8" width="158" height="22" rx="11" />
      <text className="m" x="484" y="23">Ctrl K  Search anything</text>

      <rect className="p" x="124" y="44" width="250" height="150" rx="12" />
      <text className="h" x="138" y="64">Sales funnel</text>
      {funnel.map(([n, v, w], i) => (
        <g key={n}>
          <text className="m" x="138" y={87 + i * 17}>{n}</text>
          <rect className={i < 4 ? "a" : "b"} x="222" y={78 + i * 17} width={w * 0.9} height="11" rx="5.5" />
          <text className="t" x={222 + w * 0.9 + 6} y={87 + i * 17}>{v}</text>
        </g>
      ))}

      <rect className="p" x="388" y="44" width="240" height="150" rx="12" />
      <text className="h" x="402" y="64">First reply time</text>
      {agents.map(([n, t, w, red], i) => (
        <g key={n}>
          <text className="m" x="402" y={92 + i * 24}>{n}</text>
          <rect className={red ? "r" : "a"} x="456" y={83 + i * 24} width={w} height="12" rx="6" />
          <text className={red ? "rt" : "t"} x={456 + w + 6} y={93 + i * 24}>{t}</text>
        </g>
      ))}
      <text className="rt" x="402" y="184">Red = over 15 min</text>

      <rect className="p" x="124" y="206" width="504" height="140" rx="12" />
      <text className="h" x="138" y="228">Lead sources</text>
      {sources.map(([n, v, w], i) => (
        <g key={n}>
          <text className="m" x="138" y={250 + i * 22}>{n}</text>
          <rect className={i < 2 ? "a" : "b"} x="230" y={241 + i * 22} width={w} height="12" rx="6" />
          <text className="t" x={236 + w} y={251 + i * 22}>{v}</text>
        </g>
      ))}
    </svg>
  );
}

export function ErpMock() {
  const boxes = [["HR", 24, 24], ["Payroll", 208, 24], ["Inventory", 24, 118], ["Point of sale", 208, 118]];
  return (
    <svg className="art" viewBox="0 0 400 220" role="img" aria-label="Sketch of ERP modules: HR, Payroll, Inventory and Point of sale">
      <rect width="400" height="220" fill="#0b0924" />
      {boxes.map(([n, x, y]) => (
        <g key={n}>
          <rect x={x} y={y} width="168" height="80" rx="14" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.35)" />
          <text x={x + 20} y={y + 46} fill="#f4f3ff" fontFamily="Segoe UI,sans-serif" fontSize="16" fontWeight="700">{n}</text>
        </g>
      ))}
    </svg>
  );
}

import { motion, useReducedMotion } from "motion/react";
import { A, EMAIL, featured, clients, stack, log, engage } from "./data.js";
import { CrmMock, ErpMock } from "./Mocks.jsx";

// Content is visible on first render. Motion only offsets position, never opacity.
function Rise({ children, className, as = "div", delay = 0 }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag
      className={className}
      initial={{ y: 28 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </Tag>
  );
}

function Visual({ p }) {
  if (p.visual === "crm") return <div className="vis"><CrmMock /></div>;
  if (p.visual === "erp") return <div className="vis"><ErpMock /></div>;
  return (
    <div className="vis">
      <img src={A(p.img)} alt={p.alt} loading="lazy" />
    </div>
  );
}

function Project({ p, i }) {
  const flip = i % 2 === 1;
  return (
    <Rise as="article" className={"glass" + (flip ? " flip" : "")}>
      <div className="txt">
        <span className="n">{String(i + 1).padStart(2, "0")}</span>
        <h3>{p.title}</h3>
        <p className="role">{p.role}</p>
        <p>{p.desc}</p>
        <ul className="chips">{p.chips.map((c) => <li key={c}>{c}</li>)}</ul>
        {(p.link || p.source) && (
          <p className="links">
            {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">{p.linkLabel} &#8599;</a>}
            {p.source && <a href={p.source} target="_blank" rel="noopener noreferrer">source &#8599;</a>}
          </p>
        )}
      </div>
      <div>
        <Visual p={p} />
        {p.note && <p className="sample">{p.note}</p>}
        {p.extra && (
          <div className="thumbs">
            {p.extra.map((e) => <img key={e} src={A(e)} alt={`${p.title} screenshot`} loading="lazy" />)}
          </div>
        )}
      </div>
    </Rise>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <div className="aur" aria-hidden="true"><i /><i /><i /></div>

      <nav aria-label="Primary"><div className="pill">
        <a className="logo" href="#top">Jeoffrey S.</a>
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#stack">Stack</a></li>
          <li><a href="#log">Log</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a className="cta" href="#contact">Hire me</a>
      </div></nav>

      <main>
        <header className="hero" id="top"><div className="wrap">
          <span className="tag">Freelance developer</span>
          <h1><span className="chrome">Jeoffrey Sherren</span><span className="sol">Sarmiento</span></h1>
          <p className="lead">I turn real-world problems into practical digital solutions.</p>
          <div className="btns">
            <a className="btn hi" href="#work">View work</a>
            <a className="btn" href={A("JSarmiento_RESUME.pdf")} target="_blank" rel="noopener noreferrer">Resume</a>
            <a className="btn" href="#contact">Hire me</a>
          </div>
          <div className="orbs"><span>CRM and ERP systems</span><span>Websites and e-commerce</span><span>Design to deploy, one developer</span></div>
        </div></header>

        <section id="about"><div className="wrap">
          <p className="eyebrow">About</p>
          <h2>Problems without a ready-made answer</h2>
          <div className="about">
            <p className="lead2">I like solving problems that don't have a ready-made answer. Most of the things I build start with something that takes too long, a process that feels unnecessarily complicated, scattered information, or an idea that needs the right system behind it.</p>
            <p>I'm a software engineer who enjoys understanding how people actually work, breaking problems down, and turning them into practical digital solutions, whether that means a website, custom application, internal tool, automated workflow, or a complete business system.</p>
            <p>I approach every project based on what it actually needs, choosing the right tools and building around the people who will use it. Give me a problem, and I'll work toward a solution that actually works.</p>
          </div>
        </div></section>

        <section id="work"><div className="wrap">
          <p className="eyebrow">Selected work</p>
          <h2>Built for real businesses</h2>
          <p className="sub">Six projects, each designed and built end to end.</p>
          <div className="list">{featured.map((p, i) => <Project key={p.id} p={p} i={i} />)}</div>

          <h3 className="h3">More client work</h3>
          <div className="cgrid">
            {clients.map((c) => (
              <Rise as="article" className="cc" key={c.t}>
                <img src={A(c.img)} alt={c.t} loading="lazy" />
                <div>
                  <h4>{c.t}</h4>
                  <p className="role">{c.k}</p>
                  <p>{c.d}</p>
                  {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer">Visit site &#8599;</a>}
                </div>
              </Rise>
            ))}
          </div>
        </div></section>

        <section id="stack"><div className="wrap">
          <p className="eyebrow">Stack</p>
          <h2>Tools chosen around the project</h2>
          <div className="sgrid">
            {stack.map(([t, d, tags], i) => (
              <Rise as="article" className="sc" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
                <ul className="chips">{tags.map((x) => <li key={x}>{x}</li>)}</ul>
              </Rise>
            ))}
          </div>
        </div></section>

        <section id="log"><div className="wrap">
          <p className="eyebrow">Log</p>
          <h2>Roles and milestones</h2>
          <ol className="log">
            {log.map(([d, t, p]) => (
              <Rise as="li" key={t}>
                <span className="n">{d}</span>
                <h3>{t}</h3>
                <p>{p}</p>
              </Rise>
            ))}
          </ol>
        </div></section>

        <section id="engage"><div className="wrap">
          <p className="eyebrow">Engagements</p>
          <h2>Three ways to bring me in</h2>
          <div className="sgrid three">
            {engage.map(([t, d], i) => (
              <Rise as="article" className="sc" key={t}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Rise>
            ))}
          </div>
        </div></section>

        <section className="contact" id="contact"><div className="wrap">
          <div className="box">
            <p className="eyebrow" style={{ color: "#fff" }}>Contact</p>
            <h2>Have a problem to solve?</h2>
            <p className="sub">Tell me what is slowing your business down. I will tell you what I would build.</p>
            <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="btns">
              <a className="btn hi" href={`mailto:${EMAIL}`}>Hire me</a>
              <a className="btn" href={A("JSarmiento_RESUME.pdf")} target="_blank" rel="noopener noreferrer">Resume</a>
              <a className="btn" href="https://github.com/yendevs" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
            <p className="alt">
              <a href="tel:+639245794150">+63 924 579 4150</a>
              <a href="https://www.linkedin.com/in/jeoffrey-sherren-sarmiento-540438352" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://v2.onlinejobs.ph/jobseekers/info/4519190" target="_blank" rel="noopener noreferrer">onlinejobs.ph</a>
            </p>
          </div>
        </div></section>
      </main>
      <footer>&copy; Jeoffrey Sherren Sarmiento &middot; Built and maintained solo</footer>
    </>
  );
}

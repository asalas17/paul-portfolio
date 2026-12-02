import Image from "next/image";
import CustomCursor from "./components/CustomCursor";
import SelectedWork from "./components/SelectedWork";

const linkedin = "https://www.linkedin.com/in/pjcohen/";
const email = "mailto:paulcohen10000@gmail.com";

function Arrow({ diagonal = false, className = "" }: { diagonal?: boolean; className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {diagonal ? (
        <path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

const experience = [
  {
    company: "CitizenShipper",
    role: "AI Systems & Automation Specialist",
    dates: "Feb 2025 — Present",
    current: true,
    description: "Promoted from Customer Success to design, build, and maintain production n8n, Zapier, Make, and REST API/webhook automations across Operations, Support, Finance, and Marketing — saving 20–40+ hours/month across departments. Ships Zendesk AI triage/draft workflows, approval-gated Slack operational automations (cancellations, driver verification, Brex sync), and internal analytics/HR tools with human-in-the-loop review, validation, deduplication, and alerting.",
  },
  {
    company: "CitizenShipper",
    role: "Customer Success",
    dates: "Oct 2023 — Apr 2025",
    description: "Analyzed customer trends and workflow bottlenecks across the support pipeline; partnered with Product, Engineering, and Operations on escalations, ticket-flow optimization, SOPs, and transitioning repetitive manual support tasks into automated workflows.",
  },
  {
    company: "Psilolabs · Part-time, Remote",
    role: "Customer Success Manager",
    dates: "Sep 2022 — Sep 2023",
    description: "Triaged 100+ daily inbox inquiries via email and phone at 95%+ CSAT and reduced repeat contacts by 20%. Owned escalations with Product & Engineering, protecting 98% of at-risk renewals and driving process improvements that lifted customer retention by 15%.",
  },
  {
    company: "Concentrix",
    role: "Team Lead",
    dates: "Jun 2021 — Feb 2022",
    description: "Promoted from Bilingual CSR; coached representatives through live feedback and micro-trainings, owned complex customer escalations, and partnered with supervisors and QA to improve AHT, QA scores, and first-contact resolution.",
  },
  {
    company: "Concentrix",
    role: "Bilingual Customer Service Representative",
    dates: "Feb 2020 — Jun 2021",
    description: "Supported Apple customers in English and Spanish, accurately documented interactions, and collaborated across teams to resolve complex account and technical cases.",
  },
];

export default function Home() {
  return (
    <>
      <CustomCursor />
      <div className="ambient-glow" aria-hidden="true"><span /><span /><span /></div>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="page-width header-inner">
          <a className="wordmark" href="#top" aria-label="Paul Cohen, back to top"><span className="monogram">pc<span>.</span></span><span className="wordmark-name">Paul Cohen</span></a>
          <nav className="desktop-nav" aria-label="Main navigation"><a href="#work">Selected work</a><a href="#experience">Experience</a><a href="#about">About</a><a href="/resume.pdf" target="_blank" rel="noreferrer">Résumé</a></nav>
          <a className="header-contact" href="#contact">Let&apos;s connect <Arrow diagonal /></a>
        </div>
      </header>

      <main id="main">
        <section className="hero page-width" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="small-line" /> AI SYSTEMS & WORKFLOW AUTOMATION · REMOTE U.S.</p>
            <h1 id="hero-title">Designing end-to-end automations <span>that turn complexity into clarity.</span></h1>
            <p className="hero-intro">I build production AI workflows, API integrations, and internal tools that connect teams and systems — with human-in-the-loop controls and reliability built in.</p>
            <p className="hero-description">Across Operations, Customer Success, Finance, and Marketing, I turn messy manual processes into maintainable systems. Open to full-time remote U.S. roles · Miami, FL · Bilingual (EN/ES).</p>
            <div className="hero-actions"><a className="button button-primary" href="/resume.pdf" target="_blank" rel="noreferrer">View résumé <Arrow diagonal /></a><a className="text-link" href="#work">Explore my work <Arrow /></a><a className="text-link" href={email}>Email me <Arrow diagonal /></a></div>
            <div className="hero-tools"><span>CORE STACK</span><p>n8n <i /> Zapier <i /> Make <i /> OpenAI &amp; Claude <i /> REST APIs &amp; Webhooks</p></div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-accent" aria-hidden="true"><svg viewBox="0 0 460 500" fill="none"><path d="M-40 325c180-250 300 240 550-35M-45 280c180-250 300 240 550-35M-50 235c180-250 300 240 550-35" stroke="currentColor" strokeWidth="1" /></svg></div>
            <div className="portrait-frame"><Image src="/paul-linkedin.jpg" alt="Paul Cohen" fill sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 430px" priority className="portrait-image" /></div>
            <div className="portrait-note"><span className="note-icon" aria-hidden="true">↗</span><span>Workflow design<br /><strong>Integration & validation</strong></span></div>
            <div className="portrait-caption"><span>PAUL COHEN</span><span>AI Systems & Automation Specialist</span></div>
          </div>
        </section>

        <div className="page-width impact-strip" aria-label="My approach">
          <div><strong>20–40+ hrs/mo</strong><p>Saved across departments<br /><span>through production workflow automation</span></p></div>
          <div><strong>Human-in-the-loop</strong><p>Approval &amp; write-safety controls<br /><span>validation, deduplication &amp; recovery</span></p></div>
          <div><strong>8+ years in Ops</strong><p>Customer Success &amp; Team Lead roots<br /><span>bilingual EN/ES · people-first delivery</span></p></div>
        </div>

        <SelectedWork />

        <section className="toolbox-section" aria-labelledby="toolbox-title"><div className="page-width toolbox-inner"><div><p className="eyebrow" id="toolbox-title">THE TOOLBOX</p><p>The right tool for the workflow.</p></div><ul><li>n8n</li><li>Zapier</li><li>Make.com</li><li>OpenAI &amp; Claude</li><li>REST APIs &amp; Webhooks</li><li>Slack &amp; Zendesk APIs</li><li>Stripe &amp; Brex</li><li>Airtable &amp; Notion</li><li>AI-Assisted Python / Node.js</li><li>SQLite &amp; PostgreSQL</li></ul></div></section>

        <section id="experience" className="section page-width experience-section" aria-labelledby="experience-title"><div className="experience-intro"><p className="eyebrow">02 / EXPERIENCE</p><h2 id="experience-title">People, processes,<br />and what&apos;s next.</h2><p>My path from Customer Success and Team Leadership to AI and workflow automation keeps the operators using every system at the center of the design.</p><a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">View my résumé <Arrow diagonal /></a></div><div className="experience-list">{experience.map((item) => <article className="experience-item" key={`${item.company}-${item.role}`}><div className="experience-meta"><span>{item.company}</span><span>{item.dates}</span></div><h3>{item.role}{item.current && <span className="current-badge">CURRENT</span>}</h3><p>{item.description}</p></article>)}<div className="earlier-experience"><span className="eyebrow">EARLIER</span><p>Customer Success Manager · Plantcado (Remote) <span>Feb 2018 — Feb 2020 · Product guidance, recommendations, issue resolution &amp; follow-up</span></p></div></div></section>

        <section id="about" className="about-section" aria-labelledby="about-title"><div className="page-width about-inner"><div><p className="eyebrow">03 / THE PERSON BEHIND THE PROCESS</p><h2 id="about-title">I like untangling<br /><span>the complicated.</span></h2></div><div className="about-copy"><p>I enjoy finding the gap between how work happens and how it could work better. Sometimes that means connecting the right APIs and AI models. Sometimes it means simplifying the operational process first.</p><p>My work spans Operations, Customer Success, Finance, and Marketing — using n8n, Zapier, Make, OpenAI, Claude, REST APIs, and AI-assisted scripting (Python, JavaScript/Node.js) to build dependable workflows with clear human review, validation, and recovery controls.</p><p>Based in Miami, FL and open to full-time remote U.S. roles in AI Automation, Workflow Engineering, AI Operations, and AI Implementation (Bilingual English &amp; Spanish).</p><div className="education-note"><span className="eyebrow">EDUCATION</span><p>Bachelor of Business Administration<br /><span>Universidad de Costa Rica (UCR) · Graduated December 2022</span></p></div></div></div></section>

        <section id="contact" className="section page-width contact-section" aria-labelledby="contact-title"><p className="eyebrow">04 / OPEN TO FULL-TIME REMOTE U.S. ROLES</p><div className="contact-heading"><h2 id="contact-title">Let&apos;s build systems<br /><span>that scale.</span></h2><a className="contact-arrow" href={email} aria-label="Email Paul Cohen"><Arrow diagonal /></a></div><div className="contact-bottom"><p>Hiring for an AI Automation, AI Operations, or Workflow Implementation role?<br className="desktop-break" /> Reach out directly or grab my latest résumé.</p><div><a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">View résumé <Arrow diagonal /></a><a className="text-link" href={email}>Email me <Arrow diagonal /></a><a className="text-link" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow diagonal /></a></div></div></section>
      </main>

      <footer className="site-footer"><div className="page-width footer-inner"><a className="footer-name" href="#top">Paul Cohen<span>.</span></a><p>AI Systems &amp; Workflow Automation · Remote U.S.</p><a href="#top">Back to top ↑</a></div></footer>
    </>
  );
}

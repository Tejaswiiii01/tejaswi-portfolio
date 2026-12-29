import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, FileText, Menu, MessageCircle, Sparkles, X, Linkedin, Command } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import profilePortrait from "@/assets/tejaswi-professional-portrait.png.asset.json";
import { projects, type PortfolioProject } from "@/portfolio-projects";
import artwork from "@/assets/studio-cover.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Tejaswi — Product & UI/UX Designer" },
    { name: "description", content: "Thoughtful digital experiences, from the first question to the final detail. Explore Tejaswi’s product and UI/UX design portfolio." },
    { property: "og:title", content: "Tejaswi — Product & UI/UX Designer" },
    { property: "og:description", content: "Thoughtful digital experiences, from the first question to the final detail." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Portfolio,
});

type Experiment = PortfolioProject & { number: string };
const experiments: Experiment[] = [
  {
    number: "01 — Interface explorations",
    title: "Beyond the wireframe",
    tags: ["UI Design", "Visual Exploration"],
    year: "",
    role: "UI Design · Visual Exploration",
    description: "Exploring layouts, interactions, and visual directions that make digital experiences intuitive and engaging.",
    visual: "interface",
    detail: "A collection of interface explorations that starts where the wireframe ends: testing hierarchy, rhythm, interaction, and visual direction until the experience feels clear and natural.",
    challenge: "How can a familiar interface become more intuitive, expressive, and engaging without losing its clarity?",
    approach: "Explore multiple visual directions, prototype the interactions, and refine the details that help people understand what to do next.",
  },
  {
    number: "02 — Design systems",
    title: "Small details. Consistent experiences.",
    tags: ["Product Design", "Component Exploration"],
    year: "",
    role: "Product Design · Component Exploration",
    description: "Building reusable components, thoughtful patterns, and scalable design systems that bring products together.",
    visual: "systems",
    detail: "A component exploration focused on the small decisions that make a product feel coherent: reusable patterns, clear states, and a system that can grow without losing its character.",
    challenge: "How can a design system stay consistent and scalable while still leaving room for thoughtful, human details?",
    approach: "Start with reusable components, define purposeful states and patterns, and test how the system holds together across different product moments.",
  },
];

const stagger = (index: number) => ({ "--reveal-delay": `${index * 90}ms` }) as CSSProperties;

type Panel = "commands" | null;
function Portfolio() {
  const [panel, setPanel] = useState<Panel>(null);
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const shortcut = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key === "k") { event.preventDefault(); setPanel("commands"); } };
    document.addEventListener("keydown", shortcut);
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | null = null;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealItems.forEach(item => observer?.observe(item));
    } else {
      revealItems.forEach(item => item.classList.add("is-visible"));
    }
    return () => { document.removeEventListener("keydown", shortcut); observer?.disconnect(); };
  }, []);
  const jump = (id: string) => { setPanel(null); setMobileOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#home">Tejaswi<span className="wordmark-dot">.</span></a>
          <nav className={mobileOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            <a href="#work" onClick={() => setMobileOpen(false)}>Work</a>
            <a href="#experiments" onClick={() => setMobileOpen(false)}>Experiments</a>
            <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
            <span className="nav-divider" />
            <Link to="/resume" onClick={() => setMobileOpen(false)}>Resume <ArrowUpRight size={12} /></Link>
          </nav>
          <div className="header-actions">
            {ready && <button className="keyboard-button" aria-label="Open quick navigation" onClick={() => setPanel("commands")}><Command size={11} /> K</button>}
            <a className="pill pill-soft header-talk" href="https://mail.google.com/mail/?view=cm&fs=1&to=tejaswiom01%40gmail.com" target="_blank" rel="noopener noreferrer">Let’s talk <MessageCircle size={14} /></a>
            <button className="mobile-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
      </header>
      <main id="home" className={ready ? "motion-ready" : ""}>
        <section className="editorial-intro" aria-labelledby="intro-title">
          <div className="editorial-intro-inner content-section">
            <div className="editorial-copy" data-reveal="left">
              <p className="eyebrow"><span className="status-dot" /> TEJASWI K · PRODUCT & UI/UX DESIGNER</p>
              <h1 id="intro-title">A thoughtful mind.<br />A <em>human</em> touch.</h1>
              <p className="intro-description">I make complex things feel simple. Designing digital experiences with curiosity, clarity, and a little extra care.</p>
              <div className="intro-buttons"><a href="#work" className="pill pill-primary">Explore my work <ArrowRight size={16} /></a><Link to="/resume" className="pill pill-soft">Resume <FileText size={14} /></Link><a className="pill pill-icon pill-soft" aria-label="Tejaswi on LinkedIn" href="https://www.linkedin.com/in/tejaswi-k-075a13307/" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a></div>
              <div className="intro-signoff"><span className="signature">Tejaswi</span><span>Based in Hyderabad<br />Designing with intention.</span></div>
            </div>
            <div className="editorial-portrait" data-reveal="right">
              <span className="portrait-note">a little curiosity<br />goes a long way <ArrowUpRight size={22} /></span>
              <div className="portrait-frame"><img className="portrait-photo" src={profilePortrait.url} alt="Tejaswi’s profile portrait" width={1024} height={1024} fetchPriority="high" /></div>
              <span className="portrait-flower" aria-hidden="true">✳</span>
              <div className="portrait-label"><span>THE PERSON BEHIND THE PIXELS</span><span>01 / HELLO</span></div>
            </div>
          </div>
        </section>
        <section className="approach-section content-section" aria-labelledby="approach-title">
          <div className="approach-heading" data-reveal="up"><p className="section-kicker">MY WAY OF THINKING</p><h2 id="approach-title">Good design is more<br />than a pretty screen.</h2><p>It’s the quiet details that make an experience feel right.</p></div>
          <div className="approach-grid">
            <article className="approach-card" data-reveal="up" style={stagger(0)}><span className="approach-number">01 / UNDERSTAND</span><span className="approach-symbol" aria-hidden="true">◎</span><h3>People first.</h3><p>Listen closely. Ask better questions. Find the real problem before reaching for a solution.</p></article>
            <article className="approach-card" data-reveal="up" style={stagger(1)}><span className="approach-number">02 / SIMPLIFY</span><span className="approach-symbol" aria-hidden="true">↗</span><h3>Clarity always.</h3><p>Turn complexity into a clear path. Make every choice, screen, and interaction earn its place.</p></article>
            <article className="approach-card" data-reveal="up" style={stagger(2)}><span className="approach-number">03 / REFINE</span><span className="approach-symbol" aria-hidden="true">✳</span><h3>Care in the details.</h3><p>Prototype, learn, and keep refining. The smallest improvements often make the biggest difference.</p></article>
          </div>
        </section>
        <section id="work" className="content-section work-section"><div className="section-heading" data-reveal="up"><div><p className="section-kicker">COMPLEX WORKFLOWS. THOUGHTFUL EXPERIENCES.</p><h2>Selected work, made with purpose.</h2></div><span className="section-count">01 — 04</span></div><div className="project-grid">{projects.map((project, index) => <button key={project.title} className="project-card" data-reveal="up" style={stagger(index)} onClick={() => setSelected(project)} aria-label={`View ${project.title} project`}><div className={`project-visual visual-${project.visual}`}><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><ProjectCover project={project} /><span className="project-open"><ArrowUpRight size={21} /></span></div><div className="project-copy"><p className="project-meta">{project.year && <>{project.year}<span>·</span></>}{project.role}</p><div className="project-title-row"><h3>{project.title}</h3><ArrowUpRight size={19} /></div><p>{project.description}</p></div></button>)}</div><p className="sample-note">Product and UI/UX design across healthcare, legal, and pharmaceutical platforms.</p></section>
        <section id="experiments" className="content-section experiments-section" aria-labelledby="experiments-title">
          <div className="section-heading experiments-heading" data-reveal="up">
            <div>
              <p className="section-kicker">A LITTLE ROOM TO EXPLORE</p>
              <h2 id="experiments-title">Designing beyond the obvious.</h2>
              <p className="experiments-intro">Exploring ideas, challenging patterns, and turning complex problems into meaningful digital experiences.</p>
            </div>
            <Sparkles size={23} className="section-sparkle" aria-hidden="true" />
          </div>
          <div className="experiment-grid">
            {experiments.map((experiment, index) => <button key={experiment.title} className="experiment" onClick={() => setSelected(experiment)} data-reveal="up" style={stagger(index)} aria-label={`Explore ${experiment.title}`}>
              <div className="experiment-art"><ProjectVisual visual={experiment.visual} /></div>
              <div className="experiment-topline"><span className="experiment-number">{experiment.number}</span><span className="project-meta">{experiment.role}</span></div>
              <h3>{experiment.title} <ArrowUpRight size={17} /></h3>
              <p>{experiment.description}</p>
            </button>)}
          </div>
        </section>
        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="content-section about-inner">
            <div className="about-intro">
              <div className="about-heading" data-reveal="left">
                <p className="section-kicker">ABOUT · THE PERSON BEHIND THE PIXELS</p>
                <h2 id="about-title">Designing with curiosity.<br />Thinking in systems.<br /><em>Building with purpose.</em></h2>
              </div>
              <div className="about-story" data-reveal="right">
                <p className="about-lead">I'm a Product Designer with 5 years of experience turning complex problems into thoughtful, intuitive digital experiences.</p>
                <p>My work sits at the intersection of user experience, product thinking and visual design. I've spent much of my journey designing healthcare products, where the challenge goes beyond making interfaces look good. It's about understanding intricate workflows, connecting information and making everyday tasks simpler for the people who rely on them.</p>
                <p>I enjoy getting into the details of a problem before jumping into the solution. Whether it's shaping an EHR experience, simplifying a data-heavy dashboard or building a scalable design system, I believe good design starts with asking the right questions.</p>
                <p>Over the years, I've worked across different stages of product design, from early research and information architecture to wireframing, prototyping and high-fidelity interfaces. I enjoy collaborating with developers, product teams and stakeholders to take ideas from conversations to something tangible.</p>
                <p>I'm particularly interested in how products evolve, how small design decisions influence larger systems, and how emerging technology, including AI, can make experiences more meaningful.</p>
              </div>
            </div>
            <div className="about-beyond" data-reveal="up">
              <div className="about-beyond-heading">
                <span className="about-beyond-symbol" aria-hidden="true">✳</span>
                <p className="section-kicker">LIFE BEYOND THE PIXELS</p>
                <h3>Beyond the screens</h3>
              </div>
              <div className="about-beyond-copy">
                <p>When I'm not designing, you'll probably find me with a book, a sketchbook or a paintbrush in hand.</p>
                <p>I love reading, painting, drawing and sketching. I enjoy exploring creativity in different forms, experimenting with ideas and finding inspiration in the little details around me.</p>
                <p>And then there's my love for cats. I'm completely fascinated by them and their little personalities. They have a special place in my heart.</p>
                <p>I believe these little things outside of work keep my curiosity alive and influence the way I observe, think and create.</p>
              </div>
            </div>
            <blockquote className="about-belief" data-reveal="up">
              <span aria-hidden="true">“</span>
              <p>I believe the best design doesn't ask for attention. It earns appreciation through the experience.</p>
            </blockquote>
          </div>
        </section>
        <section className="inspiration-section" aria-labelledby="inspiration-title">
          <div className="content-section inspiration-inner">
            <div className="inspiration-note" data-reveal="left">
              <span className="inspiration-symbol" aria-hidden="true">✳</span>
              <div>
                <p className="section-kicker">A PHILOSOPHY THAT STAYS WITH ME</p>
                <p className="inspiration-personal">I’m deeply inspired by Steve Jobs and his belief that great design goes far beyond the surface.</p>
              </div>
            </div>
            <blockquote className="inspiration-quote" data-reveal="right">
              <span aria-hidden="true">“</span>
              <p id="inspiration-title">Design is not just what it looks like and feels like.<br />Design is how it works.</p>
              <cite>— STEVE JOBS</cite>
            </blockquote>
          </div>
        </section>
        <section id="contact" className="conversation-section" aria-labelledby="conversation-title">
          <div className="content-section conversation-inner" data-reveal="up">
            <div className="conversation-copy"><p className="section-kicker">YOUR NEXT IDEA, OUR NEXT CONVERSATION</p><h2 id="conversation-title">Something good<br />starts with <em>hello.</em></h2><p>A new idea, a tricky problem, or just a friendly hello.<br />I’d love to hear what you’re thinking.</p></div>
            <div className="conversation-action"><a className="conversation-link" href="https://mail.google.com/mail/?view=cm&fs=1&to=tejaswiom01%40gmail.com" target="_blank" rel="noopener noreferrer"><span>Let’s talk</span><ArrowUpRight size={38} /></a><p>tejaswiom01@gmail.com</p><span className="conversation-footnote">GOOD THINGS ARE MADE TOGETHER.</span></div>
          </div>
        </section>
      </main>
      <footer className="footer content-section"><a className="wordmark" href="#home">Tejaswi<span className="wordmark-dot">.</span></a><p>Designed with intention. © {new Date().getFullYear()}</p><a href="#home">Back to top <ArrowUpRight size={14} /></a></footer>
      <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="portfolio-dialog project-dialog">{selected && <><p className="section-kicker">{selected.fullName ? "SELECTED WORK · PRODUCT & UI/UX DESIGN" : "ILLUSTRATIVE DESIGN CONCEPT"}</p><DialogTitle className="dialog-title">{selected.title}</DialogTitle><DialogDescription>{selected.fullName || selected.description}</DialogDescription><div className={`dialog-art project-visual visual-${selected.visual}`}><ProjectCover project={selected} /></div><p className="detail-copy">{selected.detail}</p><div className="detail-grid"><div><h4>{selected.fullName ? "My role" : "The question"}</h4><p>{selected.challenge}</p></div><div><h4>The approach</h4><p>{selected.approach}</p></div></div>{selected.features && <section className="project-detail-section"><h3>Key features & design contributions</h3><div className="project-feature-list">{selected.features.map(feature => <article key={feature.name}><h4>{feature.name}</h4><p>{feature.body}</p></article>)}</div></section>}{selected.contributions && <section className="project-detail-section"><h3>My design responsibilities</h3><ul>{selected.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}</ul></section>}{selected.tools && <section className="project-detail-section"><h3>Tools & technologies</h3><p>{selected.tools}</p></section>}<p className="sample-note">{selected.fullName ? "Editorial cover illustration — not a product screenshot." : "A personal exploration — ideas in progress, crafted with curiosity."}</p></>}</DialogContent></Dialog>
      <Dialog open={panel === "commands"} onOpenChange={open => { if (!open) setPanel(null); }}><DialogContent className="portfolio-dialog"><p className="section-kicker">TEJASWI · PRODUCT & UI/UX DESIGN</p><DialogTitle className="dialog-title">Where would you like to go?</DialogTitle><DialogDescription>A shortcut to the good stuff.</DialogDescription><div className="quick-links"><button onClick={() => jump("work")}>Selected work <ArrowRight size={17} /></button><button onClick={() => jump("experiments")}>Experiments <ArrowRight size={17} /></button><button onClick={() => jump("about")}>About Tejaswi <ArrowRight size={17} /></button><a href="https://mail.google.com/mail/?view=cm&fs=1&to=tejaswiom01%40gmail.com" target="_blank" rel="noopener noreferrer">Let’s talk <ArrowRight size={17} /></a></div></DialogContent></Dialog>
    </>
  );
}
function ProjectVisual({ visual }: { visual: string }) {
  if (visual === "interface") return <div className="type-art">Aa<span>↗</span></div>;
  if (visual === "systems") return <div className="system-art"><div /><div /><div /><div /><div /><div /></div>;
  if (visual === "studio") return <img className="studio-art" src={artwork.url} alt="An abstract ribbon formed from luminous particles" loading="lazy" />;
  if (visual === "nest") return <div className="nest-art"><div className="nest-logo">nest<span>®</span></div><p>Your money. A little more together.</p><div className="nest-shapes"><i /><i /><i /></div></div>;
  if (visual === "orbit") return <div className="dashboard"><div className="dashboard-sidebar"><span className="orbit-logo">◒ orbit</span><span>⌂ Overview</span><span>▧ Projects</span><span>◷ Activity</span><span>⊞ Your team</span></div><div className="dashboard-main"><div className="dashboard-top">Your workspace <span>◉</span></div><h4>Make room for good work.</h4><p>Here’s what’s happening with your team.</p><div className="dashboard-stats"><div>In progress<b>12</b><span>↗ Moving forward</span></div><div>Completed<b>28</b><span>↗ Looking good</span></div></div><div className="dashboard-project">Project overview <span>•••</span></div><div className="chart-bars">{[35,60,45,80,65,94,75,100,85].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div></div></div>;
  return <div className="goodday-art"><div className="goodday-heading">A little better,<br />every day<span>✳</span></div><div className="phone"><div className="phone-top">9:41 <span>•••</span></div><span className="phone-greeting">GOOD DAY ☀</span><h4>How are you<br />feeling today?</h4><div className="sun-face">⌣</div><p>A moment, just for you.</p><div className="phone-pill">Let’s check in ↗</div><div className="phone-tabs">⌂　♡　◷</div></div></div>;
}

function ProjectCover({ project }: { project: PortfolioProject }) {
  if (!project.fullName) return <ProjectVisual visual={project.visual} />;
  return <div className={`work-cover cover-${project.visual}`}><ProjectIllustration visual={project.visual} /><span className="work-cover-caption">{project.fullName}</span><strong>{project.title}</strong><div className="work-cover-stages">{project.stages?.map((stage, index) => <span key={stage}><i>0{index + 1}</i>{stage}</span>)}</div></div>;
}

function ProjectIllustration({ visual }: { visual: string }) {
  return <svg className="project-vector" data-testid={`project-vector-${visual}`} viewBox="0 0 240 240" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="120" cy="120" r="105" strokeWidth="1" strokeDasharray="3 8" />
    {visual === "lcp" && <><rect x="65" y="45" width="114" height="154" rx="15" fill="var(--accent)" /><rect x="91" y="33" width="62" height="26" rx="8" fill="var(--rose-faint)" /><path d="M88 111h18l9-21 12 42 10-21h20M90 157h60M90 173h38" /><circle cx="185" cy="175" r="31" fill="var(--rose-faint)" /><path d="m171 176 9 9 18-21" /></>}
    {visual === "leo" && <><path d="M120 52v128M98 180h44M83 190h74M65 82h110" /><path d="m120 52-8 12h16Z" fill="var(--accent)" /><circle cx="120" cy="82" r="8" fill="var(--rose-faint)" /><path d="M72 85 48 133M72 85l24 48M48 133h48M45 133c2 28 52 28 54 0M168 85l-24 48M168 85l24 48M144 133h48M141 133c2 28 52 28 54 0" /><path d="M105 110h30M105 125h30" /></>}
    {visual === "ortho" && <><path d="M91 79c-21-1-33-21-20-36 13-16 34-6 37 12 16-10 36 1 34 19-1 13-14 22-27 19l46 64c21 1 34 21 21 37-13 15-35 5-37-13-16 10-36-1-34-19 1-13 14-22 27-19Z" fill="var(--rose-faint)" /><path d="m108 108 28 40" /><rect x="40" y="150" width="40" height="40" rx="12" fill="var(--rose-faint)" /><path d="M51 170h18M60 161v18M166 57h23M178 45v24" /></>}
    {visual === "rpm" && <><path d="M94 40h52M102 40v66l-46 76c-9 15 1 29 17 29h94c16 0 26-14 17-29l-46-76V40" fill="var(--rose-faint)" /><path d="M76 157h88l20 32c4 8-1 14-11 14H67c-10 0-15-6-11-14Z" fill="var(--accent)" /><circle cx="107" cy="173" r="6" /><circle cx="139" cy="186" r="4" /><circle cx="119" cy="132" r="5" /><path d="M168 95h35M188 65v65M53 86h18M62 77v18" /><circle cx="188" cy="65" r="5" fill="var(--accent)" /><circle cx="203" cy="95" r="5" fill="var(--accent)" /></>}
  </svg>;
}

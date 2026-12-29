import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Command, Download, Linkedin, MessageCircle, Plus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import resumePdf from "@/assets/tejaswi-resume.pdf.asset.json";

export const Route = createFileRoute("/resume")({
  head: () => ({ meta: [
    { title: "Resume — Tejaswi K · UI/UX Designer" },
    { name: "description", content: "Tejaswi K’s resume: five years designing intuitive websites, enterprise dashboards, and user-centered digital experiences. Experience, education, and skills." },
    { property: "og:title", content: "Resume — Tejaswi K · UI/UX Designer" },
    { property: "og:description", content: "Five years creating thoughtful digital experiences. Explore my experience, education, and skills, or download my resume." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ResumePage,
});

const experience = [
  {
    id: "option-matrix", company: "Option Matrix Info Tech", date: "Sep 2025 → Present", role: "UI/UX Design Lead", context: "Hyderabad · Enterprise products", badge: "Design leadership",
    bullets: [
      "Designed and delivered end-to-end UI/UX solutions for enterprise dashboards and responsive web applications across healthcare, manufacturing, logistics, and operational management domains, including EHR, Referral & Claim Management, Medico-Legal, Revenue Cycle Management (RCM), and Manufacturing platforms.",
      "Conducted user research, workflow analysis, and stakeholder discussions to identify business needs, simplify complex operational processes, and translate requirements into scalable, user-centered design solutions.",
      "Created wireframes, user flows, low-fidelity concepts, high-fidelity UI screens, and interactive prototypes while ensuring accessibility, usability, responsive design, and cross-platform compatibility.",
      "Designed data-driven dashboard experiences with KPI visualizations, analytics widgets, reports, charts, filters, tables, and role-based workflows to improve operational efficiency and user experience for enterprise users.",
      "Built reusable design systems, component libraries, typography standards, and UI guidelines to maintain consistency across products and support scalable product development.",
      "Collaborated closely with product managers, developers, QA teams, and business stakeholders throughout the product lifecycle, providing design handoff documentation, interaction specifications, and developer-ready assets to ensure seamless implementation.",
    ],
  },
  {
    id: "techsail", company: "Techsail Soltions Pvt Ltd", date: "Jul 2021 → Aug 2025", role: "UI/UX Designer", context: "Hyderabad · Web & mobile applications", badge: "End-to-end UI/UX",
    bullets: [
      "Designed and delivered end-to-end UI/UX for multiple web and mobile applications using Figma and Adobe XD, improving usability and user engagement through structured, user-centred design.",
      "Created wireframes, interactive prototypes, and user flows that reduced user friction and streamlined key user journeys across products.",
      "Collaborated closely with development teams to ensure accurate, pixel-perfect implementation of designs, bridging the gap between design and engineering.",
      "Conducted usability testing and applied iterative improvements based on user feedback and stakeholder reviews.",
      "Translated business requirements into intuitive user experiences by collaborating with stakeholders, analysing workflows, and defining functional design solutions.",
      "Designed responsive web interfaces and dashboards, ensuring seamless user experiences across desktop, tablet, and mobile devices.",
      "Conducted UI audits and design reviews to identify usability gaps, improve visual consistency, and ensure alignment with accessibility and design best practices.",
    ],
  },
];
const education = [
  { id: "btech", date: "2017 → 2021", school: "Sridevi Woman’s Engineering College", degree: "B.Tech · Electronics and Communication Engineering", details: "Bachelor of Technology in Electronics and Communication Engineering. Hyderabad." },
  { id: "mpc", date: "2015 → 2017", school: "Narayana Girls Junior College", degree: "MPC · Hyderabad", details: "Intermediate education in Mathematics, Physics, and Chemistry. Hyderabad." },
  { id: "ssc", date: "2014 → 2015", school: "Narayana Concept School", degree: "SSC · Hyderabad", details: "Secondary School Certificate. Hyderabad." },
];

function ResumePage() {
  const [quickOpen, setQuickOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const shortcut = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setQuickOpen(open => !open); } };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  return <div className="resume-page">
    <header className="site-header resume-header"><div className="header-inner"><Link to="/" className="wordmark">Tejaswi<span className="wordmark-dot">.</span></Link><div className="header-actions">{ready && <button className="keyboard-button" aria-label="Open quick navigation" onClick={() => setQuickOpen(true)}><Command size={11} /> K</button>}<a href="https://mail.google.com/mail/?view=cm&fs=1&to=tejaswiom01%40gmail.com" target="_blank" rel="noopener noreferrer" className="pill pill-soft header-talk">Let’s talk <MessageCircle size={14} /></a></div></div></header>
    <main>
      <section className="resume-hero"><div className="resume-container"><p className="resume-label">Resume</p><h1>5 years, turning complexity into clarity.</h1><p className="resume-introduction">I design intuitive websites, enterprise dashboards, and<br className="desktop-break" /> user-centered digital experiences, from research to delivery.</p><div className="resume-stats"><div><strong>5</strong><span>years of experience</span></div><div><strong>2</strong><span>companies</span></div><div><strong>UI/UX</strong><span>design & leadership</span></div></div><a href={resumePdf.url} download="Tejaswi-K-Resume.pdf" className="pill pill-primary">Download PDF <Download size={14} /></a></div></section>
      <div className="resume-container resume-body">
        <section className="resume-section" aria-labelledby="experience-heading"><h2 id="experience-heading">Experience.</h2><Accordion type="multiple" className="resume-accordion">{experience.map(job => <AccordionItem value={job.id} key={job.id}><AccordionTrigger className="resume-trigger" aria-label={`Experience at ${job.company}`}><span className="resume-date">{job.date}</span><span className="resume-job"><span className="resume-company">{job.company}</span><span className="resume-role">{job.role} · {job.context}</span></span><span className="resume-badge">{job.badge}</span><span className="resume-expand" aria-hidden="true"><Plus size={14} /></span></AccordionTrigger><AccordionContent className="resume-details"><ul>{job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></AccordionContent></AccordionItem>)}</Accordion></section>
        <section className="resume-section" aria-labelledby="education-heading"><h2 id="education-heading">Education.</h2><Accordion type="multiple" className="resume-accordion">{education.map(item => <AccordionItem value={item.id} key={item.id}><AccordionTrigger className="resume-trigger" aria-label={`Education at ${item.school}`}><span className="resume-date">{item.date}</span><span className="resume-job"><span className="resume-company">{item.school}</span><span className="resume-role">{item.degree}</span></span><span className="resume-expand" aria-hidden="true"><Plus size={14} /></span></AccordionTrigger><AccordionContent className="resume-details"><p>{item.details}</p></AccordionContent></AccordionItem>)}</Accordion></section>
        <section className="resume-section" aria-labelledby="skills-heading"><h2 id="skills-heading">Skills & interests.</h2><div className="resume-skill-row"><h3>Design</h3><p>UI Design, Web Design, App Design, Logo Design, Prototyping, Wireframing, Responsive Design, Business Requirement Translation (BRT)</p></div><div className="resume-skill-row"><h3>Tools & technology</h3><p>Photoshop, Adobe XD, Figma, HTML, CSS, Bootstrap, Visual Studio Code, Jira, Trello, Balsamiq, Miro, Lovable, Canva, Clipchamp</p></div><div className="resume-skill-row"><h3>Languages</h3><p>Telugu, English, Hindi</p></div><div className="resume-skill-row"><h3>Beyond design</h3><p>Books, painting, drawing</p></div></section>
        <section className="resume-section" aria-labelledby="strengths-heading"><h2 id="strengths-heading">Strengths.</h2><div className="resume-strengths"><div><h3>Collaboration & communication</h3><p>Works cross-functionally with developers, product managers, and stakeholders.</p></div><div><h3>Attention to detail</h3><p>Catches small UI inconsistencies and improves micro-interactions for polished experiences.</p></div><div><h3>Responsive & adaptive design</h3><p>Designs for multiple screen sizes, platforms, and devices with consistent UX.</p></div><div><h3>Systematic thinking</h3><p>Builds scalable design systems and component libraries for consistency.</p></div></div></section>
        <section className="resume-section" aria-labelledby="awards-heading"><h2 id="awards-heading">Certifications & awards.</h2><div className="resume-award"><span className="resume-date">Jul 2025</span><h3>Subject Matter Expert</h3></div></section>
        <section className="resume-section resume-connect" aria-labelledby="connect-heading"><h2 id="connect-heading">Find me elsewhere.</h2><div><a href="https://www.linkedin.com/in/tejaswi-k-075a13307/" target="_blank" rel="noopener noreferrer">LinkedIn <Linkedin size={15} /></a><a href="https://www.behance.net/tejaswiuiux" target="_blank" rel="noopener noreferrer">Behance <ArrowUpRight size={17} /></a></div></section>
      </div>
    </main>
    <footer className="footer resume-container"><Link to="/" className="wordmark">Tejaswi<span className="wordmark-dot">.</span></Link><p>Designed with intention. © {new Date().getFullYear()}</p><Link to="/">Back to portfolio <ArrowRight size={14} /></Link></footer>
    <Dialog open={quickOpen} onOpenChange={setQuickOpen}><DialogContent className="portfolio-dialog"><DialogTitle className="dialog-title">Where would you like to go?</DialogTitle><DialogDescription>A shortcut to the good stuff.</DialogDescription><div className="quick-links resume-quick-links"><Link to="/" hash="work">Selected work <ArrowRight size={17} /></Link><Link to="/" hash="experiments">Experiments <ArrowRight size={17} /></Link><Link to="/" hash="contact">Contact <ArrowRight size={17} /></Link></div></DialogContent></Dialog>
  </div>;
}

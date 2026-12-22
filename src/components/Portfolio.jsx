import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";

const filters = [["all", "All work"], ["advertising", "Advertising"], ["events", "Events & culture"], ["education", "Education"], ["branding", "Branding"]];

export default function Portfolio({ onOpen }) {
  const [active, setActive] = useState("all");
  const railRef = useRef(null);
  const moveGallery = direction => railRef.current?.scrollBy({ left: direction * Math.min(520, railRef.current.clientWidth * 0.8), behavior: "smooth" });
  const visible = useMemo(() => projects.filter(p => active === "all" || p.category.includes(active)), [active]);
  return <section className="work-section section-wrap" id="work">
    <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE PORTFOLIO</div><h2>Selected <span className="gradient-text">work.</span></h2></div><p>A selection of promotional graphics, event artwork and digital creatives. Explore the collection.</p></div>
    <div className="filters" role="group" aria-label="Filter projects">{filters.map(([key, label]) => <button key={key} className={active === key ? "filter active" : "filter"} onClick={() => setActive(key)}>{label}{key === "all" && <span>{projects.length}</span>}</button>)}</div>
    <div className="gallery-controls"><span>EXPLORE THE GALLERY</span><div><button type="button" aria-label="Scroll gallery left" onClick={() => moveGallery(-1)}>‹</button><button type="button" aria-label="Scroll gallery right" onClick={() => moveGallery(1)}>›</button></div></div>
    <div className="gallery-rail" ref={railRef}><motion.div className="project-grid" drag="x" dragConstraints={{ left: -Math.max(0, visible.length * 360 - 900), right: 0 }} dragElastic={.08} whileTap={{ cursor: "grabbing" }} layout><AnimatePresence mode="popLayout">{visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={onOpen} />)}</AnimatePresence></motion.div></div>
    <div className="gallery-hint"><span>DRAG TO EXPLORE</span><span className="gallery-hint-line" /> <span>↔</span></div>
    <div className="case-studies"><div className="case-heading"><span>BEHIND THE VISUALS</span><h3>Selected <em>case studies.</em></h3><p>A quick look at the thinking behind selected creative work.</p></div><div className="case-grid"><article className="case-card"><img src="/assets/Aurudu.jpg" alt="Sinhala New Year campaign design sample" loading="lazy"/><span>01 / CAMPAIGN DESIGN</span><h4>Sinhala New Year campaign</h4><p>Seasonal cultural artwork using familiar visual cues, colour and clear promotional hierarchy to communicate an event mood.</p><small>Cultural campaign · Event promotion</small></article><article className="case-card"><img src="/assets/April c group.jpg" alt="C Group brand visual sample" loading="lazy"/><span>02 / BRAND VISUALS</span><h4>C Group creative identity</h4><p>Brand-facing promotional visuals with a consistent identity and practical layouts for digital communication.</p><small>Brand visuals · Social creatives</small></article><article className="case-card"><img src="/assets/dp.jpg" alt="Education promotion design sample" loading="lazy"/><span>03 / EDUCATION</span><h4>Education promotion</h4><p>Education-focused promotional graphics balancing a clear message with approachable, audience-friendly visual structure.</p><small>Education · Information hierarchy</small></article></div></div><div className="add-more-note"><span className="add-icon">＋</span><div><strong>The next project could be yours.</strong><p>This portfolio is designed to grow — new work will be added as the collection expands.</p></div></div>
  </section>;
}
import { motion } from "motion/react";
import AnimatedSection from "./AnimatedSection.jsx";

const samples = [
  {
    id: "01",
    type: "BTEC · Networking",
    title: "Standard Network System Design and Implementation",
    description: "A technical networking report covering enterprise network architecture, protocols, VLANs, security, implementation and testing.",
    file: "/sample-documents/BTEC%20-%20Assignment-Networking%20-%20B20.docx",
    previewFile: "/sample-documents/BTEC%20-%20Assignment-Networking%20-%20B20.pdf",
    format: "DOCX + PDF",
    action: "Download Word document",
    tags: ["Networking", "System design"]
  },
  {
    id: "02",
    type: "COM713 · Algorithms",
    title: "Traffic-Aware Smart Waste Collection Algorithm",
    description: "An algorithm report covering problem analysis, solution design, Python implementation, testing and complexity.",
    file: "/sample-documents/COM713_Part2_Algorithm_Report.pdf",
    format: "PDF",
    action: "Read full report",
    tags: ["Algorithms", "Python"]
  },
  {
    id: "03",
    type: "CINEC · Design report",
    title: "Campus Hostel Design Report",
    description: "A design report featuring architectural planning, floor plans, elevations and 3D massing / BIM documentation.",
    file: "/sample-documents/CINEC_Hostel_Design_Report_f.pdf",
    format: "PDF",
    action: "Read full report",
    tags: ["Architecture", "BIM"]
  }
];

export default function AcademicWriting() {
  return <AnimatedSection className="academic-section section-wrap" id="academic-writing">
    <div className="section-heading">
      <div><div className="eyebrow"><span className="eyebrow-line" /> ACADEMIC WRITING & DOCUMENTATION</div><h2>Words with <span className="gradient-text">purpose.</span></h2></div>
      <p>Selected academic and technical work, presented as individual documents you can open and review.</p>
    </div>
    <div className="academic-intro"><div><span className="academic-live-dot" /> DOCUMENT LIBRARY</div><span>SELECT A DOCUMENT TO VIEW</span></div>
    <div className="academic-grid">
      {samples.map((sample, i) => <motion.article className="academic-card" key={sample.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.4,delay:i*.07}} whileHover={{y:-5}}>
        <div className="academic-card-top"><span>PORTFOLIO SAMPLE {sample.id}</span><span className="academic-doc-badge">{sample.format}</span></div>
        <div className="academic-cover">
          <div className="academic-cover-sheet">
            <span>NIPUN SAMARAKOON · DOCUMENT SAMPLE</span>
            <div className="academic-cover-lines" />
            <strong>{sample.title}</strong>
            <i />
            <small>{sample.type.toUpperCase()}</small>
          </div>
        </div>
        <div className="academic-card-copy">
          <span className="academic-type">{sample.type}</span>
          <h3>{sample.title}</h3>
          <p>{sample.description}</p>
          <div className="academic-tags">{sample.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
          <div className="academic-actions">
            {sample.previewFile && <a className="academic-read-button" href={sample.previewFile} target="_blank" rel="noreferrer">View PDF <span>↗</span></a>}
            <a className={sample.previewFile ? "academic-download-button" : "academic-read-button"} href={sample.file} target="_blank" rel="noreferrer" download={sample.file.endsWith(".docx") ? true : undefined}>
              {sample.action} <span>↗</span>
            </a>
          </div>
        </div>
      </motion.article>)}
    </div>
    <p className="academic-disclaimer">PDF samples open in the browser for reading. Word documents download as editable files. Only share work you have permission to publish.</p>
  </AnimatedSection>;
}

import { motion } from "motion/react";
import AnimatedSection from "./AnimatedSection.jsx";

const videos = [
  { title: "Designed to Scale — Short Edit", file: "/sample-videos/DesignedToScale_short_1080x1920.mp4", type: "Short-form edit" },
  { title: "Designed to Scale — Creator Edit", file: "/sample-videos/DesignedToScale_with_face_1080x1920.mp4", type: "Social video" },
  { title: "AI Agents — Explainer", file: "/sample-videos/ai%20agents.mp4", type: "AI / Technology" },
  { title: "Dehome — Short Video", file: "/sample-videos/dehome_short_final.mp4", type: "Promotional edit" },
  { title: "NotebookLM — Short Video", file: "/sample-videos/notebooklm_short_final.mp4", type: "Product explainer" },
];

export default function VideoShowcase() {
  return <AnimatedSection className="video-section section-wrap" id="video">
    <div className="section-heading">
      <div><div className="eyebrow"><span className="eyebrow-line" /> MOTION & STORYTELLING</div><h2>Video <span className="gradient-text">edits.</span></h2></div>
      <p>Short-form edits, social videos and visual storytelling. Selected work from my video portfolio.</p>
    </div>
    <div className="video-grid">
      {videos.map((video, i) => <motion.article key={video.file} className="video-card" whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
        <div className="video-thumb video-player-wrap">
          <video controls preload="metadata" playsInline aria-label={video.title}>
            <source src={video.file} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
        </div>
        <div className="video-card-meta"><span>{video.type}</span><span>VIDEO {String(i + 1).padStart(2, "0")}</span></div>
        <h3>{video.title}</h3>
      </motion.article>)}
    </div>
  </AnimatedSection>;
}

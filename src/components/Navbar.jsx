import { useState } from "react";
import { motion } from "motion/react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [["Work", "#work"], ["Software", "#software"], ["Video", "#video"], ["Writing", "#academic-writing"], ["About", "#about"], ["Services", "#services"], ["Contact", "#contact"]];
  return <motion.header className="site-header" initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .7 }}>
    <a className="brand" href="#home" aria-label="Nipun Samarakoon home"><span className="brand-mark">N<span>.</span></span><span className="brand-name">NIPUN<span> SAMARAKOON</span></span></a>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
    <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>
  </motion.header>;
}
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Instagram, Menu, X } from 'lucide-react';

const nav = ['About', 'Skills', 'Projects', 'Contact'];
const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive design', 'Git & GitHub'];
const projects = [
  { number: '01', name: 'OWL STORE', type: 'E-COMMERCE · WEB DESIGN', description: 'A storefront concept built around a clear product story, smooth browsing, and a responsive shopping experience.', tags: ['E-commerce', 'Frontend'], visual: 'owl' },
  { number: '02', name: 'Beyond Reality', type: 'CREATIVE · VIDEO', description: 'A creative content project exploring visual storytelling and immersive digital worlds.', tags: ['Video', 'Creative'], visual: 'beyond' },
];
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } } };

function Intro({ onDone }) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (reduce) onDone(); }, [reduce, onDone]);
  return <AnimatePresence>{!reduce && <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .7 }}>
    {!failed ? <video className="intro-video" autoPlay muted playsInline onEnded={onDone} onError={() => setFailed(true)}><source src={`${import.meta.env.BASE_URL}videos/harutokage-intro.mp4`} type="video/mp4" /></video> : <div className="intro-fallback"><span className="eyebrow">PORTFOLIO · 2026</span><b>HARUTO<span>KAGE</span></b></div>}
    <button className="skip-intro" onClick={onDone}>Skip intro <ArrowRight size={14} /></button>
  </motion.div>}</AnimatePresence>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'home' ? 'Home' : e.target.id[0].toUpperCase() + e.target.id.slice(1))), { rootMargin: '-35% 0px -55% 0px' });
    ['home', 'about', 'skills', 'projects', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return <header className="header"><a className="wordmark" href="#home" onClick={() => setOpen(false)} aria-label="HarutoKage home"><img className="brand-logo" src={`${import.meta.env.BASE_URL}images/harutokage-logo.png`} alt="HARUTOKAGE" /></a><nav className={open ? 'nav open' : 'nav'}>{['Home', ...nav].map(label => <a className={active === label ? 'active' : ''} href={`#${label.toLowerCase()}`} key={label} onClick={() => setOpen(false)}>{label}</a>)}</nav><a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={14}/></a><button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button></header>;
}

function SectionTitle({ index, title, aside }) { return <div className="section-title"><span className="eyebrow">{index} <i>/</i> {title}</span>{aside && <span className="section-aside">{aside}</span>}</div>; }

function ProjectCard({ project }) {
  return <motion.article className={`project-card ${project.visual}`} variants={fadeUp}>
    <div className="project-art"><div className="art-grid"/><span className="art-index">{project.number}</span><div className="art-copy"><span>{project.type}</span><strong>{project.name}</strong><small>SELECTED WORK — 2025/26</small></div><ArrowUpRight className="art-arrow" size={22}/></div>
    <div className="project-meta"><div><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.tags.map(t => <span key={t}>{t}</span>)}</div></div><div className="project-links"><a href="#contact" aria-label={`Add live demo link for ${project.name}`}>Live demo <ArrowUpRight size={14}/></a><a href="#contact" aria-label={`Add source link for ${project.name}`}>Source code <ArrowUpRight size={14}/></a></div></div>
  </motion.article>;
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem('hk-intro-seen'));
  const done = () => { sessionStorage.setItem('hk-intro-seen', '1'); setShowIntro(false); };
  return <>
    {showIntro && <Intro onDone={done}/>}
    <div className="site-shell"><Header/>
      <main>
        <section id="home" className="hero section-wrap"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-grain"/>
          <div className="hero-copy"><motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: .12, delayChildren: .15 } } }}>
            <motion.div variants={fadeUp} className="eyebrow hero-kicker"><span className="status-dot"/> AVAILABLE FOR CREATIVE PROJECTS <span className="gold">— 2026</span></motion.div>
            <motion.h1 variants={fadeUp}>Zeyad Mohamed<br/><span>Saleh</span><sup>™</sup></motion.h1>
            <motion.div variants={fadeUp} className="hero-sub"><span className="slash"/> <b>HARUTOKAGE</b> <span className="hero-role">WEB DEVELOPER · CREATIVE MIND</span></motion.div>
            <motion.p variants={fadeUp}>I build modern, thoughtful websites and digital experiences — bringing ideas to life with code, clarity, and a little curiosity.</motion.p>
            <motion.div variants={fadeUp} className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17}/></a><a className="button button-quiet" href="#contact">Contact me <ArrowUpRight size={16}/></a></motion.div>
          </motion.div></div>
          <motion.div className="portrait-frame" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .45 }}><div className="portrait-outline"/><img src={`${import.meta.env.BASE_URL}images/zeyad-saleh.jpg`} alt="Zeyad Mohamed Saleh"/><span className="portrait-label">CAIRO, EG <i>·</i> 30°02' N</span><span className="portrait-index">HK&nbsp; / &nbsp;01</span></motion.div>
          <div className="hero-bottom"><span>INDEPENDENT DEVELOPER<br/>BUILDING FOR THE WEB</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13}/></a><span>01 — 05</span></div>
        </section>

        <section id="about" className="section-wrap about section-pad"><SectionTitle index="01" title="ABOUT" aside="A LITTLE CONTEXT"/><div className="about-grid"><motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>Curiosity,<br/>made <em>visible.</em></motion.h2><motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="about-text"><p className="lead">I’m Zeyad — the person behind <b>HARUTOKAGE.</b></p><p>I’m interested in web development, programming, and the small details that make a digital experience feel considered. I enjoy turning ideas into clear, useful websites that work beautifully across screens.</p><p>This portfolio is where I share what I’m learning and making. I’m always exploring new ways to bring thoughtful design and practical code together.</p><a className="text-link" href="#projects">See selected work <ArrowRight size={15}/></a></motion.div></div><div className="about-foot"><span>DESIGN MINDED. CODE CURIOUS.</span><span>EST. 2025</span></div></section>

        <section id="skills" className="skills-band section-wrap"><div className="skills-intro"><SectionTitle index="02" title="TOOLKIT"/><h2>Things I’m<br/><em>working with.</em></h2><p>A growing set of tools for making the web feel a little more human.</p></div><motion.div className="skill-list" variants={{ show: { transition: { staggerChildren: .08 } } }} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }}>{skills.map((s, i) => <motion.div className="skill-item" variants={fadeUp} key={s}><span className="skill-num">0{i + 1}</span><strong>{s}</strong><ArrowUpRight size={15}/></motion.div>)}</motion.div></section>

        <section id="projects" className="projects section-wrap section-pad"><SectionTitle index="03" title="SELECTED WORK" aside="A FEW THINGS IN PROGRESS"/><div className="projects-heading"><h2>Made with <em>intention.</em></h2><span>2025 — 2026</span></div><motion.div className="project-grid" variants={{ show: { transition: { staggerChildren: .15 } } }} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }}>{projects.map(p => <ProjectCard project={p} key={p.number}/>)}</motion.div><div className="project-note"><span className="note-dot"/> LINKS ARE PLACEHOLDERS — ADD YOUR LIVE DEMOS & REPOS</div></section>

        <section id="contact" className="contact section-wrap section-pad"><SectionTitle index="04" title="CONTACT" aside="OPEN TO GOOD IDEAS"/><div className="contact-inner"><div><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let’s make<br/><em>it matter.</em></h2></div><div className="contact-side"><p>I’m always glad to hear about thoughtful projects, collaborations, or just a good conversation about the web.</p><a className="contact-link" href="mailto:salehziad04@gmail.com">salehziad04@gmail.com <ArrowUpRight size={18}/></a><a className="contact-link" href="tel:+201013644816">+20 101 364 4816 <ArrowUpRight size={18}/></a><div className="social-links"><a href="https://github.com/HARUTOKAGE" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a><a href="https://instagram.com/YOUR_USERNAME" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram <ArrowUpRight size={13}/></a></div></div></div><div className="contact-stamp">HK<span>✳</span></div></section>
      </main>
      <footer className="footer section-wrap"><a className="wordmark" href="#home" aria-label="HarutoKage home"><img className="brand-logo" src={`${import.meta.env.BASE_URL}images/harutokage-logo.png`} alt="HARUTOKAGE" /></a><span>© 2026 ZEYAD MOHAMED SALEH</span><a href="#home">BACK TO TOP ↑</a><span>BUILT WITH CARE · CAIRO</span></footer>
    </div>
  </>;
}

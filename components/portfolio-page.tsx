"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  Download,
  Mail,
  Menu,
  Send,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Workflow,
  X,
} from "lucide-react";
import { Whatsapp } from "@/components/brand-icons";
import { CyberBackground } from "@/components/cyber-background";
import { LanguageToggle, useLanguage } from "@/components/language-provider";
import { getText, personalLinks, profiles, type ProfileKey, ui } from "@/data/portfolio";

const profileIcons = { qa: ShieldCheck, ai: Bot, dev: Braces };
const skillIcons = [TestTube2, Workflow, Database, Code2];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ index, title, subtitle }: { index: string; title: string; subtitle?: string }) {
  return (
    <Reveal className="section-title">
      <span className="section-index">{index}</span>
      <div>
        <p>{subtitle ?? "SYSTEM MODULE"}</p>
        <h2>{title}</h2>
      </div>
      <div className="title-line" />
    </Reveal>
  );
}

function TypeLine({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(reduceMotion ? text : "");

  useEffect(() => {
    if (reduceMotion) {
      setVisible(text);
      return;
    }
    setVisible("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisible(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 42);
    return () => window.clearInterval(timer);
  }, [text, reduceMotion]);

  return <span>{visible}<span className="typing-cursor">_</span></span>;
}

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, reduceMotion, value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function Navbar({ profileKey }: { profileKey: ProfileKey }) {
  const { lang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = [
    ["home", ui.nav.home],
    ["about", ui.nav.about],
    ["skills", ui.nav.skills],
    ["projects", ui.nav.projects],
    ["experience", ui.nav.experience],
    ["contact", ui.nav.contact],
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar-small" : ""}`}>
      <Link href="/" className="brand" aria-label={getText(ui.common.back, lang)}>
        JR<span>//{profileKey.toUpperCase()}</span>
      </Link>
      <nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Primary navigation">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {getText(label, lang)}
          </a>
        ))}
        <Link href="/" className="mobile-switch" onClick={() => setOpen(false)}>
          <ArrowLeft size={15} /> {getText(ui.common.back, lang)}
        </Link>
      </nav>
      <div className="nav-actions">
        <LanguageToggle />
        <Link href="/" className="profile-switch" aria-label={getText(ui.common.back, lang)}>
          <ArrowLeft size={16} /><span>{getText(ui.common.back, lang)}</span>
        </Link>
        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function PortfolioPage({ profileKey }: { profileKey: ProfileKey }) {
  const { lang } = useLanguage();
  const profile = profiles[profileKey];
  const ProfileIcon = profileIcons[profileKey];
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, reduceMotion ? 0 : 110]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact — ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${personalLinks.email}?subject=${subject}&body=${body}`;
  };

  return (
    <main
      className={`portfolio profile-${profileKey}`}
      style={{ "--profile-color": profile.color, "--profile-secondary": profile.secondary } as React.CSSProperties}
    >
      <CyberBackground color={profile.color} />
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <Navbar profileKey={profileKey} />

      <section id="home" className="hero">
        <motion.div className="hero-content" style={{ y: heroY }}>
          <motion.div
            className="hero-status"
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="online-dot" /> {profile.code} // {getText(ui.common.online, lang)}
          </motion.div>
          <motion.p
            className="hero-eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
          >
            {getText(profile.eyebrow, lang)}
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            JULIO <span>ROCHA</span>
          </motion.h1>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.36 }}
          >
            {getText(profile.role, lang)}
          </motion.h2>
          <motion.p
            className="hero-intro"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.48 }}
          >
            {getText(profile.intro, lang)}
          </motion.p>
          <div className="type-line"><TypeLine text={getText(ui.common.typing, lang)} /></div>
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <a className="cyber-button primary" href={personalLinks.whatsapp} target="_blank" rel="noreferrer"><Whatsapp size={18} /> {getText(ui.common.whatsapp, lang)}</a>
            <a className="cyber-button" href={`mailto:${personalLinks.email}`}><Mail size={18} /> {getText(ui.common.email, lang)}</a>
            <a className="cyber-button ghost" href={personalLinks.cv} download><Download size={18} /> {getText(ui.common.cv, lang)}</a>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-core"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          aria-hidden="true"
        >
          <div className="core-ring ring-a" />
          <div className="core-ring ring-b" />
          <div className="core-ring ring-c" />
          <ProfileIcon size={64} />
          <span>{profile.code}</span>
        </motion.div>
        <div className="scroll-cue"><span />SCROLL_TO_EXPLORE</div>
      </section>

      <section id="about" className="content-section">
        <SectionTitle index="01" title={getText(ui.common.aboutMe, lang)} subtitle="IDENTITY_FILE" />
        <div className="about-grid">
          <Reveal className="portrait-frame">
            <div className="portrait-placeholder">
              <div className="avatar-mark">JR</div>
              <span>PORTRAIT_PLACEHOLDER</span>
            </div>
            <div className="portrait-data"><span>ID: JR-2026</span><span>STATUS: ACTIVE</span></div>
          </Reveal>
          <Reveal className="about-card" delay={0.12}>
            <span className="card-tag">// PROFILE_DATA</span>
            {profile.about.map((paragraph) => <p key={paragraph.pt}>{getText(paragraph, lang)}</p>)}
            <div className="principles">
              <span><CheckCircle2 size={16} /> Quality</span>
              <span><Sparkles size={16} /> Innovation</span>
              <span><Workflow size={16} /> Automation</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="content-section">
        <SectionTitle index="02" title={getText(ui.common.capabilities, lang)} subtitle="SKILL_MATRIX" />
        <div className="skills-grid">
          {profile.skills.map((group, index) => {
            const Icon = skillIcons[index % skillIcons.length];
            return (
              <Reveal key={group.title.pt} delay={index * 0.07}>
                <motion.article className="skill-card" whileHover={reduceMotion ? undefined : { y: -8 }}>
                  <div className="skill-head"><Icon /><span>0{index + 1}</span></div>
                  <h3>{getText(group.title, lang)}</h3>
                  <div className="skill-list">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="projects" className="content-section">
        <SectionTitle
          index="03"
          title={getText(profile.key === "ai" ? { pt: "Métodos de Trabalho", en: "Working Methods" } : ui.common.projects, lang)}
          subtitle={profile.key === "ai" ? "AI_PLAYBOOK" : "PROJECT_ARCHIVE"}
        />
        <div className="projects-grid">
          {profile.projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 0.08}>
              <motion.article className="project-card" whileHover={reduceMotion ? undefined : { y: -8, rotateX: 1.5, rotateY: index % 2 ? -1.5 : 1.5 }}>
                <div className={`project-art project-art-${index + 1}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div className="project-wire" />
                  <ProfileIcon />
                </div>
                <div className="project-body">
                  <span className="card-tag">{profile.key === "ai" ? "// PLAYBOOK" : "// CASE_STUDY"}</span>
                  <h3>{project.title}</h3>
                  <p>{getText(project.description, lang)}</p>
                  <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  {!project.private && (
                    <div className="project-actions">
                      <a href={personalLinks.github} target="_blank" rel="noreferrer"><Code2 size={16} /> {getText(ui.common.github, lang)}</a>
                      <a href="https://example.com/" target="_blank" rel="noreferrer" aria-label={`${project.title} demo`}><ArrowUpRight size={16} /> {getText(ui.common.demo, lang)}</a>
                    </div>
                  )}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className="content-section">
        <SectionTitle index="04" title={getText(ui.common.trajectory, lang)} subtitle="CAREER_LOG" />
        <div className="timeline">
          {profile.timeline.map((entry, index) => (
            <Reveal className="timeline-entry" key={entry.title.pt} delay={index * 0.1}>
              <div className="timeline-node"><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="timeline-card">
                <span className="card-tag">{getText(entry.type, lang)}</span>
                <h3>{getText(entry.title, lang)}</h3>
                <p>{getText(entry.description, lang)}</p>
                <ul>{entry.points.map((point) => <li key={point.pt}>{getText(point, lang)}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section stats-section">
        <SectionTitle index="05" title={getText(ui.common.metrics, lang)} subtitle="LIVE_TELEMETRY" />
        <div className="stats-grid">
          {profile.stats.map((stat) => (
            <Reveal key={stat.label.pt} className="stat-card">
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              <p>{getText(stat.label, lang)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="content-section contact-section">
        <SectionTitle index="06" title={getText(ui.common.contact, lang)} subtitle="SECURE_CHANNEL" />
        <div className="contact-grid">
          <Reveal className="contact-copy">
            <span className="card-tag">// AVAILABLE_FOR_CONNECTION</span>
            <h3>{lang === "pt" ? "Vamos construir algo relevante?" : "Shall we build something meaningful?"}</h3>
            <p>{lang === "pt" ? "Envie uma mensagem para conversar sobre projetos, tecnologia ou oportunidades." : "Send a message to talk about projects, technology or opportunities."}</p>
            <div className="social-links">
              <a href={personalLinks.whatsapp} target="_blank" rel="noreferrer"><Whatsapp /> {getText(ui.common.whatsapp, lang)}</a>
              <a href={`mailto:${personalLinks.email}`}><Mail /> {getText(ui.common.email, lang)}</a>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <form className="contact-form" onSubmit={submit}>
              <label>{getText(ui.common.name, lang)}<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Julio Rocha" /></label>
              <label>{getText(ui.common.email, lang)}<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="email@example.com" /></label>
              <label>{getText(ui.common.message, lang)}<textarea required rows={5} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="..." /></label>
              <button type="submit" className="cyber-button primary"><Send size={17} /> {getText(ui.common.send, lang)}</button>
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="brand">JR<span>//{profileKey.toUpperCase()}</span></div>
        <p>© 2026 Julio Rocha</p>
        <p>{getText(ui.common.footer, lang)}</p>
      </footer>
    </main>
  );
}

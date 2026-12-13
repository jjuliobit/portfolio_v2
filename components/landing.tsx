"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Braces, ShieldCheck } from "lucide-react";
import { CyberBackground } from "@/components/cyber-background";
import { LanguageToggle, useLanguage } from "@/components/language-provider";
import { getText, profiles, type ProfileKey, ui } from "@/data/portfolio";

const icons = { qa: ShieldCheck, dev: Braces };

export function Landing() {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const keys: ProfileKey[] = ["qa", "dev"];

  return (
    <main className="landing">
      <CyberBackground />
      <header className="landing-topbar">
        <Link href="/" className="brand" aria-label="Julio Rispoli home">
          JR<span>//</span>
        </Link>
        <div className="system-label">
          <span className="online-dot" />
          {getText(ui.common.online, lang)}
        </div>
        <LanguageToggle />
      </header>

      <div className="landing-heading">
        <span>JULIO RISPOLI // PORTFOLIO_OS</span>
        <h1>{getText(ui.common.selectPath, lang)}</h1>
      </div>

      <section className="profile-gates" aria-label={getText(ui.common.selectPath, lang)}>
        {keys.map((key, index) => {
          const profile = profiles[key];
          const Icon = icons[key];
          return (
            <motion.article
              key={key}
              className={`profile-gate gate-${key}`}
              style={{ "--profile-color": profile.color, "--profile-secondary": profile.secondary } as React.CSSProperties}
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.14, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="gate-index">0{index + 1} / 0{keys.length}</div>
              <div className="gate-copy-top">{getText(profile.eyebrow, lang)}</div>
              <div className="gate-visual">
                <span className="hud-ring"><Icon size={34} /></span>
                <span className="gate-code">{profile.code}</span>
              </div>
              <div className="gate-content">
                <div className="gate-logo">
                  julio<span>{key}</span><small>/&gt;</small>
                </div>
                <p className="gate-role">{getText(profile.role, lang)}</p>
                <h2>{getText(profile.tagline, lang)}</h2>
                <p>{getText(profile.intro, lang)}</p>
                <Link href={`/${key}`} className="gate-link">
                  {key === "qa" ? getText(ui.common.exploreQA, lang) : getText(ui.common.exploreProjects, lang)} <ArrowUpRight size={17} />
                </Link>
              </div>
              <div className="gate-corners" aria-hidden="true" />
            </motion.article>
          );
        })}
      </section>

      <footer className="landing-footer">
        <span>© 2026 JULIO RISPOLI</span>
        <span>QA TESTER // FULL STACK</span>
      </footer>
    </main>
  );
}

import styles from "@/styles/Footer.module.css";
import Image from "next/image";
import {  Zap } from "lucide-react";


const footerLinks = [
  {
    title: "Company",
    links: ["About", "Pricing", "Contact"],
  },

  {
    title: "Features",
    links: [
      "AI Content Generation",
      "Viral Hook Generator",
      "LinkedIn Post Writer",
      "Brand Voice AI",
    ],
  },

  {
    title: "Use Cases",
    links: [
      "Creators",
      "Marketing Teams",
      "Personal Branding",
      "Startups",
    ],
  },

  {
    title: "Resources",
    links: [
      "Blog",
      "Templates",
      "Community",
      "Integrations",
    ],
  },
];
export const Footer=()=> {
  return (
    <section className={styles.wrapper}>
      <div className={`${styles.container} container p-0`}>
        <div className={styles.ctaCard}>
          <div className={styles.dots} />

          <div className={styles.ctaContent}>
            <h2 data-aos="fade-left">Ready to Create High-Performing Content with AI?</h2>
            <p data-aos="fade-left" data-aos-delay="200">
             Generate captions, viral hooks, LinkedIn posts, and marketing content faster using AI-powered workflows built for modern creators and brands.
            </p>

            <a href="#" className={styles.ctaButton} data-aos="fade-left" data-aos-delay="300">
             Start Creating Free
            </a>
          </div>

          <div className={styles.previewArea}>
            <div className={styles.scriptCard} data-aos="fade-up">
              <span>AI Content Workflow</span>
              <p>
              Turn ideas, notes, and rough concepts into high-performing content optimized for social media, branding, and audience growth.
              </p>
            </div>

            <div className={styles.videoCard}>
              <div className={styles.person}>
                <div className={styles.face} data-aos="fade-up">
                  <div className={styles.hair} data-aos="fade-right" />
                  <div className={styles.head} data-aos="fade-down" />
                  <div className={styles.body} data-aos="fade-up" />
                </div>
              </div>

              <div className={styles.languagePills}>
                <span>🇺🇸</span>
                <span>🇩🇪</span>
                <small>00:4</small>
              </div>
            </div>

            <div className={styles.timeline} data-aos="fade-up" data-aos-delay={parseInt("400")}>
              {Array.from({ length: 7 }).map((_, index) => (
                <div key={index} className={styles.thumb} style={{ left: `${(index / 6) * 100}%` }} data-aos="fade-up" data-aos-delay={parseInt("400") + index * 100}>
                  <div />
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <div className={styles.footerTop}>
            <div className={styles.brandColumn}>
              <a href="#" className={styles.logo}>
                <div className="logo-box">
                  <Image src="/assets/imgs/virexa-ai2.png"
                    alt="Virexa AI Logo"
                    width={50}
                    height={50}
                    className="logo-image"
                  />
                </div>
              VirexaAI  
              </a>

              <p>AI-Powered Content for Modern Creators.</p>

              <div className={styles.socials}>
                <a href="#" aria-label="LinkedIn">
                  in
                </a>
                <a href="#" aria-label="Instagram">
                  ◎
                </a>
                <a href="#" aria-label="Facebook">
                  f
                </a>
              </div>
            </div>

            <div className={styles.linksGrid}>
              {footerLinks.map((group) => (
                <div key={group.title} className={styles.linkColumn}>
                  <h3>{group.title}</h3>

                  <ul>
                    {group.links.map((link) => (
                      <li key={link}>
                        <a href="#">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>© 2026 VirexaAI. All rights reserved</p>

            <div>
              <a href="#">Terms & conditions</a>
              <a href="#">Privacy policy</a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
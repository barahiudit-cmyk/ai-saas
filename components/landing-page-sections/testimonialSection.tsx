"use client";

import styles from "@/styles/TestimonialSection.module.css";

const logos = [
  "LinkedIn",
  "Notion",
  "Medium",
  "Product Hunt",
  "Behance",
  "Dribbble",
];

const testimonials = [
  {
    quote:
      "LuminaAI completely transformed how I create LinkedIn content. What used to take hours now takes minutes.",
    name: "Sarah Chen",
    role: "Content Strategist",
    avatar: "SC",
  },

  {
    quote:
      "The AI-generated hooks are incredibly effective. Engagement on my posts increased within the first week.",
    name: "Michael Ross",
    role: "Creator & Founder",
    avatar: "MR",
  },

  {
    quote:
      "Our marketing team now produces content 10x faster while maintaining quality and consistency.",
    name: "Daniel Kim",
    role: "Growth Marketer",
    avatar: "DK",
  },

  {
    quote:
      "The workflow feels seamless. From captions to LinkedIn posts, everything is optimized for performance.",
    name: "Emily Carter",
    role: "Social Media Manager",
    avatar: "EC",
  },

  {
    quote:
      "LuminaAI helped us scale content production without sacrificing our brand voice or content quality.",
    name: "James Walker",
    role: "Startup Founder",
    avatar: "JW",
  },

  {
    quote:
      "The platform feels like having a professional content team available anytime we need it.",
    name: "Olivia Brown",
    role: "Marketing Lead",
    avatar: "OB",
  },
];

export const TestimonialSection=() => {
  return (
    <section className={styles.testimonialSection}>
      <div className={ `${styles.container} container ` }>
        <div className={styles.header}>
          <h2 data-aos="fade-down" >Loved by Creators Worldwide</h2>
          <p data-aos="fade-up" data-aos-delay="100">
            See how creators, marketers, and modern brands are using AI-powered workflows to create high-performing content faster than ever.
          </p>
        </div>

        <div className={styles.logoMarquee} data-aos="fade-up" data-aos-delay="200">
          <div className={styles.logoTrack}>
            {[...logos, ...logos].map((logo, index) => (
              <span key={`${logo}-${index}`} className={styles.logo}>
                {logo}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.cardsWrapper} data-aos="fade-up" data-aos-delay="200" >
          <div className={`${styles.cardsTrack} ${styles.trackOne}`}>
            {[...testimonials, ...testimonials].map((item, index) => (
              <TestimonialCard key={`top-${index}`} {...item} />
            ))}
          </div>

          <div className={`${styles.cardsTrack} ${styles.trackTwo}`}>
            {[...testimonials.slice().reverse(), ...testimonials]
              .map((item, index) => (
                <TestimonialCard key={`bottom-${index}`} {...item} />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  quote,
  name,
  role,
  avatar,
}: {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}) {
  return (
    <article className={styles.card}>
      <p>{quote}</p>

      <div className={styles.cardFooter}>
        <div className={styles.author}>
          <div className={styles.avatar}>{avatar}</div>
          <div>
            <h4>{name}</h4>
            <span>{role}</span>
          </div>
        </div>

        <div className={styles.xIcon}>𝕏</div>
      </div>
    </article>
  );
}
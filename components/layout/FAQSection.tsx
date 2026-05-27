import styles from "@/styles/FAQSection.module.css";

const faqs = [
  {
    question: "Can I use LuminaAI for free?",
    answer:
      "Yes, you can start with our free plan and upgrade anytime to unlock advanced AI tools, premium templates, and unlimited content generation.",
  },

  {
    question: "What type of content can I generate?",
    answer:
      "LuminaAI helps you create captions, viral hooks, LinkedIn posts, marketing copy, creator content, and platform-specific social media content.",
  },

  {
    question: "Can I customize the AI writing style?",
    answer:
      "Yes, you can adjust tone, style, and brand voice to generate content that matches your audience and personal identity.",
  },

  {
    question: "Which platforms does LuminaAI support?",
    answer:
      "Our platform supports content generation for LinkedIn, Instagram, Twitter/X, YouTube, blogs, ads, and modern creator workflows.",
  },

  {
    question: "Is my content secure and private?",
    answer:
      "Absolutely. Your generated content and personal data are securely processed using industry-standard security practices.",
  },

  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes, you can upgrade, downgrade, or cancel your subscription at any time without long-term commitments.",
  },
];

export const FAQSection = () => {
  return (
    <section className={styles.faqSection}>
      <div className={`${styles.container} container `}>
        <div className={styles.badge}>FAQ</div>

        <div className={styles.header}>
          <h2 data-aos="fade-up" data-aos-delay="100">Frequently Asked Questions</h2>
          
            <p data-aos="fade-down" data-aos-delay="200">
              Everything you need to know about LuminaAI and how it helps creators, marketers, and brands generate high-performing content with AI.
            </p>
            
        </div>

        <div className={styles.grid} data-aos="fade-up" data-aos-delay={parseInt("250") + faqs.length * 100}>
          {faqs.map((faq) => (
            <div className={styles.item} key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaBox} data-aos="fade-up" data-aos-delay="400">
          <div>
            <h3>Still have questions?</h3>
            <p>Need more details? Our team is here to help you get started with the right AI workflow for your content strategy.</p>
          </div>

          <a href="/contact" className={styles.ctaButton} data-aos="fade-up" data-aos-delay="450">
            Talk to Our Team
            <span>
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
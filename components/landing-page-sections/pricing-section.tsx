"use client";

import { useState } from "react";
import styles from "@/styles/PricingSection.module.css";



type BillingType = "monthly" | "yearly";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 19,
    yearlyPrice: 190,
    description:
      "Perfect for creators and individuals getting started with AI-powered content creation.",
    icon: "box",
    featured: false,
    features: [
      "50 AI generations per month",
      "Captions & hook generation",
      "Basic content templates",
      "LinkedIn post generation",
      "Content history access",
      "Email support",
    ],
  },
  {
    name: "Professional",
    monthlyPrice: 49,
    yearlyPrice: 490,
    description:
      "Built for creators, marketers, and growing brands that need consistent high-performing content.",
    icon: "award",
    featured: true,
    features: [
      "Unlimited AI generations",
      "Advanced viral hook generation",
      "Premium content templates",
      "Brand voice customization",
      "Multi-platform content support",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    monthlyPrice: 99,
    yearlyPrice: 990,
    description:
      "Advanced AI workflows and collaboration tools designed for teams, agencies, and businesses.",
    icon: "grid",
    featured: false,
    features: [
      "Team collaboration workspace",
      "Advanced analytics & insights",
      "Shared content libraries",
      "API access",
      "Custom AI workflows",
      "Dedicated support",
    ],
  },
];

export const PricingSection = () => {
  const [billing, setBilling] = useState<BillingType>("monthly");

  return (
    <section className={`${styles.pricingSection} bg-black`} id="pricing">
      <div className={styles.backgroundText} >PRICING</div>

      <div className={`${styles.container} container `}>
        <div className={styles.topBadge}>
          <BadgeIcon />
          <span>Pricing</span>
        </div>

        <div className={styles.header}>
          <div className={styles.title} data-aos="fade-up">
            <h2>Simple Pricing for Modern Creators</h2>
          </div>

          <div className={styles.toggle} data-aos="fade-up" data-aos-delay="100">
            <button
              className={billing === "monthly" ? styles.active : ""}
              onClick={() => setBilling("monthly")}
              type="button"
            >
              Monthly
            </button>
            <button 
              className={billing === "yearly" ? styles.active : ""}
              onClick={() => setBilling("yearly")}
              type="button"
            >
              Yearly
            </button>
          </div>

          <p data-aos="fade-up" className={styles.description}>
            Choose the perfect plan to generate high-performing content with AI-powered workflows built for creators, marketers, and growing brands.
          </p>
        </div>

        <div className={styles.cards} >
          {plans.map((plan) => {
            const price =
              billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;

            return (
              <div data-aos="fade-up" data-aos-delay={parseInt("300") + plans.length * 100}
                key={plan.name}
                className={`${styles.card} ${plan.featured ? styles.featuredCard : ""
                  }`}
                    >
                <div className={styles.cardHeader}>
                  <div
                    className={`${styles.iconBox} ${plan.featured ? styles.featuredIcon : ""
                      }`}
                  >
                    <PlanIcon type={plan.icon} />
                  </div>

                  <div className={styles.price}>
                    <span>${price}</span>
                    <small>
                      / Per {billing === "monthly" ? "Month" : "Year"}
                    </small>
                  </div>
                </div>

                <div className={styles.planInfo}>
                  <h3>{plan.name}</h3>
                  <p>{plan.description}</p>
                </div>

                <div className={styles.featurePanel}>
                  <a
                    href="#"
                    className={`${styles.cta} ${plan.featured ? styles.featuredCta : ""
                      }`}
                  >
                    Start Creating
                    <ArrowIcon />
                  </a>

                  <h4>Features:</h4>

                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <CheckIcon />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.viewMoreWrapper}>
          <a href="#" className={styles.viewMore} data-aos="fade-up">
            Compare Plans
          </a>
        </div>
      </div>
    </section>
  );
}

function BadgeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="5" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="5" cy="12" r="1.6" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="5" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M10 6h9M10 12h9M10 18h9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PlanIcon({ type }: { type: string }) {
  if (type === "award") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="9"
          r="4"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M9.5 13.2L7.8 20l4.2-2.4 4.2 2.4-1.7-6.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9" r="1.5" fill="currentColor" />
      </svg>
    );
  }

  if (type === "grid") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="4"
          y="10"
          width="6"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <rect
          x="10"
          y="4"
          width="6"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <rect
          x="14"
          y="12"
          width="6"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3.5L20 8l-8 4.5L4 8l8-4.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M4 8v8l8 4.5 8-4.5V8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M12 12.5v8M8 10.2l8-4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 12.4l3.5 3.5L18 7.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
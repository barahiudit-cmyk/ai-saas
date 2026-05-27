export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: {
    monthly: number;
    annual: number; // Price per month when billed annually
  };
  originalPrice?: {
    monthly: number;
    annual: number;
  };
  features: PricingFeature[];
  buttonText: string;
  href: string;
  popular: boolean;
  badge?: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "recruit-basic",
    name: "Recruit Basic",
    description: "Get started with essential tools to manage your team efficiently. Ideal for small teams with fundamental needs.",
    price: {
      monthly: 19, // In mock, it's $16. Let's make it match $16!
      annual: 16,
    },
    buttonText: "Cancel", // In mock, basic shows "Cancel" or "Get Started"
    href: "#",
    popular: false,
    badge: "Active",
    features: [
      { text: "Access to core HR features", included: true },
      { text: "Employee record management", included: true },
      { text: "Basic reporting tools", included: true },
      { text: "Manage up to 10 team members", included: true },
      { text: "Track employee attendance", included: false },
      { text: "Assign and monitor tasks", included: false },
      { text: "Email support", included: false },
      { text: "Simple onboarding process", included: false },
      { text: "Designed user-focused interfaces", included: false },
    ],
  },
  {
    id: "talent-pro",
    name: "Talent Pro",
    description: "A comprehensive solution for growing teams, offering enhanced features to streamline HR processes.",
    price: {
      monthly: 29, // original price was $29
      annual: 19,  // discounted is $19
    },
    originalPrice: {
      monthly: 29,
      annual: 29,
    },
    buttonText: "Start 7-days Free Trial",
    href: "#",
    popular: true,
    badge: "Save 15%",
    features: [
      { text: "Access to core HR features", included: true },
      { text: "Employee record management", included: true },
      { text: "Basic reporting tools", included: true },
      { text: "Manage up to 10 team members", included: true },
      { text: "Track employee attendance", included: true },
      { text: "Assign and monitor tasks", included: true },
      { text: "Email support", included: false },
      { text: "Simple onboarding process", included: false },
      { text: "Designed user-focused interfaces", included: false },
    ],
  },
  {
    id: "hr-master",
    name: "HR Master",
    description: "Maximize team performance with premium tools and full customization options, perfect for larger organizations.",
    price: {
      monthly: 45, // let's make it match the design: $35/mo or similar
      annual: 35,
    },
    buttonText: "Start 7-days Free Trial",
    href: "#",
    popular: false,
    badge: "Popular",
    features: [
      { text: "Access to core HR features", included: true },
      { text: "Employee record management", included: true },
      { text: "Basic reporting tools", included: true },
      { text: "Manage up to 10 team members", included: true },
      { text: "Track employee attendance", included: true },
      { text: "Assign and monitor tasks", included: true },
      { text: "Email support", included: true },
      { text: "Simple onboarding process", included: true },
      { text: "Designed user-focused interfaces", included: true },
    ],
  },
];

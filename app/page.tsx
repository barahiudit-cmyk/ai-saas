// src/app/page.tsx
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar } from '@/components/layout/navbar';
import { Hero } from '@/components/landing-page-sections/Hero-Section';
import { HowItWorks } from '@/components/landing-page-sections/How-It-WorkSection';
import { DashboardPreview } from '@/components/landing-page-sections/Dashboard-PreviewSection';
import { PricingSection } from '@/components/landing-page-sections/pricing-section';
import { TestimonialSection } from '@/components/landing-page-sections/testimonialSection';
import { FAQSection } from '@/components/landing-page-sections/FAQSection';
import {Footer} from '@/components/layout/Footer';
export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-white selection:text-black">
      <Navbar />
      <Hero />

      <HowItWorks />
      <DashboardPreview />
      <PricingSection />

      <TestimonialSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
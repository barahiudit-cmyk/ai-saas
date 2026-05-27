// src/app/page.tsx
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar } from '@/components/layout/navbar';
import { Hero } from '@/components/layout/Hero-Section';
import { HowItWorks } from '@/components/layout/How-It-WorkSection';
import { DashboardPreview } from '@/components/layout/Dashboard-PreviewSection';
import { PricingSection } from '@/components/layout/pricing-section';
import { TestimonialSection } from '@/components/layout/testimonialSection';
import { FAQSection } from '@/components/layout/FAQSection';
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
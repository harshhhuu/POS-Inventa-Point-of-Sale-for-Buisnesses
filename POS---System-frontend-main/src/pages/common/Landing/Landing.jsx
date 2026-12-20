import Header from "./Header";
import HeroSection from "./HeroSection";
import PricingCalculator from "./PricingCalculator";
import LiveDemoSection from "./LiveDemoSection";
import FAQSection from "./FAQSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import PricingSection from "./PricingSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import KeyFeaturesSection from "./KeyFeaturesSection";
import FeatureComparisonSection from "./FeatureComparisonSection";
import { useReveal } from "@/hooks/useReveal";
import { useLenis } from "@/hooks/useLenis";

function RevealBlock({ id, children }) {
  const { ref, isVisible } = useReveal();
  return (
    <div
      id={id}
      ref={ref}
      className={`reveal-section ${isVisible ? "is-visible" : ""}`}
    >
      {children}
    </div>
  );
}

function Landing() {
  useLenis();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <HeroSection />

        <RevealBlock id="features">
          <KeyFeaturesSection />
        </RevealBlock>

        <RevealBlock>
          <WhyChooseUsSection />
        </RevealBlock>

        <RevealBlock id="demo">
          <LiveDemoSection />
        </RevealBlock>

        <RevealBlock id="pricing">
          <PricingSection />
        </RevealBlock>

        <RevealBlock>
          <PricingCalculator />
        </RevealBlock>

        <RevealBlock>
          <FeatureComparisonSection />
        </RevealBlock>

        <RevealBlock id="faq">
          <FAQSection />
        </RevealBlock>

        <RevealBlock id="contact">
          <ContactSection />
        </RevealBlock>
      </main>

      <Footer />
    </div>
  );
}

export default Landing;

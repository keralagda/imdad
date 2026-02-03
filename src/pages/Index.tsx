import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TeamPhotos from '@/components/TeamPhotos';
import WhyTrust from '@/components/WhyTrust';
import Benefits from '@/components/Benefits';
import Calculator from '@/components/Calculator';
import Comparison from '@/components/Comparison';
import Pricing from '@/components/Pricing';
import Timeline from '@/components/Timeline';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ExitIntentPopup, ScrollPopup } from '@/components/Popups';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TeamPhotos />
        <WhyTrust />
        <Calculator />
        <Comparison />
        <Pricing />
        <Timeline />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
      <ExitIntentPopup />
      <ScrollPopup />
    </div>
  );
};

export default Index;

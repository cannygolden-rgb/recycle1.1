import Navbar from '@/components/Navbar';
import ScrollProgress from '@/components/ScrollProgress';
import HeroSection from '@/components/HeroSection';
import Ticker from '@/components/Ticker';
import AboutSection from '@/components/AboutSection';
import ProductsSection from '@/components/ProductsSection';
import PartnersSection from '@/components/PartnersSection';
import TeamSection from '@/components/TeamSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

import MorphSection from '@/components/MorphSection';

const ticker1 = ['Waste Segregation', 'Shredding Machines', 'Composting Systems', 'Sanitation Solutions', 'Waste Collection', 'Cleaning Equipment', 'Support & Utility'];
const ticker2 = ['Bio Mining', 'Trommel Screens', 'Material Recovery', 'Electric Vehicles', 'Baling Machines', 'Suction Jetting'];

const Index = () => (
  <>
    <ScrollProgress />
    <Navbar />
    <HeroSection />
    <MorphSection><Ticker items={ticker1} /></MorphSection>
    <div className="overflow-hidden">
      <MorphSection><AboutSection /></MorphSection>
      <MorphSection><Ticker items={ticker2} reverse /></MorphSection>
      <MorphSection><ProductsSection /></MorphSection>
      <MorphSection><PartnersSection /></MorphSection>
      <MorphSection><TeamSection /></MorphSection>
      <MorphSection><ContactSection /></MorphSection>
    </div>
    <Footer />
  </>
);

export default Index;

import Header from '@/components/krugers/Header';
import Hero from '@/components/krugers/Hero';
import Highlights from '@/components/krugers/Highlights';
import FeaturedProjects from '@/components/krugers/FeaturedProjects';
import Services from '@/components/krugers/Services';
import About from '@/components/krugers/About';
import Portfolio from '@/components/krugers/Portfolio';
import CTABanner from '@/components/krugers/CTABanner';
import Contact from '@/components/krugers/Contact';
import Footer from '@/components/krugers/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Highlights />
        <FeaturedProjects />
        <Services />
        <About />
        <CTABanner />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
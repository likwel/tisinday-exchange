
import Header from '../components/landing/Header';
import Footer from '../components/landing/Footer';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import ExchangePreview from '../components/landing/ExchangePreview';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 w-full overflow-x-hidden">
      <Header />
      <main className="w-full overflow-x-hidden">
        <Hero />
        <Features />
        <HowItWorks />
        <ExchangePreview />
      </main>
      <Footer />
    </div>
  );
}

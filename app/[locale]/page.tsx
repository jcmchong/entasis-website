import {setRequestLocale} from 'next-intl/server';
import Navbar from '@/app/components/Navbar';
import Hero from '@/app/sections/Hero';
import ServicesSection from '@/app/sections/ServicesSection';
import ProductsSection from '@/app/sections/ProductsSection';
import EstatesSection from '@/app/sections/EstatesSection';
import ProcessSection from '@/app/sections/ProcessSection';
import ConsultationSection from '@/app/sections/ConsultationSection';
import Footer from '@/app/components/Footer';
import MobileStickyBar from '@/app/components/MobileStickyBar';

export default async function HomePage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen w-full bg-bone">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <ProductsSection />
        <EstatesSection />
        <ProcessSection />
        <ConsultationSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}

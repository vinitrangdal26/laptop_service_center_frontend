import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import TrustedBrands from "@/components/TrustedBrands";
import ProductCards from "@/components/ProductCards";
import ProcessFlow from "@/components/ProcessFlow";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ServiceCards />
      <TrustedBrands />
      <ProductCards />
      <ProcessFlow />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
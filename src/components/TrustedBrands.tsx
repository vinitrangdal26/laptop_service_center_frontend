import { useState } from "react";
import dellLogo from "@/assets/brands/dell.png";
import hpLogo from "@/assets/brands/hp.png";
import lenovoLogo from "@/assets/brands/lenovo.png";
import asusLogo from "@/assets/brands/asus.png";
import acerLogo from "@/assets/brands/acer.png";
import appleLogo from "@/assets/brands/apple.png";
import msiLogo from "@/assets/brands/msi.png";
import samsungLogo from "@/assets/brands/samsung.png";
import miLogo from "@/assets/brands/mi.png";
import { url } from "inspector";

const brands = [
  { name: "Dell", logo: dellLogo },
  { name: "HP", logo: hpLogo },
  { name: "Lenovo", logo: lenovoLogo },
  { name: "ASUS", logo: asusLogo },
  { name: "Acer", logo: acerLogo },
  { name: "Apple", logo: appleLogo },
  { name: "MSI", logo: msiLogo },
  { name: "Samsung", logo: samsungLogo },
  { name: "Mi", logo: miLogo },
];

export function TrustedBrands() {
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate logos for smooth infinite scrolling
  const duplicatedBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-16 md:py-24 bg-background/50 backdrop-blur-sm overflow-hidden relative">
      {/* Subtle glow */}
      <div className="absolute inset-0 bg-brand-radial opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-12">
          <span className="bg-brand-gradient bg-clip-text text-transparent">Trusted Brands</span> We Service
        </h2>

        <div className="relative">
          <div
            className={`flex gap-16 ${
              isPaused ? "" : "animate-scroll"
            }`}
            style={{
              width: "max-content",
            }}
            onMouseEnter={() => setIsPaused(false)}
            onMouseLeave={() => setIsPaused(false)}
            
          >
            {duplicatedBrands.map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex items-center justify-center opacity-60 hover:opacity-100 transition-all duration-300 hover:scale-110 flex-shrink-0"
                style={{ minWidth: "100px" }}
              >
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="h-12 md:h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 dark:invert"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Animation Style */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 3));
          }
        }

        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </section>
  );
}

export default TrustedBrands;

import dellLogo from "@/assets/brands/dell.png";
import hpLogo from "@/assets/brands/hp.png";
import lenovoLogo from "@/assets/brands/lenovo.png";
import asusLogo from "@/assets/brands/asus.png";
import acerLogo from "@/assets/brands/acer.png";
import appleLogo from "@/assets/brands/apple.png";
import msiLogo from "@/assets/brands/msi.png";
import samsungLogo from "@/assets/brands/samsung.png";
import miLogo from "@/assets/brands/mi.png";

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
  // Duplicate logos for a seamless infinite scroll effect
  const extendedBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-20 md:py-28 bg-gray-950/50 relative overflow-hidden">
      <div className="absolute inset-0 w-full h-full bg-grid-cyan-500/10 [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="gta-heading text-3xl md:text-5xl mb-12">
          BRANDS IN OUR <span className="text-cyan-400">NETWORK</span>
        </h2>

        <div 
          className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]"
        >
          <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
            {extendedBrands.map((brand, index) => (
              <li key={`${brand.name}-${index}`}>
                <img 
                  src={brand.logo} 
                  alt={`${brand.name} logo`} 
                  className="h-10 md:h-12 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:!opacity-100"
                />
              </li>
            ))}
          </ul>
          <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll" aria-hidden="true">
            {extendedBrands.map((brand, index) => (
              <li key={`clone-${brand.name}-${index}`}>
                <img 
                  src={brand.logo} 
                  alt={`${brand.name} logo`} 
                  className="h-10 md:h-12 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:!opacity-100"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default TrustedBrands;

import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background/95 backdrop-blur-xl border-t border-primary/20">
      {/* Gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-brand-gradient" />
      
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-brand-radial opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">
              <span className="text-white">Loyal</span>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Tech</span>
            </h3>
            <p className="text-foreground/60 mb-4">
              Your trusted partner for tech repair, refurbished devices, and trade-ins.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-foreground/60 hover:text-primary hover:scale-110 transition-all duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary hover:scale-110 transition-all duration-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-foreground/60 hover:text-secondary hover:scale-110 transition-all duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary hover:scale-110 transition-all duration-300">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="/services#laptop-repair" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Laptop Repair
                </a>
              </li>
              <li>
                <a href="/services#mobile-repair" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Mobile Repair
                </a>
              </li>
              <li>
                <a href="/services#data-recovery" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Data Recovery
                </a>
              </li>
              <li>
                <a href="/services#hardware-upgrades" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Hardware Upgrades
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Products</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products#laptops" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Refurbished Laptops
                </Link>
              </li>
              <li>
                <Link to="/products#mobile" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Mobile Devices
                </Link>
              </li>
              <li>
                <Link to="/products#accessories" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/trade-in" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Trade-In Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Warranty Info
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary transition-all duration-300">
                  Careers
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/60 text-sm">
            © {currentYear} Loyal-Tech — Premium Laptop Services. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-foreground/60 hover:text-primary transition-all duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-all duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-all duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
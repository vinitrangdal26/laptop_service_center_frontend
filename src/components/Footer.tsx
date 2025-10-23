import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-deep text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">TechRevive</h3>
            <p className="text-white/80 mb-4">
              Your trusted partner for tech repair, refurbished devices, and trade-ins.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="/services#laptop-repair" className="text-white/80 hover:text-white transition-colors">
                  Laptop Repair
                </a>
              </li>
              <li>
                <a href="/services#mobile-repair" className="text-white/80 hover:text-white transition-colors">
                  Mobile Repair
                </a>
              </li>
              <li>
                <a href="/services#data-recovery" className="text-white/80 hover:text-white transition-colors">
                  Data Recovery
                </a>
              </li>
              <li>
                <a href="/services#hardware-upgrades" className="text-white/80 hover:text-white transition-colors">
                  Hardware Upgrades
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products#laptops" className="text-white/80 hover:text-white transition-colors">
                  Refurbished Laptops
                </Link>
              </li>
              <li>
                <Link to="/products#mobile" className="text-white/80 hover:text-white transition-colors">
                  Mobile Devices
                </Link>
              </li>
              <li>
                <Link to="/products#accessories" className="text-white/80 hover:text-white transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/trade-in" className="text-white/80 hover:text-white transition-colors">
                  Trade-In Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Contact */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-white/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Warranty Info
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © {currentYear} TechRevive. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
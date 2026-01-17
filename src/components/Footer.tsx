import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, LucideIcon } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const SocialLink = ({ Icon, href }: { Icon: LucideIcon, href: string }) => (
    <a href={href} className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
      <Icon className="h-6 w-6" />
    </a>
  );

  const FooterLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
    <li>
      <Link to={to} className="text-gray-400 hover:text-fuchsia-500 transition-colors duration-300 text-sm tracking-wider">
        {children}
      </Link>
    </li>
  );

  return (
    <footer className="glass-card mx-4 my-8 border-t-2 border-fuchsia-500/30 shadow-2xl shadow-fuchsia-500/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12 text-white">
          
          {/* Logo and Socials */}
          <div className="lg:col-span-2">
            <h3 className="gta-heading text-4xl mb-4">
              LOYAL-TECH
            </h3>
            <p className="text-gray-400 mb-6 max-w-sm text-sm leading-relaxed">
              Your one-stop shop for elite tech services and premium refurbished gear. We're not just fixing devices; we're upgrading your digital life.
            </p>
            <div className="flex gap-5">
              <SocialLink Icon={Twitter} href="#" />
              <SocialLink Icon={Instagram} href="#" />
              <SocialLink Icon={Facebook} href="#" />
              <SocialLink Icon={Linkedin} href="#" />
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="gta-heading text-lg mb-4 border-b-2 border-cyan-400/50 pb-2 inline-block">Services</h4>
            <ul className="space-y-3">
              <FooterLink to="/services#laptop-repair">Laptop Repair</FooterLink>
              <FooterLink to="/services#mobile-repair">Mobile Repair</FooterLink>
              <FooterLink to="/services#data-recovery">Data Recovery</FooterLink>
              <FooterLink to="/services#hardware-upgrades">Upgrades</FooterLink>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="gta-heading text-lg mb-4 border-b-2 border-cyan-400/50 pb-2 inline-block">Products</h4>
            <ul className="space-y-3">
              <FooterLink to="/products#laptops">Laptops</FooterLink>
              <FooterLink to="/products#mobile">Mobiles</FooterLink>
              <FooterLink to="/products#accessories">Accessories</FooterLink>
              <FooterLink to="/trade-in">Trade-In</FooterLink>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="gta-heading text-lg mb-4 border-b-2 border-cyan-400/50 pb-2 inline-block">Company</h4>
            <ul className="space-y-3">
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
              <FooterLink to="#">Careers</FooterLink>
              <FooterLink to="#">Press Kit</FooterLink>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs tracking-widest uppercase">
            © {currentYear} LOYAL-TECH. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-4 text-xs tracking-widest uppercase">
            <Link to="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Privacy</Link>
            <span className="text-gray-600">|</span>
            <Link to="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
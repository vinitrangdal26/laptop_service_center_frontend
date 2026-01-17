import { Link } from "react-router-dom";
import { Wrench, Smartphone, RefreshCcw, Sparkles } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Laptop Repair",
    description: "High-octane repairs for all laptop brands. Same-day service available for most issues.",
    link: "/services#laptop-repair",
  },
  {
    icon: Smartphone,
    title: "Mobile Repair",
    description: "Screen replacements, battery upgrades, and diagnostics with cinematic speed.",
    link: "/services#mobile-repair",
  },
  {
    icon: RefreshCcw,
    title: "Trade-In Program",
    description: "Get instant, fair-value cash for your old devices. A seamless, no-hassle process.",
    link: "/trade-in",
  },
  {
    icon: Sparkles,
    title: "Refurbished Sales",
    description: "Certified pre-owned laptops and phones with a full warranty and a new lease on life.",
    link: "/products",
  },
];

const ServiceCards = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-950/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="gta-heading text-4xl md:text-6xl text-white mb-4">
            OUR CORE SERVICES
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto font-sans">
            Professional tech solutions, executed with precision and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link
              key={index}
              to={service.link}
              className="group glass-card p-6 rounded-lg hover:-translate-y-2 transition-transform duration-300 hover:shadow-glow"
            >
              <div className="flex flex-col items-start h-full">
                <div className="w-12 h-12 rounded-md bg-gradient-to-r from-fuchsia-500 to-cyan-400 flex items-center justify-center mb-4 shadow-lg group-hover:shadow-glow transition-shadow duration-300">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="gta-heading text-xl text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm mb-4 flex-grow font-sans">
                  {service.description}
                </p>
                <span className="gta-heading text-sm text-cyan-400 group-hover:text-white transition-colors duration-300">
                  Learn More &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
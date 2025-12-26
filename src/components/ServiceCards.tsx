import { Link } from "react-router-dom";
import { Wrench, Smartphone, RefreshCcw, Sparkles } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Laptop Repair",
    description: "Fast, reliable repairs for all laptop brands. Same-day service available.",
    link: "/services#laptop-repair",
  },
  {
    icon: Smartphone,
    title: "Mobile Repair",
    description: "Screen replacements, battery upgrades, and diagnostics for all devices.",
    link: "/services#mobile-repair",
  },
  {
    icon: RefreshCcw,
    title: "Trade-In Program",
    description: "Get instant cash for your old devices. Fair prices, quick process.",
    link: "/trade-in",
  },
  {
    icon: Sparkles,
    title: "Refurbished Sales",
    description: "Certified pre-owned laptops and phones with warranty included.",
    link: "/products",
  },
];

const ServiceCards = () => {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-brand-radial opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional tech solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link
              key={index}
              to={service.link}
              className="group bg-card/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/20 hover:border-primary/50 hover:bg-card/70 hover:shadow-glow-sm hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center mb-4 group-hover:shadow-glow-sm transition-all duration-300">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">
                  {service.description}
                </p>
                <span className="text-primary font-medium text-sm group-hover:text-secondary transition-colors duration-300">
                  Learn More →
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
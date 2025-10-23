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
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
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
              className="group bg-card p-6 rounded-lg border border-border hover:bg-card-hover hover-lift"
            >
              <div className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">
                  {service.description}
                </p>
                <span className="text-primary font-medium text-sm group-hover:underline">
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
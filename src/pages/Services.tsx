import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Wrench, Monitor, HardDrive, Cpu } from "lucide-react";

const services = [
  {
    id: "laptop-repair",
    icon: Wrench,
    title: "Laptop Repair",
    description: "Complete laptop diagnostics and repair services for all major brands.",
    details: [
      "Screen replacement and repair",
      "Keyboard and trackpad fixes",
      "Battery replacement",
      "Motherboard diagnostics",
      "Liquid damage recovery",
      "Same-day service available",
    ],
    pricing: "Starting at $49",
  },
  {
    id: "screen-replacement",
    icon: Monitor,
    title: "Screen Replacement",
    description: "High-quality screen replacements with OEM and aftermarket options.",
    details: [
      "LCD and LED screen repair",
      "Touch screen calibration",
      "Broken glass replacement",
      "Brightness and color issues",
      "Original quality displays",
      "90-day warranty included",
    ],
    pricing: "Starting at $99",
  },
  {
    id: "data-recovery",
    icon: HardDrive,
    title: "Data Recovery",
    description: "Professional data recovery from failed drives and devices.",
    details: [
      "Hard drive recovery",
      "SSD data retrieval",
      "Deleted file recovery",
      "Corrupted storage repair",
      "Emergency service available",
      "Free diagnostics",
    ],
    pricing: "Starting at $199",
  },
  {
    id: "hardware-upgrades",
    icon: Cpu,
    title: "Hardware Upgrades",
    description: "Boost your device performance with hardware upgrades.",
    details: [
      "RAM upgrades",
      "SSD installation",
      "Graphics card upgrades",
      "Cooling system improvements",
      "Performance optimization",
      "Installation and testing",
    ],
    pricing: "Starting at $39 + parts",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="py-20 md:py-32 bg-gradient-to-b from-vanilla to-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Expert repair services with certified technicians and quality parts
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 items-center scroll-mt-20`}
              >
                <div className="flex-1">
                  <div className="inline-flex w-16 h-16 rounded-xl bg-primary/10 items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-6">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                        <span className="text-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-6">
                    <span className="text-2xl font-bold font-mono text-primary">
                      {service.pricing}
                    </span>
                    <Button asChild>
                      <Link to="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>

                <div className="flex-1 w-full">
                  <div className="bg-gradient-to-br from-primary/5 to-primary-accent/5 rounded-2xl p-8 lg:p-12 border border-primary/10">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary-accent/20 rounded-lg flex items-center justify-center">
                      <service.icon className="h-24 w-24 text-primary/40" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-vanilla">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Book your service online or visit our store for immediate assistance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/contact">Schedule Repair</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Award, Users, Clock, Shield } from "lucide-react";

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Customers" },
  { icon: Award, value: "15", label: "Years Experience" },
  { icon: Clock, value: "Same Day", label: "Repair Service" },
  { icon: Shield, value: "90 Days", label: "Warranty" },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="py-20 md:py-32 bg-gradient-to-b from-vanilla to-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6">
            About TechRevive
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Your trusted partner in tech repair and refurbishment since 2009
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-vanilla">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8 text-center">
            Our Story
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Founded in 2009, TechRevive started as a small laptop repair shop with a simple mission: 
              provide honest, affordable tech services that everyday people can trust. What began as a 
              one-person operation has grown into a team of certified technicians serving thousands of 
              customers across the region.
            </p>
            <p>
              We believe technology should be accessible to everyone. That's why we expanded beyond repairs 
              to offer certified refurbished devices and fair trade-in programs. Every device that comes 
              through our doors receives the same attention to detail and quality standards we'd expect 
              for our own family.
            </p>
            <p>
              Today, TechRevive is proud to be a leader in sustainable tech solutions. By repairing what 
              can be fixed and giving pre-owned devices a second life, we're reducing e-waste while helping 
              customers save money. Our commitment to transparency, quality, and customer satisfaction 
              remains as strong as day one.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">Transparency</h3>
              <p className="text-muted-foreground">
                Clear pricing, honest diagnostics, and no hidden fees. You'll always know what you're 
                paying for and why.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">Quality</h3>
              <p className="text-muted-foreground">
                We use certified parts, thorough testing processes, and stand behind our work with 
                comprehensive warranties.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">Sustainability</h3>
              <p className="text-muted-foreground">
                Reducing e-waste through repair and refurbishment. Every device saved from the landfill 
                makes a difference.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">Customer First</h3>
              <p className="text-muted-foreground">
                Your satisfaction is our success. From first contact to final handoff, we're here to 
                help every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
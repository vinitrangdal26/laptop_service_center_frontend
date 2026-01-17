import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { DollarSign, Package, Zap, ArrowRight, Check } from "lucide-react";

const steps = [
    { icon: Package, title: "Submit Your Gear", description: "Fill out the form with your device details. The more info, the better the quote." },
    { icon: DollarSign, title: "Get Your Quote", description: "Our team assesses the value and sends you a competitive, no-obligation offer." },
    { icon: Zap, title: "Get Paid Fast", description: "Ship your device to us (we cover it!) and get paid via cash or store credit." },
];

const acceptedItems = {
    "Laptops": ["All major brands (Dell, HP, Apple, etc.)", "Working or non-working", "Must be less than 8 years old"],
    "Mobile Devices": ["Smartphones and tablets", "Unlocked or carrier devices", "Must power on for evaluation"],
}

const TradeIn = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("QUOTE REQUEST RECEIVED.", {
        description: "Our acquisitions team will contact you within 24 hours.",
        style: {
          background: '#111827',
          color: '#f0abfc',
          border: '1px solid #a21caf',
        }
      });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navigation />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 text-center overflow-hidden">
          <div className="absolute inset-0 bg-grid-cyan-500/10 [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/80 to-transparent"></div>
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h1 className="gta-heading text-5xl md:text-7xl mb-4">
              TRADE-IN <span className="text-cyan-400">YOUR GEAR</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto">
              Turn your old tech into cash or credit. Fair prices, fast process, no hassle.
            </p>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-16 -mt-16 relative z-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step) => (
                        <div key={step.title} className="glass-card p-8 border-white/10 text-center">
                            <div className="flex justify-center mb-6">
                                <div className="w-20 h-20 rounded-full bg-gray-900/80 flex items-center justify-center border-2 border-cyan-400/50">
                                    <step.icon className="h-8 w-8 text-cyan-400" />
                                </div>
                            </div>
                            <h3 className="gta-heading text-2xl text-cyan-400 mb-3">{step.title}</h3>
                            <p className="text-gray-400 font-light">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Form Section */}
        <section className="py-20 md:py-28">
            <div className="max-w-4xl mx-auto px-4">
                <div className="glass-card p-8 md:p-12 border-fuchsia-500/30">
                    <h2 className="gta-heading text-3xl md:text-4xl text-center text-white mb-8">
                        GET YOUR <span className="text-fuchsia-500">INSTANT QUOTE</span>
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="device-type" className="gta-heading text-sm text-gray-400">Device Type</Label>
                                <Select required>
                                    <SelectTrigger id="device-type" className="contact-input"><SelectValue placeholder="Select..." /></SelectTrigger>
                                    <SelectContent><SelectItem value="laptop">Laptop</SelectItem><SelectItem value="phone">Smartphone</SelectItem><SelectItem value="tablet">Tablet</SelectItem></SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="condition" className="gta-heading text-sm text-gray-400">Condition</Label>
                                <Select required>
                                    <SelectTrigger id="condition" className="contact-input"><SelectValue placeholder="Select..." /></SelectTrigger>
                                    <SelectContent><SelectItem value="excellent">Excellent</SelectItem><SelectItem value="good">Good</SelectItem><SelectItem value="fair">Fair</SelectItem><SelectItem value="poor">Poor</SelectItem></SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="brand" className="gta-heading text-sm text-gray-400">Brand</Label>
                                <Input id="brand" required className="contact-input" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="model" className="gta-heading text-sm text-gray-400">Model</Label>
                                <Input id="model" required className="contact-input" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description" className="gta-heading text-sm text-gray-400">Additional Details</Label>
                            <Textarea id="description" rows={4} className="contact-input" placeholder="Any upgrades, damages, or included accessories..." />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name" className="gta-heading text-sm text-gray-400">Your Name</Label>
                                <Input id="name" required className="contact-input" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email" className="gta-heading text-sm text-gray-400">Your Email</Label>
                                <Input id="email" type="email" required className="contact-input" />
                            </div>
                        </div>
                        <Button type="submit" size="lg" className="w-full group bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold text-lg rounded-lg h-14 px-8 transition-all duration-300 shadow-[0_0_15px_rgba(217,70,239,0.5)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)]">
                            SUBMIT FOR QUOTE
                            <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </form>
                </div>
            </div>
        </section>

        {/* Accepted Items Section */}
        <section className="py-20 md:py-28 bg-gray-950/50">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="gta-heading text-4xl md:text-5xl text-center mb-12">
                    WHAT WE <span className="text-cyan-400">ACCEPT</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {Object.entries(acceptedItems).map(([title, details]) => (
                        <div key={title} className="glass-card p-8 border-cyan-400/30">
                            <h3 className="gta-heading text-3xl text-cyan-400 mb-6">{title}</h3>
                            <ul className="space-y-4">
                                {details.map((detail, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <Check className="h-5 w-5 text-fuchsia-500 flex-shrink-0" />
                                        <span className="text-gray-300 font-light">{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TradeIn;
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, LucideIcon, ArrowRight } from "lucide-react";

const ContactInfoItem = ({ icon: Icon, title, children }: { icon: LucideIcon, title: string, children: React.ReactNode }) => (
    <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-gray-900/80 border border-cyan-400/30 flex items-center justify-center flex-shrink-0">
            <Icon className="h-6 w-6 text-cyan-400" />
        </div>
        <div>
            <h3 className="gta-heading text-lg text-cyan-400 mb-1">{title}</h3>
            <div className="text-gray-400 font-light">{children}</div>
        </div>
    </div>
);


const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("MESSAGE INTERCEPTED.", {
        description: "Our team will decrypt and respond within 24 hours.",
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
          <div className="absolute inset-0 bg-grid-fuchsia-500/10 [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/80 to-transparent"></div>
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h1 className="gta-heading text-5xl md:text-7xl mb-4">
              GET IN <span className="text-fuchsia-500">TOUCH</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto">
              Have questions? Need a repair? Drop us a line. We're always listening.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 -mt-16 relative z-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="glass-card p-8 border-white/10 space-y-6">
                            <ContactInfoItem icon={MapPin} title="Our HQ">
                                <p>123 Tech Noir Ave<br />Vice City, CA 94103</p>
                            </ContactInfoItem>
                            <ContactInfoItem icon={Phone} title="Hotline">
                                <p>(555) 123-4567</p>
                            </ContactInfoItem>
                            <ContactInfoItem icon={Mail} title="Encrypted Email">
                                <p>support@loyal-tech.com</p>
                            </ContactInfoItem>
                            <ContactInfoItem icon={Clock} title="Operating Hours">
                                <p>Mon-Fri: 9am - 7pm<br/>Sat: 10am - 5pm</p>
                            </ContactInfoItem>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 glass-card p-8 md:p-12 border-white/10">
                        <h2 className="gta-heading text-3xl md:text-4xl text-white mb-8">
                            SEND A <span className="text-cyan-400">SECURE MESSAGE</span>
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="gta-heading text-sm text-gray-400">Full Name</Label>
                                    <Input id="name" required className="contact-input" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="gta-heading text-sm text-gray-400">Email Address</Label>
                                    <Input id="email" type="email" required className="contact-input" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subject" className="gta-heading text-sm text-gray-400">Subject</Label>
                                <Input id="subject" required className="contact-input" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message" className="gta-heading text-sm text-gray-400">Your Message</Label>
                                <Textarea id="message" required rows={5} className="contact-input" />
                            </div>
                            <Button type="submit" size="lg" className="w-full group bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold text-lg rounded-lg h-14 px-8 transition-all duration-300 shadow-[0_0_15px_rgba(217,70,239,0.5)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)]">
                                TRANSMIT MESSAGE
                                <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
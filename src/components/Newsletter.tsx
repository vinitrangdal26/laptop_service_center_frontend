import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Mail, ArrowRight } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.success("WELCOME TO THE INNER CIRCLE.", {
        description: "Keep an eye on your inbox for exclusive intel.",
        style: {
          background: '#111827',
          color: '#f0abfc',
          border: '1px solid #a21caf',
        }
      });
      setEmail("");
    } else {
      toast.error("INVALID EMAIL FORMAT.", {
        description: "Please provide a valid email address to subscribe.",
        style: {
          background: '#111827',
          color: '#f43f5e',
          border: '1px solid #be123c',
        }
      });
    }
  };

  return (
    <section className="py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4">
        <div className="glass-card border-cyan-400/30 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute -top-1/2 -left-1/4 w-full h-[200%] bg-gradient-to-r from-fuchsia-500/10 via-transparent to-cyan-500/10 animate-[spin_20s_linear_infinite]" />
          <div className="relative z-10">
            <h2 className="gta-heading text-3xl md:text-5xl mb-3">
              JOIN THE <span className="text-cyan-400">UNDERGROUND</span>
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto font-light tracking-wide">
              Get exclusive access to classified deals, early drops, and insider tech secrets. We don't do spam, only high-value intel.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <div className="relative flex-grow">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                <Input
                  type="email"
                  placeholder="your-alias@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-gray-900/80 border-2 border-white/10 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 rounded-lg h-14 pl-12 pr-4 text-white placeholder:text-gray-500 transition-all duration-300"
                />
              </div>
              <Button type="submit" size="lg" className="group bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold text-lg rounded-lg h-14 px-8 transition-all duration-300 shadow-[0_0_15px_rgba(217,70,239,0.5)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)]">
                SUBSCRIBE
                <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
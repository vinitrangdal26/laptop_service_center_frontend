import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thanks for subscribing! Check your email for exclusive deals.");
      setEmail("");
    }
  };

  return (
    <section className="py-16 md:py-24 bg-vanilla">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
          Get Exclusive Deals
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Subscribe to receive special offers, repair tips, and new product arrivals
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-grow text-base"
          />
          <Button type="submit" size="lg" className="sm:w-auto">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
import { Star } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    image: testimonial1,
    name: "Sarah Johnson",
    role: "Small Business Owner",
    rating: 5,
    quote: "Loyal-Tech saved my business laptop in under 2 hours. Professional service and fair pricing!",
    service: "Laptop Repair",
  },
  {
    image: testimonial2,
    name: "Michael Chen",
    role: "Marketing Director",
    rating: 5,
    quote: "Bought a refurbished MacBook Pro and it's like new. Great warranty and customer support.",
    service: "Refurbished Purchase",
  },
  {
    image: testimonial3,
    name: "Emily Rodriguez",
    role: "Graduate Student",
    rating: 5,
    quote: "Trade-in process was seamless. Got a fair price for my old laptop and upgraded affordably.",
    service: "Trade-In",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-brand-radial opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Trusted by thousands of satisfied customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/20 hover:border-primary/50 hover:shadow-glow-sm hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/30"
                />
                <div>
                  <h4 className="font-semibold text-card-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-primary text-primary drop-shadow-glow"
                  />
                ))}
              </div>

              <p className="text-card-foreground italic mb-4">
                "{testimonial.quote}"
              </p>

              <div className="inline-block">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
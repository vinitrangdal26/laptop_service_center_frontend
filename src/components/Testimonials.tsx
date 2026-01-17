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
    quote: "Loyal Tech saved my business laptop in under 2 hours. Absolutely cinematic service and fair pricing!",
    service: "Laptop Repair",
  },
  {
    image: testimonial2,
    name: "Michael Chen",
    role: "Marketing Director",
    rating: 5,
    quote: "Bought a refurbished MacBook Pro and it's like new. The quality is insane for the price. Great warranty and support.",
    service: "Refurbished Purchase",
  },
  {
    image: testimonial3,
    name: "Emily Rodriguez",
    role: "Graduate Student",
    rating: 5,
    quote: "The trade-in process was seamless and fast. Got a great price for my old laptop and upgraded without breaking the bank.",
    service: "Trade-In",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-950/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="gta-heading text-4xl md:text-6xl text-white mb-4">
            CLIENT TESTIMONIALS
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto font-sans">
            Trusted by thousands of satisfied customers across the city.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-lg flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 hover:shadow-glow"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-fuchsia-500/50"
                />
                <div>
                  <h4 className="gta-heading text-lg text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-white/60 font-sans">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-cyan-400 text-cyan-400"
                    style={{ filter: 'drop-shadow(0 0 5px hsl(var(--secondary)))' }}
                  />
                ))}
              </div>

              <p className="text-white/80 italic mb-4 font-sans flex-grow">
                "{testimonial.quote}"
              </p>

              <div className="mt-auto">
                <span className="gta-heading text-xs bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-white px-3 py-1 rounded-full shadow-lg">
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
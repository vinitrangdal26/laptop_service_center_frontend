import { Calendar, Wrench, CreditCard, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Calendar,
    number: "1",
    title: "Book Online",
    description: "Schedule your repair or browse our refurbished inventory online.",
  },
  {
    icon: Wrench,
    number: "2",
    title: "Expert Service",
    description: "Our certified technicians diagnose and fix your device with care.",
  },
  {
    icon: CreditCard,
    number: "3",
    title: "Fair Pricing",
    description: "Transparent quotes with no hidden fees. Pay only when satisfied.",
  },
  {
    icon: CheckCircle,
    number: "4",
    title: "Warranty Included",
    description: "90-day warranty on all repairs and refurbished devices.",
  },
];

const ProcessFlow = () => {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-brand-radial-center opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Simple process, exceptional results
          </p>
        </div>

        <div className="relative">
          {/* Desktop connecting line with gradient */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent -translate-y-1/2 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Mobile connecting line */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute left-8 top-20 w-0.5 h-full bg-gradient-to-b from-primary to-secondary -z-10" />
                )}

                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6 perspective-1000">
                    <div className="w-16 h-16 rounded-full bg-brand-gradient flex items-center justify-center mb-2 
                      transform-gpu transition-all duration-500 ease-out
                      group-hover:scale-110 group-hover:shadow-glow
                      animate-in fade-in slide-in-from-bottom-4">
                      <step.icon className="h-8 w-8 text-white 
                        group-hover:scale-125 transition-transform duration-300" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-secondary 
                      flex items-center justify-center text-white font-bold text-sm
                      transform-gpu transition-all duration-300
                      group-hover:scale-125 group-hover:rotate-12 group-hover:shadow-glow-pink">
                      {step.number}
                    </div>
                  </div>

                  <div className="transform-gpu transition-all duration-300 group-hover:-translate-y-2">
                    <h3 className="text-xl font-semibold text-foreground mb-3 
                      group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {step.description}
                    </p>
                  </div>

                  {/* Glow on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 
                    transition-opacity duration-300 pointer-events-none -z-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 
                      rounded-2xl blur-xl transform scale-110"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;
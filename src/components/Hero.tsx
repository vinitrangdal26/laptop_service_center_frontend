import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 bg-background">
        {/* Radial gradient glow effect */}
        <div className="absolute inset-0 bg-brand-radial-center animate-glow-pulse opacity-40" />
        
        {/* Floating gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid overlay for tech feel */}
      <div className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(168,85,247,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center py-20">
        <div className="animate-fade-up">
          {/* Subtitle */}
          <p className="text-primary text-sm md:text-base font-semibold tracking-wider uppercase mb-4 animate-fade-down">
            Welcome to the Future
          </p>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 text-balance">
            <span className="text-white">Premium Tech Services</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-glow-pulse">
              Loyal-Tech Excellence
            </span>
          </h1>
          
          {/* Description */}
          <p className="text-lg md:text-xl lg:text-2xl text-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Expert repair, certified refurbished devices, and instant trade-ins.
            <br className="hidden md:block" />
            Where quality meets innovation.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              asChild 
              size="lg" 
              className="text-lg px-10 py-7 bg-brand-gradient hover:shadow-glow hover:scale-105 transition-all duration-300 border-0"
            >
              <Link to="/contact">Book a Service</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-10 py-7 bg-card/50 backdrop-blur-sm border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary hover:shadow-glow-sm hover:scale-105 transition-all duration-300"
            >
              <Link to="/products">Shop Refurbished</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-10 py-7 bg-card/50 backdrop-blur-sm border-secondary/50 text-foreground hover:bg-secondary/10 hover:border-secondary hover:shadow-glow-pink hover:scale-105 transition-all duration-300"
            >
              <Link to="/trade-in">Sell Your Device</Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
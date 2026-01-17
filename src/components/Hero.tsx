import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
      {/* --- LAYER 0: Animated 3D Background with Gradients --- */}
      <div className="absolute inset-0 z-0 bg-gray-950 overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-fuchsia-500/30 rounded-full filter blur-3xl animate-pulse -translate-y-1/2"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-400/30 rounded-full filter blur-3xl animate-pulse" style={{
          animation: 'float 8s ease-in-out infinite'
        }}></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-fuchsia-600/20 rounded-full filter blur-3xl -translate-x-1/2" style={{
          animation: 'float 10s ease-in-out infinite reverse'
        }}></div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid-cyan-500/[0.03] [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
        
        {/* Animated floating particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-50"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            ></div>
          ))}
        </div>

        {/* Neon lines effect */}
        <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.1 }}>
          <defs>
            <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#ec4899', stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 0.5 }} />
            </linearGradient>
          </defs>
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="url(#neonGradient)" strokeWidth="2" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="url(#neonGradient)" strokeWidth="2" />
        </svg>

        {/* Animated gradient background */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.1) 50%, rgba(236, 72, 153, 0.1) 100%)',
            backgroundSize: '400% 400%',
            animation: 'gradient-shift 15s ease infinite',
          }}
        ></div>

        {/* Radial glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-fuchsia-500 rounded-full filter blur-[100px] opacity-20" style={{
          animation: 'pulse 4s ease-in-out infinite'
        }}></div>
      </div>

      {/* Add keyframe animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(10px);
          }
        }
        
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
      
      {/* --- LAYER 1: Content --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center py-20">
        <div className="flex flex-col items-center">
          {/* Main Headline with Glitch Effect */}
          <div className="relative group gta-heading text-6xl md:text-8xl lg:text-9xl mb-6">
            <h1 className="relative text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-400 z-10">
              LOYAL TECH
            </h1>
            {/* RGB Split for glitch effect */}
            <h1 aria-hidden="true" className="absolute inset-0 text-red-600/80 mix-blend-screen animate-glitch-r group-hover:animate-none">
              LOYAL TECH
            </h1>
            <h1 aria-hidden="true" className="absolute inset-0 text-blue-600/80 mix-blend-screen animate-glitch-b group-hover:animate-none">
              LOYAL TECH
            </h1>
          </div>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto font-sans">
            Your one-stop destination for premium laptop services, certified pre-owned devices, and seamless trade-ins. Experience excellence, redefined.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              asChild 
              size="lg" 
              className="gta-heading text-lg px-8 py-6 bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-white hover:scale-105 transition-transform duration-300 border-0 shadow-glow"
            >
              <Link to="/contact">
                Book a Service <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="gta-heading text-lg px-8 py-6 glass-card text-white hover:bg-white/10 hover:scale-105 transition-all duration-300"
            >
              <Link to="/products">Shop Devices</Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/50 text-sm gta-heading">SCROLL</span>
          <ChevronDown className="w-6 h-6 text-white/50" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
import { useEffect, useState } from 'react';
// Ensure you have lucide-react installed: npm i lucide-react
import { Wrench, Laptop, Monitor, Battery, Cpu, HardDrive, Gauge, RefreshCw, Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

// Icons representing different services/features
const serviceIcons = [
  { Icon: Wrench, color: 'text-fuchsia-500' },
  { Icon: Laptop, color: 'text-cyan-400' },
  { Icon: Monitor, color: 'text-fuchsia-500' },
  { Icon: Battery, color: 'text-cyan-400' },
  { Icon: Cpu, color: 'text-fuchsia-500' },
  { Icon: HardDrive, color: 'text-cyan-400' },
  { Icon: Gauge, color: 'text-fuchsia-500' },
  { Icon: RefreshCw, color: 'text-cyan-400' },
];

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  // Glitch intensity increases near the end
  const glitchIntensity = progress > 85 ? 'high' : progress > 50 ? 'medium' : 'low';

  useEffect(() => {
    // Simulate loading progress with slight randomness for realism
    // Adjusted to make total loading time 1-2 seconds max
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Very fast increments for 1-2 second total
        const increment = prev < 30 ? Math.random() * 3 : prev < 80 ? Math.random() * 5 : Math.random() * 2;
        return Math.min(prev + increment, 100);
      });
    }, 25);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Hold at 100% briefly before exiting
      setTimeout(() => {
        setIsExiting(true);
        // Allow exit animation to finish before unmounting
        setTimeout(onLoadingComplete, 150);
      }, 150);
    }
  }, [progress, onLoadingComplete]);

  // Flavor text based on progress
  const getLoadingText = () => {
    if (progress < 20) return "Initializing Environment...";
    if (progress < 40) return "Loading Assets...";
    if (progress < 60) return "Establishing Secure Connection...";
    if (progress < 80) return "Optimizing Shaders...";
    if (progress < 98) return "Finalizing Setup...";
    return "WELCOME TO LOYAL TECH";
  };

  return (
    // Main Container - Note the exit animation involves scaling UP (zooming in)
    <div
      className={`fixed inset-0 z-[100] bg-gray-950 flex items-center justify-center overflow-hidden transition-all ease-in-out ${
        isExiting ? 'opacity-0 scale-125 blur-xl pointer-events-none' : 'opacity-100 scale-100 blur-0'
      }`}
      style={{
        transitionDuration: isExiting ? '150ms' : '0ms'
      }}
    >
        {/* INJECT CUSTOM FONT */}
        <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@1,900&display=swap');
          .font-gta { font-family: 'Montserrat', sans-serif; }
        `}
      </style>

      {/* --- LAYER 1: Cinematic Background Image --- */}
      {/* Replace the URL below with your generated image URL */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[5000ms] ease-out scale-110 animate-slow-pan" // Reduced from 10000ms
        style={{
            // Using a high-quality Unsplash placeholder that fits the vibe. Replace this!
            backgroundImage: `url('https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=2070')`,
            // darken and saturate image for neon pop
            filter: 'brightness(0.4) contrast(1.2) saturate(1.4)' 
        }}
      />

      {/* --- LAYER 2: Noise/Film Grain Overlay --- */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-30 mix-blend-overlay bg-noise animate-noise"></div>

      {/* --- LAYER 3: Main Content --- */}
      <div className="relative z-10 flex flex-col items-center justify-between h-full py-12 w-full max-w-4xl px-6">
        
        {/* Top Section: The Glitch Logo */}
        <div className="flex-1 flex items-center justify-center relative w-full">
            <div className={`relative group font-gta italic font-black tracking-tighter uppercase select-none transition-all duration-300 ${glitchIntensity === 'high' ? 'scale-105' : ''}`}>
                {/* The RGB Split Layers (Chromatic Aberration) */}
                {/* Red Channel (Left shift) */}
                <h1 className={`text-6xl md:text-9xl absolute inset-0 text-red-600 opacity-80 mix-blend-screen animate-glitch-r-${glitchIntensity}`}>
                    Loyal Tech
                </h1>
                 {/* Blue Channel (Right shift) */}
                <h1 className={`text-6xl md:text-9xl absolute inset-0 text-blue-600 opacity-80 mix-blend-screen animate-glitch-b-${glitchIntensity}`}>
                    Loyal Tech
                </h1>
                {/* Main Front Layer (Gradient White/Pink) */}
                <h1 className="text-6xl md:text-9xl relative text-transparent bg-clip-text bg-gradient-to-b from-white via-fuchsia-200 to-fuchsia-400 drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] z-20">
                    Loyal Tech
                    {/* Subtle VI style star/sparkle */}
                    <Sparkles className="absolute -top-4 -right-8 text-cyan-300 w-12 h-12 animate-pulse hidden md:block" />
                </h1>
            </div>
        </div>

        {/* Bottom Section: Cinematic Progress HUD */}
        <div className="w-full mb-8">
          <div className="flex justify-between items-end mb-2">
            <p className="text-cyan-300 font-mono text-sm tracking-[0.2em] uppercase animate-pulse">
              {getLoadingText()}
            </p>
            <p className="text-fuchsia-400 font-black font-mono text-4xl">
              {Math.floor(progress)}<span className="text-lg">%</span>
            </p>
          </div>

          {/* The glowing progress bar container */}
          <div className="relative h-3 bg-gray-900/50 rounded-sm overflow-hidden backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(219,39,119,0.2)]">
            {/* Animated Progress Fill */}
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-pink-500 transition-all duration-200 ease-out"
              style={{
                width: `${progress}%`,
              }}
            >
                 {/* The leading edge bright flash */}
                 <div className="absolute right-0 top-0 h-full w-2 bg-white blur-[4px] animate-pulse"></div>
            </div>
          </div>

          {/* Loading Icons Row - They light up as progress passes them */}
          <div className="mt-4 flex justify-start gap-3">
            {serviceIcons.map((service, index) => {
              const threshold = (index + 1) * (100 / serviceIcons.length);
              const isLoaded = progress >= threshold;
              return (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    isLoaded 
                        ? `${service.color} scale-110 drop-shadow-[0_0_8px_currentColor] opacity-100` 
                        : 'text-gray-600 scale-90 opacity-40'
                  }`}
                >
                  <service.Icon className="w-5 h-5" strokeWidth={2.5} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
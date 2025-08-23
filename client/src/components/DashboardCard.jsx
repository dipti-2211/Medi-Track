import { useEffect, useState } from "react";

export default function DashboardCard({ title, value, icon, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation on mount with staggered delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`relative p-6 rounded-2xl flex items-center space-x-5
        transform transition-all duration-700 ease-out
        bg-gradient-to-br from-blue-50/80 via-white to-cyan-50/80
        backdrop-blur-sm
        border border-white/80
        shadow-soft
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        hover:shadow-gentle hover:translate-y-[-4px]`}
      style={{ willChange: "transform, opacity" }}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-blue-200/40"></div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-16 h-16 overflow-hidden">
        <div className="absolute -bottom-4 -left-4 w-10 h-10 rounded-full bg-cyan-200/40"></div>
      </div>
      
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl 
                      bg-gradient-to-br from-cyan-400/20 to-blue-400/20 
                      text-cyan-600 text-2xl 
                      border border-white/50
                      shadow-soft-inset
                      transition-all duration-500 ease-out
                      group-hover:from-cyan-400/30 group-hover:to-blue-400/30">
        {icon}
      </div>
      
      <div className="overflow-hidden">
        <h3 className="text-cyan-700/90 text-sm font-medium tracking-wide 
                       uppercase letter-spacing-wide">
          {title}
        </h3>
        <p className="text-cyan-900/95 text-2xl font-semibold mt-1 
                      transition-all duration-700 ease-out
                      group-hover:text-cyan-800">
          {value}
        </p>
      </div>
    </div>
  );
}


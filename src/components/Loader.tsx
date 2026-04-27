import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

const Loader = () => {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHide(true), 1100);
    return () => clearTimeout(t);
  }, []);
  if (hide) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background animate-fade-in">
      <div className="relative flex flex-col items-center gap-4">
        <div className="absolute inset-0 -m-8 rounded-full bg-accent/20 blur-3xl animate-glow-pulse" />
        <img src={logo} alt="Loading" className="h-24 w-24 relative animate-float" width={96} height={96} />
        <div className="font-display text-gold-gradient text-lg tracking-widest relative">LITTLE CHAMPION</div>
        <div className="h-0.5 w-32 bg-muted overflow-hidden rounded-full relative">
          <div className="h-full w-1/2 bg-gold-gradient animate-shimmer" />
        </div>
      </div>
    </div>
  );
};

export default Loader;

import { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

type Anim = "fade-in" | "slide-in-left" | "slide-in-right" | "scale-in" | "fade-in-down";

const Reveal = ({ children, animation = "fade-in", delay = 0, className }: {
  children: ReactNode;
  animation?: Anim;
  delay?: number;
  className?: string;
}) => {
  const { ref, shown } = useReveal();
  return (
    <div
      ref={ref}
      className={cn(!shown && "opacity-0", shown && `animate-${animation}`, className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default Reveal;

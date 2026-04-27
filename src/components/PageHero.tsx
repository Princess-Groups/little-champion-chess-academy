import { ReactNode } from "react";

const PageHero = ({ title, subtitle, image, children }: {
  title: string;
  subtitle?: string;
  image: string;
  children?: ReactNode;
}) => (
  <section className="relative h-[34vh] min-h-[260px] flex items-center justify-center overflow-hidden">
    <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover scale-105" loading="eager" />
    <div className="absolute inset-0 bg-hero-overlay" />
    <div className="absolute inset-0 bg-royal-deep/40" />
    <div className="relative container text-center animate-fade-in">
      <div className="inline-block px-5 py-1 rounded-full glass text-accent text-xs tracking-[0.3em] mb-4">
        LITTLE CHAMPION CHESS ACADEMY
      </div>
      <h1 className="font-display text-5xl md:text-7xl font-bold text-gold-gradient mb-4 drop-shadow-lg">{title}</h1>
      {subtitle && <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto">{subtitle}</p>}
      {children && <div className="mt-8">{children}</div>}
    </div>
  </section>
);

export default PageHero;

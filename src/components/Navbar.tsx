import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Crown } from "lucide-react";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/courses", label: "Courses" },
  { to: "/achievements", label: "Achievements" },
  { to: "/gallery", label: "Gallery" },
  { to: "/location", label: "Location" },
];

const WHATSAPP = "https://wa.me/918667662606?text=Hello!%20I%20am%20interested%20to%20join";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-smooth",
        scrolled ? "bg-royal-deep/90 backdrop-blur-xl border-b border-accent/20 shadow-elegant py-2" : "bg-transparent py-4"
      )}
    >
      <nav className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <img src={logo} alt="Little Champion Chess Academy logo" className="h-12 w-12 object-contain transition-bounce group-hover:scale-110" width={48} height={48} />
            <div className="absolute inset-0 rounded-full bg-accent/0 group-hover:bg-accent/20 blur-xl transition-smooth" />
          </div>
          <div className="block leading-tight">
            <div className="font-display text-sm md:text-base text-gold-gradient font-bold">Little Champion</div>
            <div className="font-display text-[10px] md:text-xs text-white tracking-widest">CHESS ACADEMY</div>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "relative px-4 py-2 text-sm font-medium tracking-wide transition-smooth rounded-md",
                  "hover:text-accent",
                  isActive ? "text-accent" : "text-foreground/85"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={cn(
                      "absolute left-1/2 -bottom-0.5 h-[2px] bg-gold-gradient transition-smooth -translate-x-1/2",
                      isActive ? "w-6" : "w-0 group-hover:w-6"
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex">
            <Button variant="gold" size="sm" className="gap-2">
              <Crown className="h-4 w-4" /> Join Now
            </Button>
          </a>
          <button
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-md text-accent hover:bg-accent/10 transition-smooth"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden glass-strong mt-2 mx-4 rounded-xl animate-fade-in-down">
          <div className="flex flex-col p-4 gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-3 rounded-lg text-sm font-medium transition-smooth",
                    isActive ? "bg-accent/15 text-accent" : "text-foreground/85 hover:bg-accent/10 hover:text-accent"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-2">
              <Button variant="gold" className="w-full gap-2"><Crown className="h-4 w-4" /> Join Now</Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

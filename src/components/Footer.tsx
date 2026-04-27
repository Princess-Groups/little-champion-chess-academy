import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Phone, MapPin, Crown } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="relative border-t border-accent/20 bg-royal-deep/60">
      <div className="container py-6 grid gap-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Little Champion Chess Academy" className="h-14 w-14" width={56} height={56} loading="lazy" />
            <div>
              <div className="font-display text-lg text-gold-gradient font-bold">Little Champion</div>
              <div className="font-display text-xs tracking-widest text-white">CHESS ACADEMY</div>
            </div>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
            Building Future Grandmasters with discipline, royal strategy and a passion for the timeless game of kings.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <a href="https://www.instagram.com/little_champion_chess_academy/" target="_blank" rel="noopener noreferrer"
               className="p-2 rounded-full glass hover:text-accent hover:scale-110 transition-bounce" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.facebook.com/share/1QEZRNeBFx/" target="_blank" rel="noopener noreferrer"
               className="p-2 rounded-full glass hover:text-accent hover:scale-110 transition-bounce" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="https://youtube.com/@lcca16" target="_blank" rel="noopener noreferrer"
               className="p-2 rounded-full glass hover:text-accent hover:scale-110 transition-bounce" aria-label="YouTube">
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-accent font-semibold mb-4 flex items-center gap-2"><Crown className="h-4 w-4" /> Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["Home","/"],["About","/about"],["Courses","/courses"],
              ["Achievements","/achievements"],["Gallery","/gallery"],["Location","/location"],
            ].map(([l,h]) => (
              <li key={h}><Link to={h} className="text-muted-foreground hover:text-accent transition-smooth">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-accent font-semibold mb-4">Reach Us</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
              Park Road, Carmel High Street, Ponnapa Nadar Colony, Nagercoil
            </li>
            <li className="flex gap-2 items-center"><Phone className="h-4 w-4 text-accent shrink-0" />
              <a href="tel:08667662606" className="hover:text-accent transition-smooth">08667662606</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-accent/15 py-4">
        <p className="container text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Little Champion Chess Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

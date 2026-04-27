import { useState } from "react";
import { cn } from "@/lib/utils";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import { SITE_URL } from "@/lib/seo";
import board from "@/assets/board-topdown.jpg";
import magical from "@/assets/magical-chess.jpg";
import st1 from "@/assets/student-trophy-1.png";
import st2 from "@/assets/student-trophy-2.png";
import st3 from "@/assets/student-trophy-3.png";
import st4 from "@/assets/student-trophy-4.png";
import st5 from "@/assets/student-trophy-5.png";
import st6 from "@/assets/student-trophy-6.png";
import st7 from "@/assets/student-trophy-7.png";
import st8 from "@/assets/student-trophy-8.jpeg";

type Cat = "All" | "Champions" | "Tournaments";

const items: { img: string; cat: Exclude<Cat, "All">; title: string }[] = [
  { img: st1, cat: "Champions", title: "Chess classes for kids in Nagercoil — coach with LCCA trophy 2023" },
  { img: st2, cat: "Champions", title: "LCCA chess academy in Nagercoil — Champion Trophy 2023" },
  { img: st8, cat: "Champions", title: "Ervin Sebastian — best chess coaching Tamil Nadu winner" },
  { img: st6, cat: "Champions", title: "Chess classes in Nagercoil — Champion Trophy showcase" },
  { img: st3, cat: "Champions", title: "Chess academy in Nagercoil — medals & trophy award ceremony" },
  { img: st5, cat: "Champions", title: "Chess training Tamil Nadu — trophy presentation moment" },
  { img: st4, cat: "Tournaments", title: "Academic Chess Carnival hosted by LCCA Nagercoil" },
  { img: st7, cat: "Champions", title: "Beginner chess classes Nagercoil — student prize distribution" },
];

const cats: Cat[] = ["All", "Champions", "Tournaments"];

const Gallery = () => {
  const [active, setActive] = useState<Cat>("All");
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);

  return (
    <>
      <Seo
        title="Gallery | Chess Academy in Nagercoil — LCCA"
        description="Photo gallery of Little Champion Chess Academy — chess classes for kids in Nagercoil, tournament wins and proud champion moments across Tamil Nadu."
        canonical={`${SITE_URL}/gallery`}
      />
      <PageHero title="Gallery" subtitle="Glimpses from our royal chess journey — 1000+ champions in the making." image={board} />
      <section className="py-6 relative overflow-hidden">
        <img src={magical} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15 animate-drift" loading="lazy" />
        <div className="absolute inset-0 bg-background/85" />
        <div className="container relative">
          <Reveal>
            <div className="flex flex-wrap gap-3 justify-center mb-4">
              {cats.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={cn(
                    "px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-smooth border",
                    active === c
                      ? "bg-gold-gradient text-accent-foreground border-transparent shadow-gold"
                      : "border-accent/40 text-foreground/85 hover:border-accent hover:text-accent"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {filtered.map((it, i) => (
              <Reveal key={it.title + i} animation="fade-in" delay={(i % 6) * 80}>
                <figure className="mb-4 break-inside-avoid relative overflow-hidden rounded-2xl gold-border shadow-elegant group">
                  <img src={it.img} alt={it.title} className="w-full transition-bounce group-hover:scale-110" loading="lazy" />
                  <figcaption className="absolute inset-0 bg-gradient-to-t from-royal-deep via-transparent opacity-0 group-hover:opacity-100 flex items-end p-5 transition-smooth">
                    <div>
                      <div className="text-xs text-accent tracking-widest">{it.cat.toUpperCase()}</div>
                      <div className="font-display text-xl text-gold-gradient">{it.title}</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;

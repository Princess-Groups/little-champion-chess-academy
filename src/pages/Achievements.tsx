import { useState } from "react";
import { Trophy, X, Medal, Crown, Award, Calendar, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { SITE_URL } from "@/lib/seo";
import trophies from "@/assets/trophies.jpg";
import cinematic from "@/assets/cinematic-chess.jpg";
import st1 from "@/assets/student-trophy-1.png";
import st2 from "@/assets/student-trophy-2.png";
import st3 from "@/assets/student-trophy-3.png";
import st4 from "@/assets/student-trophy-4.png";
import st5 from "@/assets/student-trophy-5.png";
import st6 from "@/assets/student-trophy-6.png";
import st7 from "@/assets/student-trophy-7.png";
import st8 from "@/assets/student-trophy-8.jpeg";

const items = [
  { img: st1, title: "LCCA Champion 2023", subtitle: "Coach with the official LCCA Trophy" },
  { img: st2, title: "Junior Champion", subtitle: "LCCA Champion Trophy 2023" },
  { img: st8, title: "Ervin Sebastian", subtitle: "LCCA Champion Trophy Winner" },
  { img: st6, title: "Trophy Showcase", subtitle: "LCCA Champion Trophy 2023" },
  { img: st3, title: "Medal & Trophy Ceremony", subtitle: "Award presentation moment" },
  { img: st5, title: "Senior Achiever", subtitle: "LCCA Tournament Award" },
  { img: st4, title: "Academic Chess Carnival", subtitle: "1st Ever Chess Carnival in India" },
  { img: st7, title: "Prize Winner", subtitle: "Student Recognition Award" },
];

const Achievements = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <Seo
        title="Student Achievements | Top Chess Academy in Nagercoil"
        description="Student success stories from the top chess academy in Nagercoil. Tournament wins, medals and proud moments at Little Champion Chess Academy across Tamil Nadu."
        canonical={`${SITE_URL}/achievements`}
      />
      <PageHero title="Our Achievements" subtitle="1000+ champions trained — a royal showcase of trophies, medals and proud moments." image={trophies} />

      {/* FEATURED TOURNAMENT */}
      <section className="py-6 relative overflow-hidden">
        <img src={cinematic} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20 animate-ken-burns" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/70 via-background/85 to-background" />
        <div className="container relative">
          <Reveal>
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 text-accent text-xs tracking-[0.3em] mb-3">
                <Crown className="h-4 w-4" /> FEATURED TOURNAMENT
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">
                LCCA TamilNewYear Online TMT
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                A royal celebration of strategy — hosted by Little Champion Chess Academy on Lichess, April 14, 2025.
              </p>
            </div>
          </Reveal>

          {/* Tournament info */}
          <Reveal animation="scale-in">
            <div className="glass-strong rounded-2xl gold-border p-8 max-w-5xl mx-auto mb-4">
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {[
                  { label: "Format", value: "Bullet ¼+2" },
                  { label: "Type", value: "Swiss · Rated" },
                  { label: "Rounds", value: "9 / 9" },
                  { label: "Entry", value: "FREE" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-xs text-muted-foreground tracking-widest uppercase mb-1">{s.label}</div>
                    <div className="font-display text-xl text-gold-gradient">{s.value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-accent/20 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-foreground/80">
                <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-accent" /> Apr 14, 2025 · 9:05 PM</span>
                <span className="flex items-center gap-2"><Users className="h-4 w-4 text-accent" /> 18 Players</span>
                <span className="flex items-center gap-2"><Trophy className="h-4 w-4 text-accent" /> 1st Prize: ₹100</span>
              </div>
            </div>
          </Reveal>

          {/* Podium */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-4 items-end">
            {[
              { rank: 2, name: "JF-07", points: "7.5", tieBreak: "31", perf: "2104", height: "h-64", medal: "Silver", color: "from-slate-300 to-slate-500" },
              { rank: 1, name: "tejachess", points: "9", tieBreak: "36.5", perf: "2375", height: "h-80", medal: "Gold", color: "from-amber-300 to-yellow-600" },
              { rank: 3, name: "sudhan06", points: "6", tieBreak: "19", perf: "1984", height: "h-56", medal: "Bronze", color: "from-orange-400 to-orange-700" },
            ].map((p, i) => (
              <Reveal key={p.name} animation="scale-in" delay={i * 120}>
                <div className={`glass-strong rounded-2xl gold-border p-6 ${p.height} flex flex-col justify-end relative overflow-hidden`}>
                  <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${p.color}`} />
                  <Trophy className={`h-12 w-12 mb-3 ${p.rank === 1 ? "text-accent" : "text-muted-foreground"}`} />
                  <div className="text-xs text-accent tracking-[0.3em] mb-1">RANK #{p.rank} · {p.medal}</div>
                  <div className="font-display text-2xl text-gold-gradient mb-3">{p.name}</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Points</span><span className="text-foreground font-semibold">{p.points}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Tie Break</span><span className="text-foreground font-semibold">{p.tieBreak}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Performance</span><span className="text-accent font-semibold">{p.perf}</span></div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Full leaderboard */}
          <Reveal>
            <div className="glass rounded-2xl gold-border overflow-hidden max-w-4xl mx-auto">
              <div className="px-6 py-4 border-b border-accent/20 flex items-center gap-2">
                <Award className="h-5 w-5 text-accent" />
                <h3 className="font-display text-xl text-gold-gradient">Final Standings — Top 10</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-xs text-muted-foreground uppercase tracking-wider bg-accent/5">
                    <tr>
                      <th className="px-4 py-3 text-left">#</th>
                      <th className="px-4 py-3 text-left">Player</th>
                      <th className="px-4 py-3 text-right">Rating</th>
                      <th className="px-4 py-3 text-right">Points</th>
                      <th className="px-4 py-3 text-right">Tie Break</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { r: 1, n: "tejachess", rt: "2654", p: "9", tb: "36.5" },
                      { r: 2, n: "JF-07", rt: "2230", p: "7.5", tb: "31" },
                      { r: 3, n: "sudhan06", rt: "1676", p: "6", tb: "19" },
                      { r: 4, n: "ervin_sebastian", rt: "2106", p: "5", tb: "14.5" },
                      { r: 5, n: "kaaviya13", rt: "1716", p: "4.5", tb: "14" },
                      { r: 6, n: "Medhansh2323", rt: "1296", p: "4", tb: "12" },
                      { r: 7, n: "vishnuvel", rt: "1851", p: "4", tb: "11.5" },
                      { r: 8, n: "garydasdeep123", rt: "2086", p: "3.5", tb: "9.5" },
                      { r: 9, n: "kishore-sakthivel", rt: "1428", p: "3.5", tb: "9.5" },
                      { r: 10, n: "rudra4560", rt: "1884", p: "3", tb: "10.5" },
                    ].map((row) => (
                      <tr key={row.r} className={`border-t border-accent/10 hover:bg-accent/5 transition-smooth ${row.r <= 3 ? "bg-accent/[0.03]" : ""}`}>
                        <td className="px-4 py-3 font-display text-accent">{row.r}</td>
                        <td className="px-4 py-3 text-foreground font-medium">{row.n}</td>
                        <td className="px-4 py-3 text-right text-muted-foreground">{row.rt}</td>
                        <td className="px-4 py-3 text-right text-foreground font-semibold">{row.p}</td>
                        <td className="px-4 py-3 text-right text-muted-foreground">{row.tb}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 border-t border-accent/20 text-center text-xs text-muted-foreground">
                Hosted by <span className="text-accent">Little_Champion_16</span> · All possible pairings played · Tournament completed
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-6 relative overflow-hidden">
        <img src={cinematic} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15 animate-drift" loading="lazy" />
        <div className="absolute inset-0 bg-background/85" />
        <div className="container relative">
          <Reveal>
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 text-accent text-xs tracking-[0.3em] mb-3">
                <Medal className="h-4 w-4" /> HALL OF FAME
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">Tournament Wins & Student Achievements</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">Click any moment to relive the glory in full screen.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((it, i) => (
              <Reveal key={it.title + i} animation="scale-in" delay={(i % 3) * 100}>
                <button
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl gold-border shadow-elegant"
                >
                  <img src={it.img} alt={it.title} className="w-full h-72 object-cover transition-bounce group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-deep via-royal-deep/30 to-transparent opacity-90 group-hover:opacity-100 transition-smooth" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-left">
                    <Trophy className="h-6 w-6 text-accent mb-2" />
                    <h3 className="font-display text-xl text-gold-gradient">{it.title}</h3>
                    <p className="text-sm text-muted-foreground">{it.subtitle}</p>
                  </div>
                  <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-accent/60 rounded-2xl transition-smooth" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {open !== null && (
        <div
          className="fixed inset-0 z-[80] bg-background/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setOpen(null)}
        >
          <button
            className="absolute top-6 right-6 p-3 rounded-full glass text-accent hover:scale-110 transition-bounce"
            onClick={() => setOpen(null)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="max-w-5xl w-full animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <img src={items[open].img} alt={items[open].title} className="w-full max-h-[80vh] object-contain rounded-2xl gold-border shadow-elegant" />
            <div className="text-center mt-6">
              <h3 className="font-display text-3xl text-gold-gradient">{items[open].title}</h3>
              <p className="text-muted-foreground mt-1">{items[open].subtitle}</p>
            </div>
          </div>
        </div>
      )}

      <section className="py-6">
        <div className="container max-w-5xl">
          <CourseCTA
            title="Want your child on this wall next?"
            description="Join the top chess academy in Nagercoil — book a free demo class today."
          />
        </div>
      </section>
    </>
  );
};

export default Achievements;

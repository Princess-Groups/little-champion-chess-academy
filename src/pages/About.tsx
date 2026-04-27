import { Eye, Target, Heart, Crown, Baby, Sparkles, Trophy } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { SITE_URL } from "@/lib/seo";
import coach from "@/assets/coach-teaching.jpg";
import classroom from "@/assets/classroom.jpg";
import pieces from "@/assets/pieces-faceoff.jpg";
import handshake from "@/assets/handshake.jpg";
import cinematic from "@/assets/cinematic-chess.jpg";

const About = () => (
  <>
    <Seo
      title="About Little Champion Chess Academy in Nagercoil"
      description="Learn how Little Champion Chess Academy trains champions in Nagercoil, Kanyakumari & Tamil Nadu — experienced coaches, structured method and 1000+ students trained."
      canonical={`${SITE_URL}/about`}
    />
    <PageHero
      title="About the Academy"
      subtitle="Where royal tradition meets modern coaching to shape the champions of tomorrow."
      image={pieces}
    />

    <section className="py-6">
      <div className="container grid lg:grid-cols-2 gap-6 items-center">
        <Reveal animation="slide-in-left">
          <div className="relative rounded-3xl overflow-hidden gold-border shadow-elegant">
            <img src={coach} alt="Coach teaching a young student" className="w-full" width={1280} height={896} loading="lazy" />
          </div>
        </Reveal>
        <Reveal animation="slide-in-right">
          <div className="text-accent text-xs tracking-[0.3em] mb-3">OUR STORY</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient mb-4">A Premium Chess Academy in Nagercoil, Tamil Nadu</h2>
          <p className="text-foreground/85 leading-relaxed mb-4">
            Little Champion Chess Academy is one of the best chess coaching institutes in
            Tamil Nadu, founded with a simple royal mission — to nurture young minds through
            the timeless game of kings. Set in the heart of Nagercoil, Kanyakumari district,
            our academy blends classical chess traditions with modern training techniques.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            From beginners taking their first move to advanced players preparing for
            tournaments, every student receives personalised attention, a structured
            curriculum and a champion's mindset that lasts a lifetime. Our coaches have
            decades of combined teaching experience and have trained more than 1000
            students across Nagercoil, Suchindram and Kottaram.
          </p>
        </Reveal>
      </div>
    </section>

    <section className="py-6 bg-royal-deep/40 relative overflow-hidden">
      <img src={cinematic} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15 animate-drift" loading="lazy" />
      <div className="absolute inset-0 bg-background/70" />
      <div className="container relative">
        <Reveal>
          <div className="text-center mb-4">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">Mission & Vision</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: Target, title: "Our Mission", desc: "To make chess accessible, exciting and life-changing for every child by delivering world-class coaching with discipline, joy, and royal standards." },
            { icon: Eye, title: "Our Vision", desc: "To raise a generation of grandmasters from Tamil Nadu — confident thinkers and gracious champions both at the board and in life." },
          ].map((m, i) => (
            <Reveal key={m.title} animation="scale-in" delay={i * 120}>
              <div className="glass-strong rounded-2xl p-10 hover-lift gold-border h-full">
                <div className="w-16 h-16 rounded-xl bg-gold-gradient flex items-center justify-center mb-4 shadow-gold">
                  <m.icon className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="font-display text-2xl text-gold-gradient mb-4">{m.title}</h3>
                <p className="text-foreground/85 leading-relaxed">{m.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-6">
      <div className="container grid lg:grid-cols-2 gap-6 items-center">
        <Reveal animation="slide-in-left">
          <div className="text-accent text-xs tracking-[0.3em] mb-3">COACHING STYLE</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient mb-4">The Champion's Method</h2>
          <p className="text-foreground/85 mb-4">
            Our coaching philosophy is built on three royal pillars: <span className="text-accent font-semibold">Strategy</span>,
            <span className="text-accent font-semibold"> Discipline</span> and <span className="text-accent font-semibold">Joy</span>.
          </p>
          <ul className="space-y-3">
            {[
              "Personalised game analysis & feedback",
              "Theme-based weekly modules (openings, tactics, endgames)",
              "Live tournaments and rated practice games",
              "Mental fitness & sportsmanship training",
            ].map((p) => (
              <li key={p} className="flex gap-3 items-start">
                <Sparkles className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground/85">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal animation="slide-in-right">
          <div className="relative rounded-3xl overflow-hidden gold-border shadow-elegant">
            <img src={classroom} alt="Chess classroom training session" className="w-full" width={1280} height={896} loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-6">
      <div className="container">
        <Reveal>
          <div className="text-center mb-4">
            <div className="text-accent text-xs tracking-[0.3em] mb-3">FOR EVERY LEVEL</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">Student Categories</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Baby, title: "Kids", age: "Ages 5–9", desc: "Playful introduction to pieces, rules and the thrill of the first checkmate.", color: "from-pink-400 to-amber-400" },
            { icon: Heart, title: "Beginners", age: "Ages 10–14", desc: "Building solid foundations in tactics, openings and confident play.", color: "from-amber-400 to-yellow-300" },
            { icon: Trophy, title: "Advanced", age: "Tournament players", desc: "Deep theory, positional mastery and championship preparation.", color: "from-yellow-300 to-amber-500" },
          ].map((c, i) => (
            <Reveal key={c.title} animation="scale-in" delay={i * 120}>
              <div className="glass rounded-2xl p-8 text-center hover-lift gold-border h-full">
                <div className="w-20 h-20 mx-auto rounded-full bg-gold-gradient flex items-center justify-center mb-5 shadow-gold">
                  <c.icon className="h-10 w-10 text-accent-foreground" />
                </div>
                <h3 className="font-display text-2xl text-gold-gradient">{c.title}</h3>
                <div className="text-xs text-accent tracking-widest mb-3">{c.age}</div>
                <p className="text-muted-foreground text-sm">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-6">
      <div className="container">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden gold-border">
            <img src={handshake} alt="Sportsmanship handshake" className="w-full h-[400px] object-cover" width={1280} height={896} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-royal-deep/95 to-transparent flex items-center">
              <div className="p-6 md:p-10 max-w-xl">
                <Crown className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-display text-3xl md:text-4xl text-gold-gradient mb-3">A Family of Future Grandmasters</h3>
                <p className="text-foreground/90">More than a class — a lifelong community of strategists.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-6">
      <div className="container max-w-5xl">
        <CourseCTA
          title="Ready to join the LCCA family?"
          description="Book a free demo, join the next batch, or just say hello — we're here to help."
        />
      </div>
    </section>
  </>
);

export default About;

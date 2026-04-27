import { Link } from "react-router-dom";
import { Crown, Brain, Target, Trophy, Sparkles, Calendar, Star, Users, ChevronRight, Quote, MapPin, Phone, Instagram, Facebook, Youtube, CheckCircle2, GraduationCap, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { localBusinessJsonLd, SITE_URL } from "@/lib/seo";
import hero from "@/assets/hero-king.jpg";
import kid from "@/assets/kid-playing.jpg";
import pieces from "@/assets/pieces-faceoff.jpg";
import champion from "@/assets/champion-trophy.jpg";
import knight from "@/assets/knight.jpg";
import bg from "@/assets/bg-pattern.jpg";
import board from "@/assets/board-topdown.jpg";
import magical from "@/assets/magical-chess.jpg";
import promoVideo from "@/assets/lcca-promo.mp4";

const WHATSAPP = "https://wa.me/918667662606?text=Hello!%20I%20am%20interested%20to%20join";

const Index = () => {
  return (
    <>
      <Seo
        title="Best Chess Academy in Nagercoil | Little Champion"
        description="Best chess academy in Nagercoil with affordable fees. Chess classes for kids & beginners, 6 days a week, personal attention — coaching until championship level."
        canonical={`${SITE_URL}/`}
        jsonLd={localBusinessJsonLd}
      />
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden -mt-20 pt-20">
        <img src={hero} alt="Golden chess king on marble board" className="absolute inset-0 w-full h-full object-cover animate-ken-burns" width={1920} height={1080} />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-royal-deep/80 via-royal-deep/30 to-transparent" />
        {/* floating glow particles */}
        <div aria-hidden className="absolute top-20 left-10 w-40 h-40 rounded-full bg-accent/20 blur-3xl animate-float-slow" />
        <div aria-hidden className="absolute bottom-24 right-16 w-56 h-56 rounded-full bg-accent/15 blur-3xl animate-float-slow" style={{ animationDelay: "1.5s" }} />

        <div className="relative container grid md:grid-cols-2 gap-6 items-center py-6">
          <div className="max-w-xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-accent text-xs tracking-[0.3em] mb-4">
              <Sparkles className="h-3 w-3" /> ROYAL CHESS TRAINING
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              <span className="text-white drop-shadow-lg">Building Future</span><br />
              <span className="text-gold-gradient">Grandmasters</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/95 drop-shadow">
              Boost <span className="text-accent font-semibold">Focus</span> · <span className="text-accent font-semibold">Strategy</span> · <span className="text-accent font-semibold">Confidence</span>
            </p>
            <p className="mt-3 text-white/90 max-w-lg drop-shadow">
              6 classes per week with personal attention, training every student until they become a champion.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="xl" className="gap-2">
                  <Crown className="h-5 w-5" /> Join Now
                </Button>
              </a>
              <Link to="/about">
                <Button variant="outlineGold" size="xl" className="gap-2">
                  Discover More <ChevronRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm">
              <div><div className="text-2xl font-display text-accent font-bold">1000+</div><div className="text-muted-foreground">Champions</div></div>
              <div className="h-10 w-px bg-accent/30" />
              <div><div className="text-2xl font-display text-accent font-bold">6x</div><div className="text-muted-foreground">Weekly Classes</div></div>
              <div className="h-10 w-px bg-accent/30" />
              <div><div className="text-2xl font-display text-accent font-bold">100%</div><div className="text-muted-foreground">Dedication</div></div>
            </div>
          </div>

          <div className="hidden md:block animate-scale-in" style={{ animationDelay: "300ms" }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gold-gradient opacity-20 blur-3xl rounded-full animate-glow-pulse" />
              <img src={knight} alt="Royal knight chess piece" className="relative animate-float rounded-2xl shadow-elegant gold-border" width={1024} height={1024} loading="eager" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-accent animate-float">
          <ChevronRight className="h-6 w-6 rotate-90" />
        </div>
      </section>

      {/* BRANCHES STRIP */}
      <section className="relative py-4 border-y border-accent/30 bg-royal-deep">
        <div className="container">
          <Link to="/location" className="block">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-center group">
              <MapPin className="h-5 w-5 text-white shrink-0" />
              <span className="font-display text-lg sm:text-xl md:text-2xl text-white tracking-wide group-hover:scale-105 transition-transform">
                Nagercoil <span className="text-white mx-2">✦</span> Suchindram <span className="text-white mx-2">✦</span> Kottaram
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative py-6 overflow-hidden">
        <img src={bg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/40 via-transparent to-royal-deep/40" />
        <div className="container relative">
          <Reveal>
            <div className="text-center mb-4">
              <div className="text-accent text-xs tracking-[0.3em] mb-3">WHY CHOOSE US</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">A Royal Path to Mastery</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">A premium chess academy where every student is treated like royalty and trained like a future champion.</p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Crown, title: "Royal Curriculum", desc: "Structured world-class syllabus from beginner to advanced tactics." },
              { icon: Brain, title: "Cognitive Boost", desc: "Sharpens logical thinking, memory and decision-making skills." },
              { icon: Target, title: "Strategy Mastery", desc: "Learn opening theory, middle game plans and endgame precision." },
              { icon: Trophy, title: "Tournament Ready", desc: "Regular practice tournaments to build real competitive experience." },
            ].map((f, i) => (
              <Reveal key={f.title} animation="scale-in" delay={i * 100}>
                <div className="group glass rounded-2xl p-6 h-full hover-lift gold-border">
                  <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center mb-4 shadow-gold group-hover:scale-110 transition-bounce">
                    <f.icon className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-display text-xl text-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SPLIT */}
      <section className="py-6">
        <div className="container grid lg:grid-cols-2 gap-6 items-center">
          <Reveal animation="slide-in-left">
            <div className="relative hover-zoom rounded-3xl shadow-elegant gold-border">
              <img src={kid} alt="Young chess player concentrating" className="rounded-3xl w-full" width={1280} height={896} loading="lazy" />
            </div>
          </Reveal>
          <Reveal animation="slide-in-right">
            <div className="text-accent text-xs tracking-[0.3em] mb-3">BENEFITS FOR KIDS</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient mb-4">Why Chess Builds Champions</h2>
            <ul className="space-y-4">
              {[
                "Boosts concentration & academic performance",
                "Develops patience and emotional control",
                "Improves problem-solving & critical thinking",
                "Builds confidence to face real-world challenges",
                "Encourages sportsmanship and discipline",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <div className="mt-1 w-6 h-6 rounded-full bg-gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                    <Star className="h-3 w-3 text-accent-foreground" />
                  </div>
                  <span className="text-foreground/90">{b}</span>
                </li>
              ))}
            </ul>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-block mt-8">
              <Button variant="gold" size="lg" className="gap-2"><Crown className="h-4 w-4" /> Enroll Your Champion</Button>
            </a>
          </Reveal>
        </div>
      </section>

      {/* SCHEDULE */}
      <section className="py-6 relative overflow-hidden">
        <img src={pieces} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/30 via-royal/20 to-royal-deep/30" />
        <div className="container relative">
          <Reveal>
            <div className="text-center mb-4">
              <div className="text-accent text-xs tracking-[0.3em] mb-3 flex items-center justify-center gap-2">
                <Calendar className="h-4 w-4" /> WEEKLY TRAINING
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">Class Schedule</h2>
              <p className="mt-4 text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto">
                <span className="text-accent font-semibold">Weekly provide 6 days classes</span> — until they become champion, can attend classes.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-6">
        <div className="container">
          <Reveal>
            <div className="text-center mb-4">
              <div className="text-accent text-xs tracking-[0.3em] mb-3">TESTIMONIALS</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">Voices of Our Champions</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Priya R.", role: "Parent", quote: "My son's focus has transformed since joining. The coaches treat every child like a future grandmaster." },
              { name: "Arjun M.", role: "Student", quote: "Best chess academy in Nagercoil! I won my first district trophy after just 6 months of training." },
              { name: "Lakshmi S.", role: "Parent", quote: "The premium environment and personal attention is exceptional. Worth every minute of training." },
            ].map((t, i) => (
              <Reveal key={t.name} animation="fade-in" delay={i * 120}>
                <div className="glass rounded-2xl p-7 h-full hover-lift gold-border">
                  <Quote className="h-8 w-8 text-accent mb-4 opacity-60" />
                  <p className="text-foreground/85 italic leading-relaxed">"{t.quote}"</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center text-accent-foreground font-display font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING PROGRAMS */}
      <section className="py-6 relative overflow-hidden">
        <img src={board} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/30 via-royal/20 to-royal-deep/30" />
        <div className="container relative">
          <Reveal>
            <div className="text-center mb-4">
              <div className="text-accent text-xs tracking-[0.3em] mb-3 flex items-center justify-center gap-2">
                <GraduationCap className="h-4 w-4" /> TRAINING PROGRAMS
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">A Path for Every Player</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">From first move to tournament victory — a structured royal curriculum.</p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Star, title: "Beginners", level: "Level 1", desc: "Learn pieces, rules, basic checkmates and opening principles in a fun, supportive setting.", points: ["Piece movement & rules", "Basic tactics", "First games"] },
              { icon: Target, title: "Intermediate", level: "Level 2", desc: "Master tactical patterns, opening repertoires and strategic middle game planning.", points: ["Pin, fork, skewer", "Opening theory", "Endgame basics"] },
              { icon: Crown, title: "Advanced", level: "Level 3", desc: "Tournament preparation, deep calculation training and advanced positional understanding.", points: ["Tournament strategy", "Deep analysis", "Master games"] },
            ].map((p, i) => (
              <Reveal key={p.title} animation="scale-in" delay={i * 120}>
                <div className="glass-strong rounded-2xl gold-border p-8 h-full hover-lift group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold group-hover:scale-110 transition-bounce">
                      <p.icon className="h-7 w-7 text-accent-foreground" />
                    </div>
                    <span className="text-xs tracking-widest text-accent border border-accent/40 rounded-full px-3 py-1">{p.level}</span>
                  </div>
                  <h3 className="font-display text-2xl text-gold-gradient mb-3">{p.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{p.desc}</p>
                  <ul className="space-y-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-sm text-foreground/85">
                        <CheckCircle2 className="h-4 w-4 text-accent shrink-0" /> {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THE LCCA EXPERIENCE */}
      <section className="py-6 relative">
        <div className="container">
          <Reveal animation="slide-in-left">
            <div className="text-accent text-xs tracking-[0.3em] mb-3 flex items-center gap-2 justify-center">
              <Zap className="h-4 w-4" /> THE LCCA EXPERIENCE
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient mb-4 text-center">
              More Than Just Chess Lessons
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed text-center max-w-2xl mx-auto">
              At Little Champion Chess Academy, every session is crafted to inspire. Our coaches blend modern teaching methods with classical chess wisdom to create future grandmasters.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {[
                { icon: Users, title: "Small Batches", desc: "Personal attention for every student" },
                { icon: Brain, title: "Online Practice", desc: "Lichess tournaments & analysis" },
                { icon: Trophy, title: "Real Trophies", desc: "Competitive tournament exposure" },
                { icon: Crown, title: "Royal Treatment", desc: "Premium learning environment" },
              ].map((f) => (
                <div key={f.title} className="glass rounded-xl p-4 gold-border hover-lift">
                  <f.icon className="h-6 w-6 text-accent mb-2" />
                  <div className="font-display text-foreground">{f.title}</div>
                  <div className="text-xs text-muted-foreground">{f.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROMO VIDEO */}
      <section className="py-6 relative overflow-hidden">
        <img src={magical} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25 animate-drift" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/30 via-royal/15 to-royal-deep/30" />
        <div className="container relative">
          <Reveal>
            <div className="text-center mb-4">
              <div className="text-accent text-xs tracking-[0.3em] mb-3">INSIDE THE ACADEMY</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">A Glimpse of Royalty in Motion</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">Watch our champions in action at Little Champion Chess Academy.</p>
            </div>
          </Reveal>
          <Reveal animation="scale-in">
            <div className="relative mx-auto rounded-3xl overflow-hidden gold-border shadow-elegant animate-pulse-gold w-full max-w-[360px] aspect-[9/16]">
              <video
                src={promoVideo}
                className="absolute inset-0 w-full h-full object-cover"
                controls
                playsInline
                muted
                loop
                preload="metadata"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SEO CONTENT — keyword-rich for organic search */}
      <section className="py-6">
        <div className="container max-w-5xl">
          <Reveal>
            <article className="glass rounded-2xl gold-border p-6 md:p-10">
              <header className="text-center mb-6">
                <div className="text-accent text-xs tracking-[0.3em] mb-3">WHY LCCA</div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-gold-gradient">
                  Best Chess Academy for Beginners in Nagercoil
                </h2>
                <p className="mt-3 text-muted-foreground max-w-3xl mx-auto">
                  Looking for affordable chess classes in Nagercoil with personal attention?
                  Little Champion Chess Academy offers structured chess classes 6 days per week
                  and continues coaching until your child reaches championship level.
                </p>
              </header>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-display text-xl text-gold-gradient mb-2">
                    Affordable Chess Classes in Nagercoil
                  </h3>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    We make premium chess training accessible to every family in Nagercoil and
                    surrounding areas. Our small-batch model ensures every student receives
                    chess training with personal attention from experienced coaches — without a
                    premium price tag.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-gold-gradient mb-2">
                    Chess Classes 6 Days Per Week
                  </h3>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    Consistent practice builds champions. With six structured sessions every
                    week — Tuesday through Sunday — students stay engaged, retain
                    learning faster and progress steadily through the curriculum.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-gold-gradient mb-2">
                    Chess Coaching Until Championship Level
                  </h3>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    Our promise is simple: we coach every student until they become a champion.
                    From their first move to district and state-level tournament play, our
                    pathway is built to take learners all the way to the top.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-gold-gradient mb-2">
                    Benefits of Chess for Kids
                  </h3>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    Chess sharpens memory, patience and critical thinking. Studies show how
                    chess improves concentration, academic performance and emotional control —
                    skills that stay with your child for life.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-gold-gradient mb-2">
                    How to Learn Chess for Beginners
                  </h3>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    Beginners start with piece movement, basic checkmates and simple opening
                    principles. Our step-by-step beginner program ensures no student is ever
                    left behind, with plenty of guided practice games.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-gold-gradient mb-2">
                    Chess Strategies for Beginners
                  </h3>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    Control the center, develop your pieces, castle early and protect the king.
                    We teach beginner-friendly chess strategies through fun puzzles, themed
                    weekly modules and rated practice games.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-6 relative overflow-hidden">
        <img src={bg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/35 via-transparent to-royal-deep/35" />
        <div className="container relative max-w-4xl">
          <Reveal>
            <div className="text-center mb-4">
              <div className="text-accent text-xs tracking-[0.3em] mb-3">FAQ</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">Common Questions</h2>
            </div>
          </Reveal>
          <div className="space-y-4">
            {[
              { q: "What age groups do you train?", a: "We welcome students from age 5 onwards — kids, beginners, and advanced players are all warmly trained." },
              { q: "Do I need prior chess knowledge?", a: "Not at all. Our beginner program starts from the very basics — piece names, movement, and rules." },
              { q: "How long until my child can compete?", a: "Most students participate in their first online tournament within 2-3 months of regular training." },
              { q: "Where are classes held?", a: "At Park Road, Carmel High Street, Ponnapa Nadar Colony, Nagercoil." },
              { q: "What is the fee structure?", a: "Please contact us on WhatsApp at 8667662606 for current fees and joining details." },
            ].map((f, i) => (
              <Reveal key={f.q} animation="fade-in" delay={i * 80}>
                <details className="glass rounded-xl gold-border p-5 group cursor-pointer">
                  <summary className="flex items-center justify-between font-display text-lg text-foreground list-none">
                    {f.q}
                    <ChevronRight className="h-5 w-5 text-accent transition-bounce group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT & SOCIAL */}
      <section className="py-6">
        <div className="container grid md:grid-cols-3 gap-6">
          <Reveal animation="scale-in">
            <a href="https://www.google.com/maps/place/8%C2%B009'53.1%22N+77%C2%B025'21.5%22E/@8.166278,77.4177849,1642m/data=!3m1!1e3!4m4!3m3!8m2!3d8.16475!4d77.4226417?hl=en&entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="block glass-strong rounded-2xl p-8 gold-border hover-lift h-full">
              <MapPin className="h-10 w-10 text-accent mb-4" />
              <div className="font-display text-xl text-gold-gradient mb-2">Visit Us</div>
              <p className="text-sm text-muted-foreground">Park Road, Carmel High Street, Ponnapa Nadar Colony, Nagercoil</p>
            </a>
          </Reveal>
          <Reveal animation="scale-in" delay={120}>
            <a href="tel:08667662606" className="block glass-strong rounded-2xl p-8 gold-border hover-lift h-full">
              <Phone className="h-10 w-10 text-accent mb-4" />
              <div className="font-display text-xl text-gold-gradient mb-2">Call / WhatsApp</div>
              <p className="text-sm text-muted-foreground">08667662606</p>
              <p className="text-xs text-accent mt-2">Tap to call instantly</p>
            </a>
          </Reveal>
          <Reveal animation="scale-in" delay={240}>
            <div className="glass-strong rounded-2xl p-8 gold-border hover-lift h-full">
              <Sparkles className="h-10 w-10 text-accent mb-4" />
              <div className="font-display text-xl text-gold-gradient mb-2">Follow Us</div>
              <p className="text-sm text-muted-foreground mb-4">Stay updated with daily tactics & wins.</p>
              <div className="flex gap-3">
                <a href="https://www.instagram.com/little_champion_chess_academy/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold hover:scale-110 transition-bounce">
                  <Instagram className="h-5 w-5 text-accent-foreground" />
                </a>
                <a href="https://www.facebook.com/share/1QEZRNeBFx/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold hover:scale-110 transition-bounce">
                  <Facebook className="h-5 w-5 text-accent-foreground" />
                </a>
                <a href="https://youtube.com/@lcca16" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold hover:scale-110 transition-bounce">
                  <Youtube className="h-5 w-5 text-accent-foreground" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-6">
        <div className="container">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden gold-border shadow-elegant">
              <img src={champion} alt="Young chess champion with trophy" className="absolute inset-0 w-full h-full object-cover" width={1024} height={1280} loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-royal-deep/95 via-royal-deep/80 to-royal-deep/30" />
              <div className="relative p-6 md:p-10 text-center max-w-3xl mx-auto">
                <Users className="h-10 w-10 text-accent mb-4 mx-auto" />
                <h2 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient mb-4">
                  Begin Your Royal Journey
                </h2>
                <p className="text-foreground/90 mb-4 mx-auto max-w-xl">
                  Join Little Champion Chess Academy today and let your child take the first step towards becoming a future grandmaster.
                </p>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <Button variant="gold" size="xl" className="gap-2"><Crown className="h-5 w-5" /> Join Now on WhatsApp</Button>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AFFORDABLE FEES + COURSE CTA */}
      <section className="py-6">
        <div className="container max-w-5xl">
          <Reveal>
            <div className="text-center mb-6">
              <div className="text-accent text-xs tracking-[0.3em] mb-3">PRICING & PROMISE</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gold-gradient">
                Best Chess Academy in Nagercoil with Affordable Fees
              </h2>
              <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
                Premium coaching shouldn't cost a premium. Our chess classes in Nagercoil and
                online programs across India are priced so every family can join — with a
                free demo class, no long-term lock-in, and 6 days of weekly practice included.
              </p>
              <div className="mt-4">
                <Link to="/courses" className="text-accent hover:underline font-medium">
                  Explore all chess courses →
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal animation="fade-in">
            <CourseCTA
              title="Three ways to start today"
              description="Pick the option that fits you best — every CTA opens a real human on WhatsApp."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Index;

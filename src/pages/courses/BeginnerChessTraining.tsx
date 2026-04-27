import { Link } from "react-router-dom";
import { Sparkles, Map, Target, Trophy } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { faqJsonLd, SITE_URL } from "@/lib/seo";
import pieces from "@/assets/pieces-faceoff.jpg";

const faqs = [
  {
    q: "I have zero chess experience — is this course really for me?",
    a: "Yes. Our beginner chess training assumes no prior knowledge. Lesson 1 covers the board, piece names and how each piece moves.",
  },
  {
    q: "How long does the beginner program take?",
    a: "Most students complete the beginner roadmap in about 8–12 weeks of regular practice — though you can attend up to six classes per week to progress faster.",
  },
  {
    q: "Can I take beginner chess classes near me in Nagercoil?",
    a: "Yes. Beginner chess classes are available in person at our Nagercoil, Suchindram and Kottaram branches, or live online if you're elsewhere in India.",
  },
  {
    q: "What will I be able to do after the beginner course?",
    a: "You'll know all the rules, recognise common tactics (pin, fork, skewer), play a sound opening, and feel ready for your first rated tournament.",
  },
];

const BeginnerChessTraining = () => (
  <>
    <Seo
      title="Beginner Chess Training Online & Nagercoil | LCCA"
      description="Beginner chess training from absolute basics — rules, tactics, openings and your first wins. Available in Nagercoil and online across India with personal coaching."
      canonical={`${SITE_URL}/courses/beginner-chess-training`}
      jsonLd={faqJsonLd(faqs)}
    />

    <PageHero
      title="Beginner Chess Training"
      subtitle="Start your chess journey with confidence — a step-by-step beginner program built for first-time players."
      image={pieces}
    />

    <section className="py-6">
      <div className="container max-w-4xl">
        <Reveal>
          <article className="space-y-6 text-foreground/90 leading-relaxed">
            <div className="text-accent text-xs tracking-[0.3em] flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> ZERO TO TOURNAMENT-READY
            </div>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              The Friendliest Beginner Chess Course in Tamil Nadu
            </h2>
            <p>
              If you've ever searched for "beginner chess classes near me", you'll know how
              hard it is to find a course that's actually built for true beginners. Most
              clubs assume you already know how the pieces move. We don't. Our beginner
              chess training program walks you through every concept from the very first
              move — patiently, visually, and with lots of practice.
            </p>
            <p>
              You can take the program in person at our Nagercoil branches or live online
              from anywhere in India. Either way, you get the same coaches, the same
              curriculum and the same friendly community of new chess players.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              The Beginner Roadmap
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Map, title: "Stage 1 · Foundations", desc: "Board setup, piece movement, check, checkmate, stalemate." },
                { icon: Target, title: "Stage 2 · Tactics", desc: "Pin, fork, skewer, double attack, basic mating patterns." },
                { icon: Sparkles, title: "Stage 3 · Openings", desc: "Opening principles and a simple, sound opening repertoire." },
                { icon: Trophy, title: "Stage 4 · First Tournament", desc: "Rated practice games, time management and post-game analysis." },
              ].map((s) => (
                <div key={s.title} className="glass rounded-xl gold-border p-4">
                  <s.icon className="h-6 w-6 text-accent mb-2" />
                  <div className="font-display text-lg text-gold-gradient">{s.title}</div>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              How We Teach Absolute Beginners
            </h2>
            <p>
              Each beginner session has the same comforting structure: a short concept
              demonstration, a guided puzzle round, and a supervised practice game. Coaches
              review your moves and give specific, encouraging feedback — so you always know
              what to improve next. There are no silly questions and no rushing.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Where to Take Beginner Chess Classes
            </h2>
            <p>
              In Kanyakumari district, attend in person at our
              <Link to="/courses/chess-classes-nagercoil" className="text-accent hover:underline"> chess classes in Nagercoil</Link>.
              Children aged 5–14 may prefer the dedicated
              <Link to="/courses/chess-classes-for-kids" className="text-accent hover:underline"> chess classes for kids</Link>.
              From elsewhere in India, join our
              <Link to="/courses/online-chess-coaching-india" className="text-accent hover:underline"> online chess coaching</Link>.
              Compare every option on the <Link to="/courses" className="text-accent hover:underline">Courses page</Link>.
            </p>
            <p>
              Curious about the academy first? Read our story on the <Link to="/about" className="text-accent hover:underline">About page</Link> or
              browse student wins on the <Link to="/achievements" className="text-accent hover:underline">Achievements page</Link>.
            </p>
          </article>
        </Reveal>

        <Reveal animation="fade-in">
          <div className="mt-8">
            <CourseCTA
              title="Take your first move with confidence"
              description="Book a free beginner demo class — we'll teach the very first lesson and answer all your questions."
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8">
            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient text-center mb-4">
              FAQs — Beginner Chess Training
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="glass rounded-xl gold-border p-5 cursor-pointer">
                  <summary className="font-display text-lg text-foreground list-none cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-muted-foreground text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </>
);

export default BeginnerChessTraining;
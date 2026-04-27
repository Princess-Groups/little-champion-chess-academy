import { Link } from "react-router-dom";
import { Baby, Brain, Star, Smile, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { faqJsonLd, SITE_URL } from "@/lib/seo";
import kid from "@/assets/kid-playing.jpg";

const faqs = [
  {
    q: "What is the right age to start chess classes for kids?",
    a: "Most children can start at age 5 or 6. Our beginner kids' modules use stories, puzzles and games so even very young children stay engaged.",
  },
  {
    q: "Do you teach chess to kids in Nagercoil specifically?",
    a: "Yes. Our chess classes for kids in Nagercoil run at all three branches — Nagercoil, Suchindram and Kottaram — six days a week.",
  },
  {
    q: "How does chess help my child academically?",
    a: "Studies show chess improves focus, memory, pattern recognition and problem solving — which translates to better performance in maths, reading and exams.",
  },
  {
    q: "Will my child play in tournaments?",
    a: "Yes. After 2–3 months of regular training, kids start playing rated practice games and online tournaments to build real competitive experience.",
  },
];

const ChessClassesForKids = () => (
  <>
    <Seo
      title="Chess Classes for Kids in Nagercoil | LCCA"
      description="Fun, structured chess classes for kids in Nagercoil. Build focus, confidence and tournament-ready skills with experienced coaches at Little Champion Chess Academy."
      canonical={`${SITE_URL}/courses/chess-classes-for-kids`}
      jsonLd={faqJsonLd(faqs)}
    />

    <PageHero
      title="Chess Classes for Kids"
      subtitle="A playful, structured chess program for children — from first move to first trophy."
      image={kid}
    />

    <section className="py-6">
      <div className="container max-w-4xl">
        <Reveal>
          <article className="space-y-6 text-foreground/90 leading-relaxed">
            <div className="text-accent text-xs tracking-[0.3em] flex items-center gap-2">
              <Baby className="h-4 w-4" /> AGES 5 – 14 · NAGERCOIL & ONLINE
            </div>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Why Kids Love Our Chess Program
            </h2>
            <p>
              Children are natural strategists — they just need the right environment.
              Our chess classes for kids in Nagercoil turn complex ideas into stories,
              puzzles and friendly mini-tournaments. Within weeks, even shy beginners are
              confidently calling out moves, spotting tactics and asking for "one more game".
            </p>
            <p>
              At Little Champion Chess Academy, we believe every child can become a champion
              with the right coaching. That's why we run small batches, give personal
              attention and adapt our pace to each student.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Benefits of Chess for Kids
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {[
                { icon: Brain, t: "Sharper focus and concentration in school" },
                { icon: Star, t: "Better problem-solving and critical thinking" },
                { icon: Smile, t: "Patience, sportsmanship and emotional control" },
                { icon: CheckCircle2, t: "Confidence to handle tough situations" },
              ].map((b) => (
                <li key={b.t} className="flex items-start gap-2">
                  <b.icon className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span>{b.t}</span>
                </li>
              ))}
            </ul>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              How the Kids' Curriculum Is Structured
            </h2>
            <p>
              We split the kids' program into three friendly stages. Little Champions
              (ages 5–7) learn the pieces through stories and visual puzzles. Junior
              Champions (ages 8–11) build tactics, openings and basic endgames. Pre-Tournament
              Champions (ages 12–14) move into rated play, opening repertoires and deeper
              middle-game ideas.
            </p>
            <p>
              Every class includes a teaching segment, a guided puzzle round and supervised
              play. Parents get regular updates on progress, and our coaches highlight what
              to practise at home.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Chess Classes for Kids in Nagercoil — and Online
            </h2>
            <p>
              Local families attend in-person at our Nagercoil, Suchindram and Kottaram
              branches — see directions on the <Link to="/location" className="text-accent hover:underline">Location page</Link>.
              Children outside Kanyakumari can join the same curriculum through our
              <Link to="/courses/online-chess-coaching-india" className="text-accent hover:underline"> online chess coaching for India</Link>.
            </p>
            <p>
              Brand new to chess? Start with our gentle <Link to="/courses/beginner-chess-training" className="text-accent hover:underline">beginner chess training</Link> path,
              or jump straight into the local <Link to="/courses/chess-classes-nagercoil" className="text-accent hover:underline">chess classes in Nagercoil</Link>.
              You can also browse all <Link to="/courses" className="text-accent hover:underline">chess courses</Link>.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              What Parents Say
            </h2>
            <p>
              "My son's focus has transformed since joining LCCA. The coaches treat every
              child like a future grandmaster." — Priya R., parent in Nagercoil. See more
              proud moments on our <Link to="/achievements" className="text-accent hover:underline">Achievements page</Link>.
            </p>
          </article>
        </Reveal>

        <Reveal animation="fade-in">
          <div className="mt-8">
            <CourseCTA
              title="Give your child a royal head start"
              description="Book a free demo class for your child today — no chess experience needed."
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8">
            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient text-center mb-4">
              FAQs — Chess Classes for Kids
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

export default ChessClassesForKids;
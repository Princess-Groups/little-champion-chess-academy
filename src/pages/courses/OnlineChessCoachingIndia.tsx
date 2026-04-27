import { Link } from "react-router-dom";
import { Globe2, Video, Wifi, BookOpen } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { faqJsonLd, SITE_URL } from "@/lib/seo";
import board from "@/assets/board-topdown.jpg";

const faqs = [
  {
    q: "Can I join online chess coaching from anywhere in India?",
    a: "Yes. Our online chess coaching is open to students across India — Tamil Nadu, Kerala, Karnataka, Maharashtra, Delhi and beyond. All you need is a stable internet connection.",
  },
  {
    q: "What platform do you use for online chess classes?",
    a: "We teach over Zoom or Google Meet, with live boards on Lichess for analysis and rated practice games.",
  },
  {
    q: "Do you offer one-to-one online chess coaching?",
    a: "Yes, both small-group and one-to-one online chess coaching plans are available. Book a free demo and we'll suggest the best fit for your child's level.",
  },
  {
    q: "How is online coaching different from in-person classes?",
    a: "The curriculum and coaches are the same. Online sessions add the convenience of learning from home and a strong digital library of recorded puzzles and lessons.",
  },
];

const OnlineChessCoachingIndia = () => (
  <>
    <Seo
      title="Online Chess Coaching in India | LCCA Academy"
      description="Live online chess coaching for students across India. Structured curriculum, experienced coaches, rated practice games and personal attention from Little Champion Chess Academy."
      canonical={`${SITE_URL}/courses/online-chess-coaching-india`}
      jsonLd={faqJsonLd(faqs)}
    />

    <PageHero
      title="Online Chess Coaching India"
      subtitle="Live, structured chess coaching delivered to students across India — from your living room."
      image={board}
    />

    <section className="py-6">
      <div className="container max-w-4xl">
        <Reveal>
          <article className="space-y-6 text-foreground/90 leading-relaxed">
            <div className="text-accent text-xs tracking-[0.3em] flex items-center gap-2">
              <Globe2 className="h-4 w-4" /> LIVE · ALL INDIA · ALL LEVELS
            </div>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              World-Class Online Chess Coaching, Made in Tamil Nadu
            </h2>
            <p>
              Little Champion Chess Academy is one of the best chess coaching institutes in
              Tamil Nadu — and our online chess coaching brings that same quality to students
              all across India. Whether you're in Chennai, Bengaluru, Hyderabad, Mumbai or
              a small town searching for "beginner chess classes near me", you can join the
              same royal curriculum we teach in Nagercoil.
            </p>
            <p>
              Live online sessions are taught by the same experienced coaches who train our
              local champions. Every session is interactive: theory, puzzles, guided
              analysis and supervised practice games on Lichess.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              How Our Online Chess Classes Work
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Video, t: "Live Zoom / Meet sessions" },
                { icon: Wifi, t: "Lichess for play & analysis" },
                { icon: BookOpen, t: "Themed weekly modules" },
              ].map((s) => (
                <div key={s.t} className="glass rounded-xl gold-border p-4 text-center">
                  <s.icon className="h-6 w-6 text-accent mx-auto mb-2" />
                  <div className="font-display text-base text-gold-gradient">{s.t}</div>
                </div>
              ))}
            </div>
            <p>
              You'll get a clear weekly roadmap, homework puzzles, and rated games against
              students at your level. Parents receive periodic progress reports.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Who Is This Course For?
            </h2>
            <p>
              Our online chess coaching India program suits absolute beginners, school-age
              kids, and intermediate players preparing for tournaments. If you're brand new,
              start with <Link to="/courses/beginner-chess-training" className="text-accent hover:underline">beginner chess training</Link>.
              Younger learners may prefer the dedicated
              <Link to="/courses/chess-classes-for-kids" className="text-accent hover:underline"> chess classes for kids</Link>.
              Local families in Kanyakumari can also attend
              <Link to="/courses/chess-classes-nagercoil" className="text-accent hover:underline"> chess classes in Nagercoil</Link> in person.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Why Choose LCCA for Online Chess Coaching
            </h2>
            <p>
              We've trained over 1000 students and consistently produce tournament winners.
              Our online plans are affordable, flexible (six days of classes per week to
              choose from) and built around small batches so coaches can give every learner
              personal attention.
            </p>
            <p>
              See real student wins on the <Link to="/achievements" className="text-accent hover:underline">Achievements page</Link>,
              or learn about our coaching philosophy on the <Link to="/about" className="text-accent hover:underline">About page</Link>.
              Browse the full <Link to="/courses" className="text-accent hover:underline">chess courses catalog</Link> to compare options.
            </p>
          </article>
        </Reveal>

        <Reveal animation="fade-in">
          <div className="mt-8">
            <CourseCTA
              title="Start online chess coaching from anywhere in India"
              description="Book a free demo class and meet your future coach — completely online."
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8">
            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient text-center mb-4">
              FAQs — Online Chess Coaching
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

export default OnlineChessCoachingIndia;
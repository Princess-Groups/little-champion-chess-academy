import { Link } from "react-router-dom";
import { MapPin, Calendar, Users, Trophy, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { faqJsonLd, SITE_URL } from "@/lib/seo";
import classroom from "@/assets/classroom.jpg";

const faqs = [
  {
    q: "Where in Nagercoil are the chess classes held?",
    a: "Our main branch is at Park Road, Carmel High Street, Ponnapa Nadar Colony, Nagercoil. We also run sessions at Suchindram and Santhaiyadi, Kottaram. Full directions are on our Location page.",
  },
  {
    q: "What are the class timings?",
    a: "Classes run Tuesday to Sunday from 5:30 PM to 7:30 PM. Mondays are closed.",
  },
  {
    q: "Do you offer affordable chess classes for families in Nagercoil?",
    a: "Yes. We keep our chess classes in Nagercoil affordable while still giving every student personal attention. Tap Book Free Demo Class to learn about the current fee plans.",
  },
  {
    q: "Are these classes only for kids?",
    a: "No. We coach kids, teenagers and adult beginners. The same structured curriculum is adapted to each student's age and level.",
  },
];

const ChessClassesNagercoil = () => (
  <>
    <Seo
      title="Chess Classes in Nagercoil | LCCA Chess Academy"
      description="Affordable chess classes in Nagercoil at Little Champion Chess Academy. 6 days a week, personal attention, and coaching until you reach championship level."
      canonical={`${SITE_URL}/courses/chess-classes-nagercoil`}
      jsonLd={faqJsonLd(faqs)}
    />

    <PageHero
      title="Chess Classes in Nagercoil"
      subtitle="Premium in-person chess training in the heart of Nagercoil, Kanyakumari, Tamil Nadu."
      image={classroom}
    />

    <section className="py-6">
      <div className="container max-w-4xl">
        <Reveal>
          <article className="space-y-6 text-foreground/90 leading-relaxed">
            <div className="text-accent text-xs tracking-[0.3em] flex items-center gap-2">
              <MapPin className="h-4 w-4" /> NAGERCOIL · KANYAKUMARI · TAMIL NADU
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              The Best Chess Academy in Nagercoil
            </h2>
            <p>
              Looking for the best chess academy in Nagercoil? Little Champion Chess Academy
              has trained over 1000 students from Nagercoil, Suchindram, Kottaram and the
              wider Kanyakumari district. Our chess classes in Nagercoil combine classical
              chess wisdom with a modern, child-friendly teaching method — and we keep
              going until every student reaches championship level.
            </p>
            <p>
              Many parents in Tamil Nadu search for affordable chess classes that still feel
              premium. That's exactly the gap we fill: small batches, personal attention from
              experienced coaches, six days of practice every week, and a clear path from
              beginner to tournament player.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              What Our Nagercoil Chess Course Covers
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {[
                "Piece movement, basic rules and first checkmates",
                "Tactical patterns: pin, fork, skewer, discovered attack",
                "Opening principles and a beginner-friendly opening repertoire",
                "Middle-game planning and positional ideas",
                "Essential endgames: king & pawn, rook endings",
                "Rated practice games and weekly puzzle drills",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Why Parents Choose LCCA in Nagercoil
            </h2>
            <p>
              Chess is more than a hobby — it sharpens focus, patience and decision-making.
              Our students consistently report better concentration in school and stronger
              problem-solving skills. As one of the top-rated chess academies in Nagercoil,
              we treat every child as a future grandmaster from day one.
            </p>
            <p>
              We run three branches across Kanyakumari district so families never have to
              travel far. Visit the <Link to="/location" className="text-accent hover:underline">Location page</Link> for
              addresses and directions to our Nagercoil, Suchindram and Kottaram branches.
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Class Schedule & Format
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Calendar, label: "Days", value: "Tue – Sun" },
                { icon: Users, label: "Batch Size", value: "Small groups" },
                { icon: Trophy, label: "Tournaments", value: "Monthly rated" },
              ].map((s) => (
                <div key={s.label} className="glass rounded-xl gold-border p-4 text-center">
                  <s.icon className="h-6 w-6 text-accent mx-auto mb-2" />
                  <div className="text-xs tracking-widest text-muted-foreground uppercase">{s.label}</div>
                  <div className="font-display text-lg text-gold-gradient">{s.value}</div>
                </div>
              ))}
            </div>

            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">
              Best Chess Academy in Nagercoil with Affordable Fees
            </h2>
            <p>
              Our pricing is designed so that great chess coaching in Tamil Nadu stays within
              reach for every family. Fees are paid month-to-month with no long-term lock-in,
              and the free demo class lets you try before you commit. See real student
              results on our <Link to="/achievements" className="text-accent hover:underline">Achievements page</Link>,
              or read about our coaching philosophy on the <Link to="/about" className="text-accent hover:underline">About page</Link>.
            </p>
            <p>
              Prefer a different format? Browse all our <Link to="/courses" className="text-accent hover:underline">chess courses</Link> —
              including <Link to="/courses/chess-classes-for-kids" className="text-accent hover:underline">chess classes for kids</Link>,
              <Link to="/courses/online-chess-coaching-india" className="text-accent hover:underline"> online chess coaching for India</Link>,
              and our <Link to="/courses/beginner-chess-training" className="text-accent hover:underline">beginner chess training</Link> program.
            </p>
          </article>
        </Reveal>

        <Reveal animation="fade-in">
          <div className="mt-8">
            <CourseCTA
              title="Ready to start chess in Nagercoil?"
              description="Join now or book a free demo class — see why families across Kanyakumari trust LCCA."
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8">
            <h2 className="font-display text-2xl md:text-3xl text-gold-gradient text-center mb-4">
              FAQs — Chess Classes in Nagercoil
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="glass rounded-xl gold-border p-5 group cursor-pointer">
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

export default ChessClassesNagercoil;
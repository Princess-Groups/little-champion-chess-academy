import { Link } from "react-router-dom";
import { Crown, MapPin, Baby, Globe2, Sparkles, ChevronRight, GraduationCap } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { faqJsonLd, SITE_URL } from "@/lib/seo";
import classroom from "@/assets/classroom.jpg";

const courses = [
  {
    to: "/courses/chess-classes-nagercoil",
    icon: MapPin,
    title: "Chess Classes in Nagercoil",
    desc: "Local, in-person chess training in Nagercoil with personal attention and 6 days of weekly practice.",
  },
  {
    to: "/courses/chess-classes-for-kids",
    icon: Baby,
    title: "Chess Classes for Kids",
    desc: "Fun, age-appropriate chess classes for kids in Nagercoil — from first move to first trophy.",
  },
  {
    to: "/courses/online-chess-coaching-india",
    icon: Globe2,
    title: "Online Chess Coaching India",
    desc: "Live online chess coaching for students across India with structured curriculum and rated practice.",
  },
  {
    to: "/courses/beginner-chess-training",
    icon: Sparkles,
    title: "Beginner Chess Training",
    desc: "A step-by-step beginner chess program — rules, tactics, openings and your very first wins.",
  },
];

const faqs = [
  {
    q: "Which chess course is right for my child?",
    a: "If you live near Nagercoil and want in-person classes, choose Chess Classes in Nagercoil. For ages 5–12 we recommend Chess Classes for Kids. Students outside Nagercoil can pick Online Chess Coaching India, and complete newcomers should start with Beginner Chess Training.",
  },
  {
    q: "How many classes are held each week?",
    a: "Little Champion Chess Academy runs 6 days of classes per week (Tuesday to Sunday) so students can attend as often as they need until they reach championship level.",
  },
  {
    q: "Do you offer a free demo chess class?",
    a: "Yes. We offer a free demo class so parents and students can experience our coaching style before joining. Tap Book Free Demo Class to schedule on WhatsApp.",
  },
  {
    q: "Are the courses suitable for absolute beginners?",
    a: "Absolutely. Our Beginner Chess Training and Chess Classes for Kids start from piece movement, basic rules and simple checkmates — no prior chess knowledge required.",
  },
];

const Courses = () => (
  <>
    <Seo
      title="Chess Courses in Nagercoil & Online | Little Champion"
      description="Explore chess courses at Little Champion Chess Academy — chess classes in Nagercoil, chess classes for kids, online chess coaching India, and beginner chess training."
      canonical={`${SITE_URL}/courses`}
      jsonLd={faqJsonLd(faqs)}
    />

    <PageHero
      title="Chess Courses"
      subtitle="Pick a path — from your first move in Nagercoil to live online coaching across India."
      image={classroom}
    />

    <section className="py-6">
      <div className="container max-w-5xl">
        <Reveal>
          <div className="text-center mb-6">
            <div className="text-accent text-xs tracking-[0.3em] mb-3 inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4" /> COURSE CATALOG
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gold-gradient">
              Best Chess Coaching in Tamil Nadu — Choose Your Course
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Every course follows the same royal curriculum: structured weekly modules,
              personal attention from experienced coaches, and rated practice games.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {courses.map((c, i) => (
            <Reveal key={c.to} animation="scale-in" delay={i * 100}>
              <Link
                to={c.to}
                className="group block glass-strong rounded-2xl gold-border p-6 hover-lift h-full"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-gold group-hover:scale-110 transition-bounce">
                    <c.icon className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl text-gold-gradient mb-1">{c.title}</h3>
                    <p className="text-sm text-foreground/85 leading-relaxed">{c.desc}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-accent text-sm font-medium">
                      Learn more <ChevronRight className="h-4 w-4 transition-bounce group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal animation="fade-in">
          <div className="mt-8">
            <CourseCTA
              title="Not sure which course to pick?"
              description="Book a free demo class and our coaches will recommend the best fit for your child's age and chess level."
            />
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-6">
      <div className="container max-w-3xl">
        <Reveal>
          <div className="text-center mb-4">
            <div className="text-accent text-xs tracking-[0.3em] mb-3">FAQ</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gold-gradient">
              Frequently Asked Questions
            </h2>
          </div>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} animation="fade-in" delay={i * 60}>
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
  </>
);

export default Courses;
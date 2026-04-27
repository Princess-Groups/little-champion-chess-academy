import { MapPin, Phone, Clock, Crown } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import CourseCTA from "@/components/CourseCTA";
import { localBusinessJsonLd, SITE_URL } from "@/lib/seo";
import classroom from "@/assets/classroom.jpg";
import cinematic from "@/assets/cinematic-chess.jpg";
import BranchesMap from "@/components/BranchesMap";

const Location = () => (
  <>
    <Seo
      title="Visit LCCA — Chess Academy in Nagercoil, Tamil Nadu"
      description="Find Little Champion Chess Academy branches in Nagercoil, Suchindram & Kottaram, Kanyakumari, Tamil Nadu. Address, map, phone and class timings."
      canonical={`${SITE_URL}/location`}
      jsonLd={localBusinessJsonLd}
    />
    <PageHero title="Find Us" subtitle="Visit the royal home of Little Champion Chess Academy." image={classroom} />

    <section className="py-6 relative overflow-hidden">
      <img src={cinematic} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15 animate-drift" loading="lazy" />
      <div className="absolute inset-0 bg-background/85" />
      <div className="container relative grid gap-6 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-stretch overflow-hidden">
        <Reveal animation="slide-in-left" className="min-w-0">
          <div className="glass-strong rounded-2xl p-8 gold-border h-full">
            <div className="text-accent text-xs tracking-[0.3em] mb-3">CONTACT</div>
            <h2 className="font-display text-4xl text-gold-gradient mb-4">Chess Academy in Nagercoil, Kanyakumari, Tamil Nadu</h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                  <MapPin className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <div className="font-display text-lg text-foreground mb-1">Main Branch — Nagercoil</div>
                  <p className="text-muted-foreground leading-relaxed">
                    Park Road, Carmel High Street,<br />
                    Ponnapa Nadar Colony,<br />
                    Nagercoil
                  </p>
                  <a
                    href="https://www.google.com/maps/place/8%C2%B009'53.1%22N+77%C2%B025'21.5%22E/@8.16475,77.4200668,654m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d8.16475!4d77.4226417?hl=en&entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank" rel="noopener noreferrer"
                    className="text-accent hover:underline text-sm mt-1 inline-block"
                  >
                    View on Maps →
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                  <MapPin className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <div className="font-display text-lg text-foreground mb-1">Branch — Suchindram</div>
                  <p className="text-muted-foreground leading-relaxed">
                    Karkad Road,<br />
                    Near P.R Hospital,<br />
                    Suchindram
                  </p>
                  <a
                    href="https://www.google.com/maps/place/8%C2%B009'17.5%22N+77%C2%B028'08.2%22E/@8.1548733,77.4663651,654m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d8.1548733!4d77.46894?hl=en&entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank" rel="noopener noreferrer"
                    className="text-accent hover:underline text-sm mt-1 inline-block"
                  >
                    View on Maps →
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                  <MapPin className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <div className="font-display text-lg text-foreground mb-1">Santhaiyadi, Kottaram</div>
                  <p className="text-muted-foreground leading-relaxed">
                    Santhaiyadi, Kottaram,<br />
                    Santhaiyadi Post,<br />
                    Near by Santhayadi Ammankovil,<br />
                    Pin Code: 629703
                  </p>
                  <a
                    href="https://www.google.com/maps/place/8%C2%B006'40.5%22N+77%C2%B030'57.3%22E/@8.1112517,77.5133334,654m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d8.1112517!4d77.5159083?hl=en&entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank" rel="noopener noreferrer"
                    className="text-accent hover:underline text-sm mt-1 inline-block"
                  >
                    View on Maps →
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                  <Phone className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <div className="font-display text-lg text-foreground mb-1">Phone</div>
                  <a href="tel:08667662606" className="text-accent hover:underline">08667662606</a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                  <Clock className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <div className="font-display text-lg text-foreground mb-1">Class Timings</div>
                  <ul className="text-muted-foreground space-y-1">
                    <li><span className="text-accent">Tuesday – Sunday:</span> 5:30 PM – 7:30 PM</li>
                    <li><span className="text-accent">Monday:</span> Closed</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://wa.me/918667662606?text=Hello!%20I%20am%20interested%20to%20join" target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="lg" className="gap-2"><Crown className="h-5 w-5" /> Join Now</Button>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal animation="slide-in-right" className="min-w-0">
          <div className="relative z-0 isolate rounded-2xl overflow-hidden gold-border shadow-elegant h-[360px] sm:h-[430px] xl:h-full min-h-[360px]">
            <BranchesMap />
            <div className="absolute top-3 left-3 z-[2] flex flex-col gap-1 pointer-events-none">
              <span className="bg-gold-gradient text-accent-foreground text-xs font-display px-3 py-1 rounded-full shadow-gold">
                1 · Nagercoil
              </span>
              <span className="bg-gold-gradient text-accent-foreground text-xs font-display px-3 py-1 rounded-full shadow-gold">
                2 · Suchindram
              </span>
              <span className="bg-gold-gradient text-accent-foreground text-xs font-display px-3 py-1 rounded-full shadow-gold">
                3 · Kottaram
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-6">
      <div className="container max-w-5xl">
        <CourseCTA
          title="Visit a branch or join from anywhere"
          description="Drop by for a free demo class in Nagercoil, or join our online chess coaching from anywhere in India."
        />
      </div>
    </section>
  </>
);

export default Location;

import { Crown, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE_TEL, WHATSAPP_DEMO, WHATSAPP_JOIN } from "@/lib/seo";

type Props = {
  /** Optional eyebrow/title shown above the CTA buttons. */
  title?: string;
  /** Optional supporting copy. */
  description?: string;
  className?: string;
};

/**
 * Reusable call-to-action block used across course pages and SEO sections.
 * Renders three primary actions: Join Now, Book Free Demo, Contact Us.
 */
const CourseCTA = ({ title, description, className }: Props) => (
  <div className={`glass-strong rounded-2xl gold-border p-6 md:p-8 text-center ${className ?? ""}`}>
    {title && (
      <h3 className="font-display text-2xl md:text-3xl text-gold-gradient mb-2">{title}</h3>
    )}
    {description && (
      <p className="text-foreground/85 max-w-2xl mx-auto mb-6">{description}</p>
    )}
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a href={WHATSAPP_JOIN} target="_blank" rel="noopener noreferrer">
        <Button variant="gold" size="lg" className="gap-2">
          <Crown className="h-5 w-5" /> Join Now
        </Button>
      </a>
      <a href={WHATSAPP_DEMO} target="_blank" rel="noopener noreferrer">
        <Button variant="outlineGold" size="lg" className="gap-2">
          <MessageCircle className="h-5 w-5" /> Book Free Demo Class
        </Button>
      </a>
      <a href={PHONE_TEL}>
        <Button variant="outlineGold" size="lg" className="gap-2">
          <Phone className="h-5 w-5" /> Contact Us Today
        </Button>
      </a>
    </div>
  </div>
);

export default CourseCTA;
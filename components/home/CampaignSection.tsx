import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { photo } from "@/data/images";
import type { Campaign } from "@/data/banners";

const toneClasses: Record<Campaign["tone"], { bg: string; text: string; sub: string; cta: string }> = {
  blue: {
    bg: "bg-electric-blue",
    text: "text-pure-white",
    sub: "text-pure-white/80",
    cta: "bg-pure-white text-ink-black hover:bg-ink-black hover:text-pure-white",
  },
  black: {
    bg: "bg-ink-black",
    text: "text-pure-white",
    sub: "text-pure-white/75",
    cta: "bg-pure-white text-ink-black hover:bg-electric-blue hover:text-pure-white",
  },
  coral: {
    bg: "bg-coral-red",
    text: "text-ink-black",
    sub: "text-ink-black/75",
    cta: "bg-ink-black text-pure-white hover:bg-pure-white hover:text-ink-black",
  },
  lavender: {
    bg: "bg-soft-lavender",
    text: "text-ink-black",
    sub: "text-ink-black/75",
    cta: "bg-ink-black text-pure-white hover:bg-pure-white hover:text-ink-black",
  },
};

/**
 * Full-width editorial campaign block: big photo on one side, bold text +
 * CTA on the other, solid single-accent background. Reused for the Wanita,
 * Pria, and Sale campaign sections on the homepage; accepts optional
 * `children` rendered below (e.g. the sale product showcase).
 */
export function CampaignSection({
  campaign,
  imageSide = "left",
  children,
}: {
  campaign: Campaign;
  imageSide?: "left" | "right";
  children?: ReactNode;
}) {
  const tone = toneClasses[campaign.tone];
  const imageFirst = imageSide === "left";

  return (
    <section className={`${tone.bg} py-16 md:py-24`}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12">
          <div className={`relative aspect-[4/5] w-full overflow-hidden ${imageFirst ? "md:order-1" : "md:order-2"}`}>
            <Image
              src={photo(campaign.image, 1400)}
              alt={campaign.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 55vw"
            />
          </div>
          <div className={imageFirst ? "md:order-2" : "md:order-1"}>
            <p className={`label-tag text-xs ${tone.sub}`}>{campaign.label}</p>
            <h2 className={`font-heading mt-4 text-balance text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl ${tone.text}`}>
              {campaign.title}
            </h2>
            <p className={`mt-5 max-w-md text-sm leading-relaxed md:text-base ${tone.sub}`}>{campaign.subtitle}</p>
            <Link
              href={campaign.href}
              className={`mt-8 inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold transition ${tone.cta}`}
            >
              {campaign.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {children && <div className="mt-14 md:mt-20">{children}</div>}
      </div>
    </section>
  );
}

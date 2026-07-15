import Image from "next/image";
import { Star } from "lucide-react";
import { reviews, reviewAvatar } from "@/data/reviews";
import { getProductBySlug } from "@/data/products";
import { SectionHeader } from "./SectionHeader";

export function ReviewSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16">
      <SectionHeader
        eyebrow="Kata Mereka"
        title="Review pelanggan"
        description="Cerita jujur dari pembeli yang sudah belanja di MONO Studio."
      />
      <div className="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible">
        {reviews.slice(0, 8).map((review) => {
          const product = getProductBySlug(review.productSlug);
          return (
            <div
              key={review.id}
              className="w-[78vw] shrink-0 border border-cool-grey bg-pure-white p-5 sm:w-[45vw] md:w-auto"
            >
              <div className="flex items-center gap-1 text-ink-black">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`h-3.5 w-3.5 ${index < review.rating ? "fill-current" : "fill-none text-cool-grey"}`}
                  />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-black/85">&ldquo;{review.comment}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3 border-t border-cool-grey pt-4">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden">
                  <Image src={reviewAvatar(review, 100)} alt={review.name} fill className="object-cover" sizes="36px" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink-black">{review.name}</p>
                  <p className="truncate text-xs text-muted">
                    {review.location} · {product?.name}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

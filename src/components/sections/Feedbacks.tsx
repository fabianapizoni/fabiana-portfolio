"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { resultPrints } from "@/lib/data/placeholders";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { Carousel, CarouselItem } from "@/components/ui/Carousel";
import { QuoteIcon } from "@/components/ui/icons";

export function Feedbacks() {
  const { t } = useLanguage();
  const prints = resultPrints;

  return (
    <Section id="feedbacks">
      <SectionHeading eyebrow={t.feedbacks.eyebrow} title={t.feedbacks.title} />
      <Carousel prevLabel={t.feedbacks.prev} nextLabel={t.feedbacks.next}>
        {t.feedbacks.testimonials.map((item, i) => (
          <CarouselItem key={`t-${i}`} className="w-[85%] sm:w-[48%] lg:w-[32%]">
            <figure className="flex h-full min-h-[16rem] flex-col rounded-3xl bg-surface p-7">
              <QuoteIcon className="text-accent" />
              <blockquote className="mt-4 flex-1 font-display text-xl leading-snug">{item.quote}</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">{item.author}</span>
                <span className="text-muted"> · {item.brand}</span>
              </figcaption>
            </figure>
          </CarouselItem>
        ))}
        {prints.map((p, i) => (
          <CarouselItem key={`p-${i}`} className="w-[85%] sm:w-[48%] lg:w-[32%]">
            <figure className="flex h-full min-h-[16rem] flex-col justify-center rounded-3xl bg-surface p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" className="w-full rounded-2xl" />
              <figcaption className="mt-3 text-center text-xs text-muted">{t.feedbacks.printsTitle}</figcaption>
            </figure>
          </CarouselItem>
        ))}
      </Carousel>
    </Section>
  );
}

import { About } from "@/components/sections/About";
import { Differentials } from "@/components/sections/Differentials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Regions } from "@/components/sections/Regions";
import { Services } from "@/components/sections/Services";
import { Team } from "@/components/sections/Team";
import { Testimonials } from "@/components/sections/Testimonials";
import { Urgency } from "@/components/sections/Urgency";
import { testimonials } from "@/config/content";
import { buildLocalBusinessJsonLd, serializeJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  // Numeração das seções (01, 02…) gerada na ordem em que aparecem.
  let counter = 0;
  const next = () => String(++counter).padStart(2, "0");

  return (
    <>
      <Hero />
      <About index={next()} />
      <Services index={next()} />
      <Differentials index={next()} />
      <Team index={next()} />
      <Gallery index={next()} />
      {testimonials.length > 0 ? <Testimonials index={next()} /> : null}
      <Regions index={next()} />
      <Urgency index={next()} />
      <Faq index={next()} />
      <FinalCta />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildLocalBusinessJsonLd()),
        }}
      />
    </>
  );
}

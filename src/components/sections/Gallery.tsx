import { Camera } from "lucide-react";

import { GalleryClient } from "@/components/sections/GalleryClient";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gallery } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { galleryPlaceholders } from "@/config/visuals";
import { cn } from "@/lib/cn";
import { revealAt } from "@/lib/motion";
import { keepHyphenated } from "@/lib/no-break";
import { getGalleryPhotos } from "@/lib/photos";

const shapeClasses = {
  tall: "aspect-[4/5] sm:row-span-2 sm:aspect-auto",
  standard: "aspect-[4/3] sm:aspect-auto",
} as const;

/** Estado inicial da galeria: quadros reservados, no estilo de folha de contato. */
function GalleryPlaceholders() {
  return (
    <ul className="mt-14 grid gap-4 sm:auto-rows-[13rem] sm:grid-cols-2 lg:mt-16 lg:auto-rows-[14rem] lg:grid-cols-3 lg:gap-5">
      {galleryPlaceholders.map((frame, i) => (
        <li
          key={frame.label}
          className={cn(
            "reveal bg-hatch crop-marks relative overflow-hidden rounded-3xl border border-navy-700/10 bg-ice-200",
            shapeClasses[frame.shape],
          )}
          style={revealAt(i % 3)}
        >
          <div className="absolute inset-0 grid place-items-center p-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="grid size-11 place-items-center rounded-full border border-navy-700/25 bg-white/80 text-navy-700">
                <Camera className="size-5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <p className="eyebrow text-navy-700">{keepHyphenated(frame.label)}</p>
              <p className="text-sm text-muted">{gallery.emptyBadge}</p>
            </div>
          </div>
          <span
            aria-hidden="true"
            className="eyebrow absolute right-5 top-4 tabular-nums text-navy-700/60 [--eyebrow-size:0.6875rem]"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Gallery({ index }: { index: string }) {
  const photos = getGalleryPhotos();
  const hasPhotos = photos.length > 0;

  return (
    <Section id={sectionIds.gallery} tone="ice" labelledBy="galeria-titulo">
      <Container>
        <SectionHeading
          id="galeria-titulo"
          index={index}
          eyebrow={gallery.eyebrow}
          title={hasPhotos ? gallery.titleWithPhotos : gallery.titleEmpty}
          lead={hasPhotos ? gallery.leadWithPhotos : gallery.leadEmpty}
        />

        {hasPhotos ? <GalleryClient photos={photos} /> : <GalleryPlaceholders />}
      </Container>
    </Section>
  );
}

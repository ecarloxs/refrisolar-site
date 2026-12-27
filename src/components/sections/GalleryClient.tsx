"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useRef, useState, type PointerEvent } from "react";

import { gallery } from "@/config/content";
import { cn } from "@/lib/cn";
import type { GalleryPhoto } from "@/lib/photos";

interface GalleryClientProps {
  photos: GalleryPhoto[];
}

const SWIPE_DISTANCE = 50;

export function GalleryClient({ photos }: GalleryClientProps) {
  const [category, setCategory] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerStart = useRef<number | null>(null);

  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const photo of photos) seen.set(photo.category, photo.categoryLabel);
    return Array.from(seen, ([key, label]) => ({ key, label }));
  }, [photos]);

  const visible = useMemo(
    () =>
      category === "all"
        ? photos
        : photos.filter((photo) => photo.category === category),
    [photos, category],
  );

  const current = openIndex !== null ? visible[openIndex] : null;

  function openAt(index: number) {
    setOpenIndex(index);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function step(direction: 1 | -1) {
    setOpenIndex((value) => {
      if (value === null || visible.length === 0) return value;
      return (value + direction + visible.length) % visible.length;
    });
  }

  function onPointerDown(event: PointerEvent) {
    pointerStart.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent) {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(distance) < SWIPE_DISTANCE) return;
    step(distance < 0 ? 1 : -1);
  }

  return (
    <>
      {categories.length > 1 ? (
        <div
          role="group"
          aria-label="Filtrar fotos por categoria"
          className="mt-10 flex flex-wrap gap-2"
        >
          {[{ key: "all", label: gallery.allLabel }, ...categories].map((item) => {
            const selected = category === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setCategory(item.key)}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors",
                  selected
                    ? "border-navy-700 bg-navy-700 text-white"
                    : "border-navy-700/20 bg-white text-navy-700 hover:border-navy-700",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5 [&>li]:mb-4 lg:[&>li]:mb-5">
        {visible.map((photo, i) => (
          <li key={photo.id} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => openAt(i)}
              aria-label={`Ampliar foto: ${photo.caption}`}
              className="group relative block w-full overflow-hidden rounded-3xl border border-navy-700/10 bg-ice-200 text-left shadow-card"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw"
                quality={75}
                className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-navy-950/85 to-transparent px-5 pb-4 pt-12 text-white">
                <span className="text-sm font-semibold leading-snug">
                  {photo.caption}
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-frost-500 group-hover:text-navy-950">
                  <Maximize2 className="size-4" aria-hidden="true" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Galeria de fotos ampliada"
        onClose={() => setOpenIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {current ? (
          <div
            className="grid h-full grid-rows-[auto_1fr_auto]"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p
                className="eyebrow tabular-nums text-frost-300"
                aria-live="polite"
              >
                {String((openIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(visible.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Fechar galeria"
                className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative min-h-0 touch-pan-y px-3 sm:px-16"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <Image
                key={current.id}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                quality={90}
                className="pop-in object-contain"
              />

              {visible.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Foto anterior"
                    className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-navy-950/60 text-white backdrop-blur transition-colors hover:bg-white/20 sm:left-4"
                  >
                    <ChevronLeft className="size-6" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Próxima foto"
                    className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-navy-950/60 text-white backdrop-blur transition-colors hover:bg-white/20 sm:right-4"
                  >
                    <ChevronRight className="size-6" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <p className="px-6 py-4 text-center text-sm text-muted-dark">
              {current.caption}
            </p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

import Image from "next/image";
import { Camera } from "lucide-react";
import type { ReactNode } from "react";

import { photoSlots, type PhotoSlotKey } from "@/config/visuals";
import { cn } from "@/lib/cn";
import { getSlotPhoto } from "@/lib/photos";

interface PhotoPlaceholderProps {
  label: string;
  /** Texto de apoio (ex.: "Foto real em breve"). */
  note?: string;
  /** Caminho do arquivo esperado: exibido somente durante o desenvolvimento. */
  hint?: string;
  className?: string;
}

/**
 * Espaço reservado para uma fotografia real. É decorativo: some para leitores
 * de tela e desaparece sozinho quando a foto é adicionada à pasta `public/photos`.
 */
export function PhotoPlaceholder({
  label,
  note,
  hint,
  className,
}: PhotoPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-hatch crop-marks relative grid h-full w-full place-items-center overflow-hidden bg-ice-200",
        className,
      )}
    >
      <div className="flex max-w-[16rem] flex-col items-center gap-3 px-6 text-center">
        <span className="grid size-12 place-items-center rounded-full border border-navy-700/25 bg-white/80 text-navy-700">
          <Camera className="size-5" strokeWidth={1.6} />
        </span>
        <p className="eyebrow text-navy-700">{label}</p>
        {note ? <p className="text-sm text-muted">{note}</p> : null}
        {hint && process.env.NODE_ENV !== "production" ? (
          <p className="break-all font-mono text-[0.7rem] text-muted">{hint}</p>
        ) : null}
      </div>
    </div>
  );
}

interface PhotoSlotProps {
  slot: PhotoSlotKey;
  sizes: string;
  className?: string;
  /** Carrega imediatamente (imagem acima da dobra). */
  eager?: boolean;
  /** Conteúdo exibido quando ainda não há foto real. */
  fallback?: ReactNode;
}

/** Foto real de um espaço fixo do site (hero, responsável, equipe). */
export function PhotoSlot({
  slot,
  sizes,
  className,
  eager = false,
  fallback,
}: PhotoSlotProps) {
  const photo = getSlotPhoto(slot);
  const config = photoSlots[slot];

  if (!photo) {
    return (
      fallback ?? (
        <PhotoPlaceholder
          label={config.placeholderLabel}
          note="Foto real em breve"
          hint={`public/photos/${config.file}.jpg`}
        />
      )
    );
  }

  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      quality={90}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

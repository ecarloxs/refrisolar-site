import Image from "next/image";

import { business } from "@/config/business";
import { getLogo, getLogoOnDark, isStackedLogo, type BrandAsset } from "@/lib/brand";
import { cn } from "@/lib/cn";

interface LogoProps {
  /** Superfície onde o logotipo será aplicado. */
  surface?: "light" | "dark";
  /** Classes de altura para logotipo horizontal. A largura segue a proporção do arquivo. */
  className?: string;
  /**
   * Classes de altura para quando o arquivo do logotipo for vertical ou
   * quadrado (símbolo acima do nome). Nesse formato, a altura do logotipo
   * horizontal deixaria o nome ilegível.
   */
  stackedClassName?: string;
  /** Carrega imediatamente (logotipo acima da dobra). */
  eager?: boolean;
}

const alt = `${business.name} — ${business.segment}`;

function LogoImage({
  asset,
  className,
  stackedClassName,
  eager,
}: {
  asset: BrandAsset;
  className: string;
  stackedClassName?: string;
  eager: boolean;
}) {
  const stacked = isStackedLogo(asset);

  return (
    <Image
      src={asset.src}
      alt={alt}
      width={asset.width}
      height={asset.height}
      quality={90}
      loading={eager ? "eager" : "lazy"}
      className={cn("w-auto max-w-full object-contain object-left", stacked ? (stackedClassName ?? className) : className)}
    />
  );
}

/**
 * SOLUÇÃO PROVISÓRIA: texto simples, sem símbolo, exibido apenas enquanto o
 * arquivo original do logotipo não estiver em `public/brand/`.
 * Não recria nem imita o logotipo da empresa.
 */
function ProvisionalWordmark({
  surface,
  className,
}: {
  surface: "light" | "dark";
  className: string;
}) {
  const dark = surface === "dark";

  return (
    <span
      data-provisional-logo
      className={cn("inline-flex flex-col justify-center leading-none", className)}
    >
      <span
        className={cn(
          "text-[1.4rem] font-extrabold tracking-[0.03em]",
          dark ? "text-white" : "text-navy-700",
        )}
        style={{ fontStretch: "118%" }}
      >
        REFRISOLAR
      </span>
      <span
        className={cn(
          "mt-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.2em]",
          dark ? "text-frost-300" : "text-aqua-700",
        )}
      >
        Refrigeração e Climatização
      </span>
    </span>
  );
}

/**
 * Logotipo da Refrisolar.
 *
 * - Fundo claro: usa `public/brand/logo.*` como está.
 * - Fundo escuro: usa `logo-branco.*` se existir; caso contrário, aplica o
 *   logotipo original sobre uma placa clara, preservando as cores originais.
 */
export function Logo({
  surface = "light",
  className = "h-10",
  stackedClassName,
  eager = false,
}: LogoProps) {
  const logo = getLogo();

  if (surface === "light") {
    return logo ? (
      <LogoImage
        asset={logo}
        className={className}
        stackedClassName={stackedClassName}
        eager={eager}
      />
    ) : (
      <ProvisionalWordmark surface="light" className={className} />
    );
  }

  const onDark = getLogoOnDark();
  if (onDark) {
    return (
      <LogoImage
        asset={onDark}
        className={className}
        stackedClassName={stackedClassName}
        eager={eager}
      />
    );
  }

  if (logo) {
    return (
      <span className="inline-flex rounded-2xl bg-ice-100 px-5 py-3.5 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.8)]">
        <LogoImage
          asset={logo}
          className={className}
          stackedClassName={stackedClassName}
          eager={eager}
        />
      </span>
    );
  }

  return <ProvisionalWordmark surface="dark" className={className} />;
}

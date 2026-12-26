import Image from "next/image";
import type { Screenshot } from "@/data/projects";

export function ProjectFigure({ image, lead = false }: { image: Screenshot; lead?: boolean }) {
  const { src, width, height, alt, mobile, caption } = image;

  return (
    <figure className="project-figure">
      <picture>
        {mobile && (
          <source media="(max-width: 36rem)" srcSet={mobile.src} width={mobile.width} height={mobile.height} />
        )}
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          loading={lead ? "eager" : "lazy"}
          unoptimized
        />
      </picture>
      <figcaption>
        {caption} <a href={src} aria-label={`View full size. ${alt}`}>View full size</a>
      </figcaption>
    </figure>
  );
}

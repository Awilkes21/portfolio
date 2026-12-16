import Image from "next/image";

export function RelayFigure({ inStudy = false }: { inStudy?: boolean }) {
  return (
    <figure className="relay-figure">
      <div className="relay-print">
        <Image
          src="/projects/relay-compare.webp"
          alt="Relay’s side-by-side movement overlay and location heatmap for Tarik Skubal"
          width={1160}
          height={614}
          sizes={inStudy ? "(max-width: 800px) 88vw, 790px" : "(max-width: 700px) 88vw, 540px"}
          preload={!inStudy}
        />
      </div>
      <figcaption>Tarik Skubal’s pitch movement and location, April–May 2024 vs. 2025.</figcaption>
    </figure>
  );
}

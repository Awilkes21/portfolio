import Image from "next/image";

export function RelayFigure() {
  return (
    <figure className="relay-figure">
      <div className="relay-print">
        <Image
          src="/projects/relay-compare.webp"
          alt="Relay’s side-by-side movement overlay and location heatmap for Tarik Skubal"
          width={1160}
          height={614}
          sizes="(max-width: 800px) 90vw, 840px"
          preload
        />
      </div>
      <figcaption>
        Comparing Tarik Skubal’s pitch movement and location from April 1 to June 1 in 2024 and 2025.
        {" "}<a href="/projects/relay-compare.webp">View the full-size comparison</a>.
      </figcaption>
    </figure>
  );
}

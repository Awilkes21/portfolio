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
          preload
        />
      </div>
      <figcaption>
        Comparing Tarik Skubal’s pitch movement and location from April 1 to June 1 in 2024 and 2025.
        {inStudy && (
          <>
            {" "}
            <a href="/projects/relay-compare.webp">View the full-size comparison</a>.
          </>
        )}
      </figcaption>
    </figure>
  );
}

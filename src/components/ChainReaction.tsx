import styles from "./ChainReaction.module.css";

const files = "/projects/chain-reaction";

export function Gameplay() {
  return (
    <figure className={styles.reel}>
      <video
        aria-label="Chain Reaction gameplay, from the first circuit to a Redline victory"
        controls playsInline preload="none" width={1280} height={720}
        poster={files + "/chain-reaction.webp"}
      >
        <source src={files + "/chain-reaction.mp4"} type="video/mp4" />
        <track kind="captions" src={files + "/captions.vtt"} srcLang="en" label="English" />
      </video>
      <figcaption>
        <a href={files + "/chain-reaction.mp4"}>Watch gameplay (27s)</a>
        {" · "}The opening move on seed 9 and the Expert bot’s last two shots on seed 1.
      </figcaption>
      <details>
        <summary>How to replay the opening on Windows</summary>
        <p>On 64-bit Windows, extract the ZIP and open ChainReaction.exe. Choose New Run, select Standard, type 9 and click Play Seed.
          A new run replaces the current save.</p>
        <p>Click Charged 4 and right-click Twin 4. Move Bias one socket right, then place Dynamo in the first
          lower socket and click its OUT jack. Drag Fork just after Gain. The preview should read 66.
          Press Space to fire.</p>
      </details>
    </figure>
  );
}

export function EngineDiagram() {
  return (
    <figure className={styles.diagram}>
      <div className={styles.flow}>
        <div><strong>Player</strong>Move a part</div>
        <div><strong>Bot</strong>Try a layout</div>
        <div className={styles.engine}>
          <strong>C# simulation</strong>
          Resolve signals<br /> and energy costs
        </div>
        <div><strong>Godot</strong>Animate pulses</div>
        <div><strong>Lab</strong>Compare scores</div>
      </div>
      <figcaption>With the same state and inputs, both paths produce the same ordered events and score.</figcaption>
    </figure>
  );
}

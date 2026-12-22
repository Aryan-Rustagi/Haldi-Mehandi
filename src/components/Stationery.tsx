import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { EVENT_CONFIG } from "@/constants/event";
import { IndianLotusOrnament, MehendiMandala } from "./MandalaMotifs";
import styles from "./Stationery.module.css";

export function Petals() {
  return (
    <div className={styles.petals} aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <i key={i} style={{
          left: (i * 37) % 100 + "%",
          animationDelay: -i * 2.73 + "s",
          animationDuration: 11 + i % 7 + "s",
          width: 6 + i % 5 + "px",
        }} />
      ))}
    </div>
  );
}

interface EnvelopeProps {
  phase: "sealed" | "opening" | "open";
  onOpen: () => void;
  children: React.ReactNode;
  onFinish: () => void;
}

export function Envelope({ phase, onOpen, children, onFinish }: EnvelopeProps) {
  const opening = phase === "opening";
  const open = phase === "open";
  const cover = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = cover.current;
    if (!opening || !root) return;
    // A swipe should go straight to the invitation, even mid-animation.
    window.addEventListener("touchstart", onFinish, { passive: true, once: true });
    let frame = 0;
    const ctx = gsap.context(() => {
      const find = (name: string) => root.querySelector<HTMLElement>("." + styles[name])!;
      const letter = find("letter");
      const shell = [find("back"), find("pocket"), find("flap")];
      const rect = letter.getBoundingClientRect();
      const center = window.innerHeight / 2 - rect.top - rect.height / 2;
      const rise = Math.min(rect.height * .56, rect.top - 24);
      // Scale the live invitation without reflowing its text as the paper grows.
      const main = letter.querySelector("main")!;
      const top = main.querySelector(".arch-paper")!.getBoundingClientRect().top - rect.top - 16;
      const bottom = main.querySelector("h2")!.getBoundingClientRect().bottom - rect.top + 38;
      const scale = Math.min(1, rect.height / (bottom - top));
      // Size the sheet once. Reveal its edges without resizing the full page each frame.
      const insetY = (window.innerHeight - rect.height) / 2;
      const insetX = (window.innerWidth - rect.width) / 2;
      gsap.set(main, {
        scale, y: insetY - top * scale, xPercent: -50, transformOrigin: "50% 0",
      });
      gsap.set(letter, {
        width: window.innerWidth, height: window.innerHeight,
        left: letter.offsetLeft - insetX, top: letter.offsetTop - insetY,
        clipPath: `inset(${insetY}px ${insetX}px round 5px)`, visibility: "visible",
      });
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, onComplete: onFinish });



      // The flap passes behind the insert exactly as it turns edge-on.
      tl.to([find("intro"), find("hint")], { opacity: 0, duration: .55 }, 0)
        .to(find("seal"), { scale: .93, duration: .14 }, 0)
        .to(find("seal"), { y: -26, scale: 1.32, rotation: -18, opacity: 0, duration: .52 }, .14)
        .to(find("flap"), { rotationX: 90, duration: .52, ease: "power2.in" }, .34)
        .set(find("flap"), { zIndex: 0 }, .86)
        .to(find("flap"), { rotationX: 178, duration: .62, ease: "power2.out" }, .86)
        .to(letter, { y: -rise, rotation: -2, duration: 1.8 }, 1.02)
        .to(shell, { y: rect.height * .63, duration: 1.8 }, 1.02)
        .set(letter, { zIndex: 5 }, 2.82)
        .to(shell, { y: window.innerHeight + rect.height, duration: 1.25, ease: "power2.in" }, 2.82)
        .to(letter, { y: center, rotation: 0, duration: 1.4 }, 2.82)
        .to(letter, { clipPath: "inset(0px 0px round 0px)", duration: 1.85 }, 2.98)
        .to(main, { scale: 1, y: 0, duration: 1.85 }, 2.98);

      // Keep the opening on a real-time clock even if a slow frame stalls GSAP.
      if (matchMedia("(any-pointer: coarse), (max-width: 820px)").matches) {
        tl.pause();
        const start = performance.now();
        const advance = (now: number) => {
          const progress = Math.min(1, Math.max(0, (now - start) / 3100));
          tl.progress(progress);
          if (progress < 1) frame = requestAnimationFrame(advance);
        };
        frame = requestAnimationFrame(advance);
      }
    }, root);
    return () => {
      window.removeEventListener("touchstart", onFinish);
      cancelAnimationFrame(frame);
      ctx.revert();
    };
  }, [opening, onFinish]);
  return (
    <div ref={cover} className={open ? styles.unwrapped : styles.cover} data-opening={opening}>
      <div className={styles.frame} />
      <div className={styles.intro}>
        <IndianLotusOrnament className="mx-auto w-44" />
        <p className={styles.caption}>An invitation from the Rustagi family</p>
        <h1>Haldi <em>&amp;</em> Mehendi</h1>
      </div>
      <div className={styles.envelope}>
        <span className={styles.back} />
        <div className={styles.letter} inert={!open}>{children}</div>
        <span className={styles.pocket}><Filigree /></span>
        <span className={styles.flap}>
          <svg viewBox="0 0 500 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="silk" x2="0" y2="1">
                <stop stopColor="#20604b" /><stop offset="1" stopColor="#073426" />
              </linearGradient>
            </defs>
            <path d="M0 0H500L269 170Q250 184 231 170Z" fill="url(#silk)" stroke="#ecc47d" strokeWidth="2" />
            <path d="M10 7H490L268 160Q250 175 232 160Z" fill="none" stroke="#e9c783" strokeDasharray="2 4" />
            <g stroke="#d5ac62" fill="none" opacity=".45">
              {Array.from({length: 27}, (_, i) => (
                <path key={i} transform={`rotate(${(i - 13) * 7} 250 0)`} d="M250 0Q201 70 250 118Q299 70 250 0M250 45V132" />
              ))}
            </g>
          </svg>
        </span>
        <span className={styles.seal}><span>{EVENT_CONFIG.bride.monogram}</span></span>
        <button type="button" className={styles.opener} onClick={onOpen}
          disabled={opening} aria-label="Open the invitation" />
      </div>
      <div className={styles.hint}>
        <p className={styles.caption}>Tap the seal to open</p>
        <p>{EVENT_CONFIG.date.display}</p>
      </div>
    </div>
  );
}

export function Farewell() {
  return (
    <footer className={styles.farewell}>
      <div className={styles.frame} />
      <MehendiMandala className={styles.halo} />
      <div className={styles.message}>
        <IndianLotusOrnament className="mx-auto w-48" />
        <p>With Love,</p>
        <h2>The Rustagi Family</h2>
        <IndianLotusOrnament className="mx-auto w-48 rotate-180" />
      </div>
    </footer>
  );
}



function Filigree() {
  return (
    <svg className={styles.filigree} viewBox="0 0 500 310" preserveAspectRatio="none" aria-hidden="true">
      {[-1, 1].map(side => (
        <g key={side} transform={side === 1 ? undefined : "translate(500 0) scale(-1 1)"}
          stroke="#e5bf78" strokeWidth="1.2" fill="none">
          <path d="M16 208V273Q37 273 37 294H216M25 285Q65 243 119 262T187 243Q185 228 171 234Q161 242 174 246" />
          <path d="M26 286Q29 239 75 221Q99 211 104 230Q108 243 94 241Q86 239 93 232" />
          {[[39,261,-18],[55,235,-45],[67,257,25],[103,259,51],[143,265,52],[125,264,140]].map(([x,y,a]) => (
            <path key={x} transform={`translate(${x} ${y}) rotate(${a})`}
              d="M0 0Q-14 -18 0 -33Q14 -18 0 0M0 0V-22" fill="#d3ac5926" />
          ))}
          <g transform="translate(83 270)" fill="#163e32">
            {Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i*36})`} d="M0 0Q-11 -10 0 -21Q11 -10 0 0" />)}
            <circle r="6" fill="#dfac50" />
          </g>
          <path d="M222 294H240L250 284V304L240 294" fill="#d8ab5c" />
        </g>
      ))}
    </svg>
  );
}







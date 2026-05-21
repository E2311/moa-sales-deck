import { useEffect, useState } from "react";

export default function Opening({ onEnter }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const vis = (delay) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 1s ease ${delay}s, transform 1s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
  });

  return (
    <section
      id="opening"
      className="snap-section"
      style={{ overflow: "hidden", display: "flex", flexDirection: "column",
               justifyContent: "center", alignItems: "center" }}
    >
      {/* ── VIDEO BACKGROUND ── */}
      <div className="video-wrap" style={{ zIndex: 0 }}>
        {/*
          Replace VIDEO_ID below with any MOA YouTube video ID.
          Recommended: search "Mall of America official" on YouTube and grab the ID from the URL.
          Example: https://www.youtube.com/watch?v=ABC123  →  VIDEO_ID = ABC123
        */}
        <iframe
          src="https://www.youtube-nocookie.com/embed/VPIj1z8BLHY?autoplay=1&mute=1&loop=1&playlist=VPIj1z8BLHY&controls=0&showinfo=0&rel=0&disablekb=1&playsinline=1&modestbranding=1"
          title="Mall of America"
          allow="autoplay; encrypted-media; picture-in-picture"
          loading="lazy"
        />
      </div>

      {/* ── OVERLAYS ── */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "linear-gradient(to bottom, rgba(6,6,9,0.35) 0%, rgba(6,6,9,0.15) 40%, rgba(6,6,9,0.65) 80%, #060609 100%)",
      }} />
      <div style={{
        position: "absolute", inset: 0, zIndex: 2,
        background: "radial-gradient(ellipse at center, transparent 25%, rgba(6,6,9,0.45) 100%)",
      }} />

      {/* ── CONTENT ── */}
      <div style={{
        position: "relative", zIndex: 10,
        textAlign: "center", padding: "0 24px",
        maxWidth: "960px", width: "100%",
      }}>
        {/* Eyebrow */}
        <div style={{
          ...vis(0.2),
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: "16px", marginBottom: "32px",
        }}>
          <div style={{ width: "50px", height: "1px", background: "linear-gradient(to right, transparent, #C9A441)" }} />
          <span style={{ fontSize: "10px", letterSpacing: "0.45em", color: "#C9A441", fontFamily: "DM Sans, sans-serif" }}>
            BLOOMINGTON, MINNESOTA
          </span>
          <div style={{ width: "50px", height: "1px", background: "linear-gradient(to left, transparent, #C9A441)" }} />
        </div>

        {/* H1 — three-line stacked */}
        <div style={{ lineHeight: 0.88, marginBottom: "48px" }}>
          <h1 style={{
            ...vis(0.35),
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(52px, 10vw, 118px)",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            color: "#FAFAF8",
            display: "block",
          }}>
            The
          </h1>
          <h1 style={{
            ...vis(0.5),
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(52px, 10vw, 118px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            display: "block",
            background: "linear-gradient(130deg, #C9A441 0%, #E8C97A 45%, #C9A441 90%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Destination
          </h1>
          <h1 style={{
            ...vis(0.65),
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(52px, 10vw, 118px)",
            fontWeight: 300,
            fontStyle: "italic",
            letterSpacing: "-0.02em",
            color: "#FAFAF8",
            display: "block",
          }}>
            is the Destination
          </h1>
        </div>

        {/* Tagline */}
        <p style={{
          ...vis(0.8),
          fontFamily: "DM Sans, sans-serif",
          fontSize: "clamp(13px, 1.8vw, 17px)",
          fontWeight: 300,
          letterSpacing: "0.08em",
          color: "rgba(250,250,248,0.55)",
          maxWidth: "560px",
          margin: "0 auto 48px",
          lineHeight: 1.7,
        }}>
          North America's largest shopping and entertainment complex.
          A global stage for retail, sponsorship, and live experience.
        </p>

        {/* Stat strip */}
        <div style={{
          ...vis(1.0),
          display: "flex", gap: "0", justifyContent: "center",
          flexWrap: "wrap", borderTop: "1px solid rgba(201,164,65,0.2)",
          borderBottom: "1px solid rgba(201,164,65,0.2)",
          maxWidth: "640px", margin: "0 auto",
        }}>
          {[
            { n: "5.6M", u: "SQ FT" },
            { n: "520+", u: "STORES" },
            { n: "40M+", u: "ANNUAL VISITORS" },
            { n: "$2B+", u: "RETAIL SALES" },
          ].map((s, i) => (
            <div key={s.u} style={{
              flex: "1 1 120px",
              padding: "20px 16px",
              borderRight: i < 3 ? "1px solid rgba(201,164,65,0.2)" : "none",
              textAlign: "center",
            }}>
              <div style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(22px, 3.5vw, 34px)",
                fontWeight: 500,
                color: "#C9A441",
                lineHeight: 1,
                marginBottom: "6px",
              }}>
                {s.n}
              </div>
              <div style={{
                fontSize: "8px", letterSpacing: "0.3em",
                color: "rgba(250,250,248,0.4)",
                fontFamily: "DM Sans, sans-serif",
              }}>
                {s.u}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SCROLL CTA ── */}
      <button
        onClick={onEnter}
        style={{
          position: "absolute", bottom: "36px", left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10, background: "none", border: "none",
          cursor: "pointer", display: "flex", flexDirection: "column",
          alignItems: "center", gap: "8px",
          opacity: loaded ? 1 : 0, transition: "opacity 1s ease 1.6s",
        }}
      >
        <span style={{ fontSize: "8px", letterSpacing: "0.4em", color: "rgba(250,250,248,0.35)", fontFamily: "DM Sans, sans-serif" }}>
          EXPLORE
        </span>
        <div style={{
          width: "1px", height: "40px",
          background: "linear-gradient(to bottom, #C9A441, transparent)",
          animation: "scrollDrop 2.2s ease-in-out infinite",
        }} />
      </button>
    </section>
  );
}

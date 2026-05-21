import useInView from "../hooks/useInView";

const TIERS = [
  {
    tier: "Presenting Partner",
    icon: "◆",
    highlights: [
      "Property naming rights — seasonal or year-round",
      "Exclusive category ownership",
      "Center Court flagship activation space",
      "Digital takeover — all screens & social",
      "Custom content & co-branded campaigns",
      "VIP & hospitality access",
    ],
    reach: "40M+ impressions",
    color: "#C9A441",
  },
  {
    tier: "Category Partner",
    icon: "◈",
    highlights: [
      "Category exclusivity in your vertical",
      "Rotating activation zones (3–5 placements)",
      "Digital display network inclusion",
      "Event co-sponsorship opportunities",
      "Quarterly audience reporting",
    ],
    reach: "15M+ impressions",
    color: "#A8A8A8",
  },
  {
    tier: "Activation Partner",
    icon: "◇",
    highlights: [
      "Dedicated pop-up space (seasonal or event-tied)",
      "Digital promotion across MOA channels",
      "Co-branded social campaigns",
      "On-site experiential sampling rights",
    ],
    reach: "5M+ impressions",
    color: "#8B6914",
  },
];

const AUDIENCE_FACTS = [
  { stat: "68%",     label: "Female audience" },
  { stat: "54%",     label: "Ages 25–54" },
  { stat: "$75K+",   label: "Median HHI" },
  { stat: "3.2x",    label: "Avg visits / year" },
  { stat: "87%",     label: "Arrive intending to buy" },
  { stat: "91%",     label: "Recall branded activations" },
];

export default function Sponsorship() {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      id="sponsorship"
      className="snap-section"
      ref={ref}
      style={{
        background: "linear-gradient(180deg,#060609 0%,#0A0A10 60%,#060609 100%)",
        padding: "100px 0 80px",
        overflow: "hidden",
      }}
    >
      {/* Top gold rule */}
      <div style={{
        position: "absolute", top: 0, left: "40px", right: "40px",
        height: "1px",
        background: "linear-gradient(to right, transparent, rgba(201,164,65,0.4), transparent)",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 2 }}>

        {/* Header */}
        <div style={{
          marginBottom: "64px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.9s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div className="eyebrow">BRAND PARTNERSHIPS</div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(36px, 5.5vw, 68px)",
            fontWeight: 300, lineHeight: 1.05,
            color: "#FAFAF8", maxWidth: "600px",
          }}>
            Your brand.<br />
            <em style={{ color: "#C9A441" }}>40 million audiences.</em>
          </h2>
        </div>

        {/* Audience data strip */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "1px",
          background: "rgba(201,164,65,0.1)",
          border: "1px solid rgba(201,164,65,0.1)",
          marginBottom: "56px",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.8s ease 0.2s",
        }}>
          {AUDIENCE_FACTS.map((af, i) => (
            <div key={af.label} style={{
              background: "#060609",
              padding: "24px 20px",
              textAlign: "center",
              borderRight: i < AUDIENCE_FACTS.length - 1 ? "1px solid rgba(201,164,65,0.1)" : "none",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(16px)",
              transition: `all 0.7s ease ${0.25 + i * 0.07}s`,
            }}>
              <div style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(24px, 3vw, 36px)",
                fontWeight: 500, color: "#C9A441",
                lineHeight: 1, marginBottom: "8px",
              }}>
                {af.stat}
              </div>
              <div style={{ fontSize: "9px", letterSpacing: "0.25em", color: "rgba(250,250,248,0.4)" }}>
                {af.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>

        {/* Tier cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
          marginBottom: "48px",
        }}>
          {TIERS.map((t, i) => (
            <div
              key={t.tier}
              className="card-lift"
              style={{
                padding: "32px 28px",
                border: `1px solid ${t.color}30`,
                background: i === 0
                  ? "linear-gradient(135deg, rgba(201,164,65,0.07) 0%, rgba(201,164,65,0.02) 100%)"
                  : "#0A0A10",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(28px)",
                transition: `opacity 0.8s ease ${0.3 + i * 0.12}s, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${0.3 + i * 0.12}s`,
              }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: "6px",
              }}>
                <span style={{ fontSize: "22px", color: t.color }}>{t.icon}</span>
                {i === 0 && (
                  <span style={{
                    fontSize: "8px", letterSpacing: "0.3em",
                    color: "#C9A441", border: "1px solid rgba(201,164,65,0.3)",
                    padding: "3px 10px",
                  }}>
                    FLAGSHIP
                  </span>
                )}
              </div>
              <h3 style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "22px", fontWeight: 500,
                color: "#FAFAF8", marginBottom: "6px",
              }}>
                {t.tier}
              </h3>
              <div style={{
                fontSize: "11px", color: t.color,
                letterSpacing: "0.15em", marginBottom: "20px",
              }}>
                {t.reach.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {t.highlights.map((h) => (
                  <div key={h} style={{
                    display: "flex", gap: "10px", alignItems: "flex-start",
                    fontSize: "12px", color: "rgba(250,250,248,0.5)", lineHeight: 1.5,
                  }}>
                    <span style={{ color: t.color, fontSize: "8px", marginTop: "4px", flexShrink: 0 }}>▸</span>
                    {h}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Activation gallery note */}
        <div style={{
          padding: "24px 28px",
          border: "1px solid rgba(201,164,65,0.15)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap", gap: "16px",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.8s ease 0.7s",
        }}>
          <div>
            <div style={{ fontSize: "10px", letterSpacing: "0.3em", color: "rgba(250,250,248,0.4)", marginBottom: "6px" }}>
              PAST BRAND PARTNERS
            </div>
            <div style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "18px", color: "rgba(250,250,248,0.6)",
              letterSpacing: "0.05em",
            }}>
              Nike · Disney · Pepsi · Target · American Express · Samsung · Ford · Spotify · Red Bull · Amazon
            </div>
          </div>
          <button className="btn-gold" style={{ flexShrink: 0 }}>
            <span>START A CONVERSATION</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

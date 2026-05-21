import { useState } from "react";
import useInView from "../hooks/useInView";

const PATHS = [
  {
    id: "luxury",
    label: "Luxury & Premium",
    icon: "◆",
    tagline: "The address that elevates.",
    headline: "Join the most prestigious retail address in the Midwest.",
    body: "MOA's Luxury Collection is a curated wing of the nation's most discerning brands. The adjacency, the clientele, and the dwell time make this the most compelling luxury retail opportunity outside of major coastal markets. Your flagship here signals national relevance.",
    proof: [
      "Coach, Michael Kors, Hugo Boss, and Pandora anchor the floor",
      "Avg spend per visit for luxury shoppers: $320+",
      "Dedicated luxury concierge & valet",
    ],
    cta: "INQUIRE ABOUT LUXURY AVAILABILITY",
    spaces: "Limited flagship spaces from 1,200–8,000 sq ft",
  },
  {
    id: "flagship",
    label: "Flagship Retail",
    icon: "◈",
    tagline: "Flagship scale. National stage.",
    headline: "Build your most ambitious store concept here.",
    body: "MOA is the only US mall where a flagship store instantly achieves national visibility. 40M visitors per year means your store is a media property as much as a retail location. Brands use MOA flagships to test concepts, launch products, and tell their story at scale.",
    proof: [
      "Every category: fashion, tech, beauty, sporting goods, lifestyle",
      "Anchor positions available from 10,000–100,000+ sq ft",
      "Full buildout flexibility — raw shell available",
    ],
    cta: "EXPLORE FLAGSHIP OPPORTUNITIES",
    spaces: "Anchor positions from 10,000–150,000 sq ft",
  },
  {
    id: "fb",
    label: "Food & Beverage",
    icon: "◉",
    tagline: "Where diners become loyalists.",
    headline: "MOA's dining scene is a destination of its own.",
    body: "F&B tenants at MOA benefit from the longest dwell time of any US mall, proximity to two on-site hotels, and a visitor profile that actively plans meals as part of the trip. Whether you're a Michelin-aligned concept, a fast-casual disruptor, or a specialty café — this is where the Twin Cities discover their next obsession.",
    proof: [
      "3+ hour average visit = multiple F&B touchpoints per visit",
      "JW Marriott & Radisson Blu guests within walking distance",
      "High-visibility end-cap and atrium positions available",
    ],
    cta: "INQUIRE ABOUT F&B SPACES",
    spaces: "Restaurant spaces from 1,000–12,000 sq ft",
  },
  {
    id: "popup",
    label: "Pop-Up & Short-Term",
    icon: "◇",
    tagline: "Test, activate, and scale.",
    headline: "The fastest way to reach 40 million consumers.",
    body: "Short-term retail at MOA is the most efficient physical media buy in North American retail. Launch a new product, test a new market, deploy a DTC brand in the highest-traffic location in the Midwest — with full flexibility on duration and format.",
    proof: [
      "Leases from 30 days to 12 months",
      "Turnkey white-box spaces ready to go",
      "Dedicated pop-up marketing support from MOA team",
    ],
    cta: "BOOK A POP-UP INQUIRY",
    spaces: "Kiosks from 100 sq ft · Inline from 300–2,500 sq ft",
  },
];

export default function Leasing() {
  const [ref, inView] = useInView(0.1);
  const [active, setActive] = useState("luxury");

  const current = PATHS.find((p) => p.id === active);

  return (
    <section
      id="leasing"
      className="snap-section"
      ref={ref}
      style={{
        background: "#060609",
        padding: "100px 0 80px",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{
          marginBottom: "56px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.9s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div className="eyebrow">LEASING</div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(36px, 5.5vw, 68px)",
            fontWeight: 300, lineHeight: 1.05,
            color: "#FAFAF8", maxWidth: "620px",
          }}>
            Find your place<br />
            <em style={{ color: "#C9A441" }}>in the destination.</em>
          </h2>
        </div>

        {/* Tab selector */}
        <div style={{
          display: "flex", gap: "2px", flexWrap: "wrap",
          marginBottom: "40px",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.8s ease 0.25s",
        }}>
          {PATHS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              style={{
                padding: "10px 20px",
                background: active === p.id ? "#C9A441" : "transparent",
                border: "1px solid",
                borderColor: active === p.id ? "#C9A441" : "rgba(201,164,65,0.25)",
                color: active === p.id ? "#060609" : "rgba(250,250,248,0.5)",
                fontSize: "10px", letterSpacing: "0.2em",
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
                fontWeight: active === p.id ? 600 : 400,
                transition: "all 0.3s ease",
              }}
            >
              {p.label.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Active path detail */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "48px",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.6s ease 0.35s",
        }}
        className="leasing-grid"
        >
          {/* Left */}
          <div key={current.id} style={{
            animation: "fadeUp 0.5s cubic-bezier(0.23,1,0.32,1) forwards",
          }}>
            <div style={{
              fontSize: "11px", letterSpacing: "0.35em",
              color: "#C9A441", marginBottom: "12px",
            }}>
              {current.tagline.toUpperCase()}
            </div>
            <h3 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 400, color: "#FAFAF8",
              lineHeight: 1.2, marginBottom: "20px",
            }}>
              {current.headline}
            </h3>
            <p style={{
              fontSize: "14px", lineHeight: 1.85,
              color: "rgba(250,250,248,0.55)", marginBottom: "28px",
            }}>
              {current.body}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}>
              {current.proof.map((pr) => (
                <div key={pr} style={{
                  display: "flex", gap: "12px", alignItems: "flex-start",
                  fontSize: "13px", color: "rgba(250,250,248,0.6)", lineHeight: 1.5,
                }}>
                  <span style={{ color: "#C9A441", fontSize: "10px", marginTop: "3px", flexShrink: 0 }}>▸</span>
                  {pr}
                </div>
              ))}
            </div>
            <button className="btn-gold">
              <span>{current.cta}</span>
              <span>→</span>
            </button>
          </div>

          {/* Right: specs + contact card */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Space specs box */}
            <div style={{
              padding: "28px 24px",
              border: "1px solid rgba(201,164,65,0.15)",
              background: "rgba(201,164,65,0.03)",
            }}>
              <div style={{ fontSize: "9px", letterSpacing: "0.35em", color: "rgba(250,250,248,0.35)", marginBottom: "14px" }}>
                AVAILABLE SPACES
              </div>
              <div style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "22px", color: "#FAFAF8",
                lineHeight: 1.4, marginBottom: "20px",
              }}>
                {current.spaces}
              </div>
              {[
                ["Lease Type", "Direct with MOA Property Group"],
                ["Availability", "Contact leasing team"],
                ["Market", "Bloomington, MN — MSP Metro"],
                ["Traffic", "40M+ annual visitors"],
              ].map(([k, v]) => (
                <div key={k} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom: "1px solid rgba(201,164,65,0.08)",
                }}>
                  <span style={{ fontSize: "11px", color: "rgba(250,250,248,0.35)", letterSpacing: "0.1em" }}>
                    {k.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "12px", color: "rgba(250,250,248,0.65)", textAlign: "right" }}>
                    {v}
                  </span>
                </div>
              ))}
            </div>

            {/* Contact card */}
            <div style={{
              padding: "24px",
              background: "linear-gradient(135deg, rgba(201,164,65,0.08) 0%, rgba(201,164,65,0.02) 100%)",
              border: "1px solid rgba(201,164,65,0.25)",
            }}>
              <div style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "20px", color: "#FAFAF8",
                marginBottom: "8px", lineHeight: 1.3,
              }}>
                Ready to have the conversation?
              </div>
              <p style={{ fontSize: "12px", color: "rgba(250,250,248,0.45)", lineHeight: 1.7, marginBottom: "20px" }}>
                Our leasing team responds within 24 hours to qualified inquiries.
              </p>
              <div style={{
                fontSize: "11px", letterSpacing: "0.1em",
                color: "#C9A441", marginBottom: "4px",
              }}>
                leasing@mallofamerica.com
              </div>
              <div style={{ fontSize: "11px", color: "rgba(250,250,248,0.35)" }}>
                +1 (952) 883-8800
              </div>
            </div>
          </div>
        </div>

        {/* Responsive style injection */}
        <style>{`
          @media (max-width: 640px) {
            .leasing-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

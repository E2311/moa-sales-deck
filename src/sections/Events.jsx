import useInView from "../hooks/useInView";

const EVENT_TYPES = [
  {
    type: "Live Concerts & Performances",
    icon: "♪",
    cap: "12,000+",
    capLabel: "Capacity",
    desc: "World-class acts have graced MOA stages. From intimate sets to full arena-scale performances in the rotunda and event spaces.",
    examples: ["Major touring artists", "Holiday spectacular shows", "Comedy & standup nights", "Cultural performance series"],
  },
  {
    type: "Brand Activations",
    icon: "◈",
    cap: "150+",
    capLabel: "Events / Year",
    desc: "MOA is North America's #1 venue for high-traffic brand activations. Global brands deploy here for launches, sampling, and consumer engagement.",
    examples: ["Product launch events", "Experiential pop-ups", "Celebrity meet & greets", "Influencer & PR events"],
  },
  {
    type: "Corporate & Convention",
    icon: "◉",
    cap: "500K",
    capLabel: "Sq Ft Flex Space",
    desc: "Convention-grade event infrastructure. MOA's versatile halls and pre-function spaces handle trade shows, corporate summits, and private galas.",
    examples: ["Trade shows & expos", "Corporate summits", "Private galas & dinners", "Award ceremonies"],
  },
];

const PAST_EVENTS = [
  "Taylor Swift Fan Event", "NFL Draft Party", "NBA All-Star Activation",
  "Super Bowl 52 Host City Hub", "Vans BMX Comp", "Comic Con MN",
  "NCAA March Madness Watch Party", "Holiday Tree Lighting",
];

export default function Events({ onBooking }) {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      id="events"
      className="snap-section"
      ref={ref}
      style={{
        background: "#060609",
        padding: "100px 0 80px",
        overflow: "hidden",
      }}
    >
      {/* Ambient diagonal glow */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(135deg, rgba(201,164,65,0.04) 0%, transparent 50%, rgba(201,164,65,0.03) 100%)",
      }} />
      <div style={{
        position: "absolute", bottom: "-100px", left: "-100px",
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,164,65,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 2 }}>

        {/* Header */}
        <div style={{
          marginBottom: "72px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.9s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div className="eyebrow">EVENTS & PLATFORM</div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(36px, 5.5vw, 68px)",
            fontWeight: 300, lineHeight: 1.05,
            color: "#FAFAF8", maxWidth: "640px",
          }}>
            The stage for<br />
            <em style={{ color: "#C9A441" }}>what happens next.</em>
          </h2>
          <p style={{
            marginTop: "20px", fontSize: "14px",
            lineHeight: 1.85, color: "rgba(250,250,248,0.5)",
            maxWidth: "520px",
          }}>
            MOA is not just a retail property. It is a live entertainment and media platform — one of the highest-traffic venues in North America for concerts, brand moments, and cultural events.
          </p>
        </div>

        {/* Event type cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1px",
          background: "rgba(201,164,65,0.1)",
          border: "1px solid rgba(201,164,65,0.1)",
          marginBottom: "56px",
        }}>
          {EVENT_TYPES.map((e, i) => (
            <div
              key={e.type}
              className="card-lift"
              style={{
                background: "#060609",
                padding: "32px 28px",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(28px)",
                transition: `opacity 0.8s ease ${i * 0.13}s, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${i * 0.13}s`,
              }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "flex-start", marginBottom: "16px",
              }}>
                <span style={{ fontSize: "28px", color: "#C9A441", lineHeight: 1 }}>
                  {e.icon}
                </span>
                <div style={{ textAlign: "right" }}>
                  <div style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "32px", fontWeight: 500,
                    color: "#C9A441", lineHeight: 1,
                  }}>
                    {e.cap}
                  </div>
                  <div style={{
                    fontSize: "8px", letterSpacing: "0.25em",
                    color: "rgba(250,250,248,0.4)", marginTop: "3px",
                  }}>
                    {e.capLabel.toUpperCase()}
                  </div>
                </div>
              </div>
              <h3 style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "20px", fontWeight: 500,
                color: "#FAFAF8", marginBottom: "10px", lineHeight: 1.3,
              }}>
                {e.type}
              </h3>
              <p style={{ fontSize: "12px", color: "rgba(250,250,248,0.45)", lineHeight: 1.7, marginBottom: "20px" }}>
                {e.desc}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {e.examples.map((ex) => (
                  <div key={ex} style={{
                    display: "flex", alignItems: "center", gap: "8px",
                    fontSize: "11px", color: "rgba(250,250,248,0.4)",
                  }}>
                    <span style={{ color: "#C9A441", fontSize: "8px" }}>▸</span>
                    {ex}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Past events ticker */}
        <div style={{
          marginBottom: "48px",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.9s ease 0.5s",
        }}>
          <div style={{ fontSize: "9px", letterSpacing: "0.35em", color: "rgba(250,250,248,0.3)", marginBottom: "16px" }}>
            PAST HIGHLIGHTS
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {PAST_EVENTS.map((ev) => (
              <span key={ev} style={{
                padding: "7px 16px",
                background: "rgba(201,164,65,0.06)",
                border: "1px solid rgba(201,164,65,0.15)",
                fontSize: "11px", letterSpacing: "0.08em",
                color: "rgba(250,250,248,0.55)",
              }}>
                {ev}
              </span>
            ))}
          </div>
        </div>

        {/* Venue specs + CTA */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.9s ease 0.65s",
        }}>
          {/* Venue specs */}
          <div style={{
            padding: "28px 24px",
            border: "1px solid rgba(201,164,65,0.15)",
          }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#C9A441", marginBottom: "16px" }}>
              VENUE INFRASTRUCTURE
            </div>
            {[
              ["Main Rotunda",          "Open floor — 25,000 sq ft"],
              ["East Broadway Stage",   "Permanent stage, A/V production"],
              ["Garden Court",          "Skylit atrium, 5,000 capacity"],
              ["Conference Rooms",      "Private suites from 500–5,000 sq ft"],
              ["Outdoor Plaza",         "Summer activations & markets"],
            ].map(([name, detail]) => (
              <div key={name} style={{
                display: "flex", justifyContent: "space-between",
                padding: "10px 0",
                borderBottom: "1px solid rgba(201,164,65,0.07)",
                gap: "12px",
              }}>
                <span style={{ fontSize: "12px", color: "rgba(250,250,248,0.65)", flexShrink: 0 }}>{name}</span>
                <span style={{ fontSize: "11px", color: "rgba(250,250,248,0.35)", textAlign: "right" }}>{detail}</span>
              </div>
            ))}
          </div>

          {/* CTA block */}
          <div style={{
            padding: "28px 24px",
            background: "linear-gradient(135deg, rgba(201,164,65,0.07) 0%, rgba(201,164,65,0.02) 100%)",
            border: "1px solid rgba(201,164,65,0.2)",
            display: "flex", flexDirection: "column",
            justifyContent: "space-between",
          }}>
            <div>
              <div style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "32px", fontWeight: 300,
                color: "#FAFAF8", lineHeight: 1.2, marginBottom: "16px",
              }}>
                Ready to put your brand on<br />
                <em style={{ color: "#C9A441" }}>the biggest stage in the Midwest?</em>
              </div>
              <p style={{ fontSize: "13px", color: "rgba(250,250,248,0.45)", lineHeight: 1.7, marginBottom: "28px" }}>
                Our events team works directly with producers, promoters, agencies, and brand partners to bring experiences to life — at scale.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button className="btn-gold">
                <span>BOOK A VENUE INQUIRY</span>
                <span>→</span>
              </button>
              <button style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: "11px", letterSpacing: "0.2em",
                color: "rgba(250,250,248,0.4)", textAlign: "left",
                padding: 0, fontFamily: "DM Sans, sans-serif",
              }}>
                DOWNLOAD EVENT KIT ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

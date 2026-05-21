import useInView from "../hooks/useInView";

const STATS = [
  { n: "5.6M",    u: "Square Feet",          sub: "Largest mall in North America" },
  { n: "40M+",    u: "Annual Visitors",       sub: "More than Disneyland's US attendance" },
  { n: "520+",    u: "Retail Tenants",        sub: "Across 3 floors & all categories" },
  { n: "$2B+",    u: "Annual Retail Sales",   sub: "Total property commerce" },
  { n: "30M+",    u: "Regional Population",   sub: "Within a single day's drive" },
  { n: "11,000",  u: "Direct Employees",      sub: "40,000+ indirect jobs created" },
];

const DEMOS = [
  { label: "Avg. Visit Duration",   value: "3+ hrs" },
  { label: "International Visitors",value: "6M+ / yr" },
  { label: "States Represented",    value: "All 50" },
  { label: "Countries Represented", value: "90+" },
];

function Stat({ n, u, sub, delay, inView }) {
  return (
    <div style={{
      padding: "32px 28px",
      borderTop: "1px solid rgba(201,164,65,0.18)",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
    }}>
      <div style={{
        fontFamily: "Cormorant Garamond, serif",
        fontSize: "clamp(36px, 5vw, 64px)",
        fontWeight: 500,
        lineHeight: 1,
        background: "linear-gradient(135deg, #C9A441, #E8C97A)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        marginBottom: "8px",
      }}>
        {n}
      </div>
      <div style={{ fontSize: "11px", letterSpacing: "0.25em", color: "#FAFAF8", marginBottom: "6px" }}>
        {u.toUpperCase()}
      </div>
      <div style={{ fontSize: "12px", color: "rgba(250,250,248,0.4)", lineHeight: 1.5 }}>
        {sub}
      </div>
    </div>
  );
}

export default function WhyMOA() {
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="why"
      className="snap-section"
      ref={ref}
      style={{
        background: "linear-gradient(180deg,#060609 0%,#0D0D14 50%,#060609 100%)",
        padding: "100px 0 80px",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse at 15% 60%, rgba(201,164,65,0.05) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(201,164,65,0.04) 0%, transparent 50%)",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{
          marginBottom: "72px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.9s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div className="eyebrow">THE NUMBERS</div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(36px, 5.5vw, 68px)",
            fontWeight: 300, lineHeight: 1.1,
            color: "#FAFAF8", maxWidth: "620px",
          }}>
            A property that operates<br />
            <em style={{ color: "#C9A441" }}>like a small city</em>
          </h2>
        </div>

        {/* Stats grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1px",
          background: "rgba(201,164,65,0.12)",
          border: "1px solid rgba(201,164,65,0.12)",
          marginBottom: "60px",
        }}>
          {STATS.map((s, i) => (
            <div key={s.u} style={{ background: "#060609" }}>
              <Stat {...s} delay={i * 0.09} inView={inView} />
            </div>
          ))}
        </div>

        {/* Two-col narrative */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "48px",
          marginBottom: "48px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.9s ease 0.55s",
        }}>
          <div>
            <h3 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "24px", fontWeight: 400,
              color: "#FAFAF8", marginBottom: "14px", lineHeight: 1.3,
            }}>
              Strategic Location
            </h3>
            <p style={{ fontSize: "14px", lineHeight: 1.85, color: "rgba(250,250,248,0.55)" }}>
              Located in Bloomington, MN — minutes from Minneapolis–Saint Paul International Airport at the nexus of I-494. Accessible to 30M+ consumers within a day's drive. Visitors arrive from all 50 states and 90+ countries, making MOA a true global destination.
            </p>
          </div>
          <div>
            <h3 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "24px", fontWeight: 400,
              color: "#FAFAF8", marginBottom: "14px", lineHeight: 1.3,
            }}>
              The Visitor Profile
            </h3>
            <p style={{ fontSize: "14px", lineHeight: 1.85, color: "rgba(250,250,248,0.55)" }}>
              Average visit duration exceeds 3 hours. Household incomes span every bracket. MOA is uniquely positioned to serve luxury flagships, mid-market brands, and experiential concepts simultaneously — all under one roof, year-round.
            </p>
          </div>
        </div>

        {/* Demographics strip */}
        <div style={{
          display: "flex", gap: "0", flexWrap: "wrap",
          borderTop: "1px solid rgba(201,164,65,0.15)",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.9s ease 0.75s",
        }}>
          {DEMOS.map((d, i) => (
            <div key={d.label} style={{
              flex: "1 1 160px", padding: "24px 20px",
              borderRight: i < DEMOS.length - 1 ? "1px solid rgba(201,164,65,0.15)" : "none",
              textAlign: "center",
            }}>
              <div style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "28px", fontWeight: 500,
                color: "#C9A441", lineHeight: 1, marginBottom: "8px",
              }}>
                {d.value}
              </div>
              <div style={{ fontSize: "10px", letterSpacing: "0.25em", color: "rgba(250,250,248,0.4)" }}>
                {d.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

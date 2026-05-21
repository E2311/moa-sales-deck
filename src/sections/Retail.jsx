import useInView from "../hooks/useInView";

const BRANDS = [
  "Apple","Nike","Nordstrom","LEGO","H&M","Zara",
  "Louis Vuitton","Coach","Forever 21","Microsoft",
  "Sephora","Victoria's Secret","GameStop","Aeropostale",
  "American Eagle","Banana Republic","Gap","J.Crew",
];

const CATEGORIES = [
  { label: "Luxury & Premium",   count: "80+",  desc: "Designer flagships, premium watch & jewelry, prestige beauty" },
  { label: "Fashion & Apparel",  count: "200+", desc: "From global fast-fashion to specialty boutiques" },
  { label: "Food & Dining",      count: "50+",  desc: "Full-service restaurants, fast casual, specialty coffee" },
  { label: "Entertainment",      count: "30+",  desc: "Rides, attractions, experiences, gaming" },
  { label: "Home & Lifestyle",   count: "60+",  desc: "Furniture, décor, electronics, hobby" },
  { label: "Pop-Up & Specialty", count: "Flex", desc: "Short-term lease spaces with maximum foot traffic exposure" },
];

export default function Retail({ onLeasing }) {
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="retail"
      className="snap-section"
      ref={ref}
      style={{
        background: "#060609",
        padding: "100px 0 80px",
        overflow: "hidden",
      }}
    >
      {/* Background image strip */}
      <div style={{
        position: "absolute",
        right: 0, top: 0, bottom: 0,
        width: "38%",
        backgroundImage: "url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=900&q=75')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: inView ? 0.22 : 0,
        transition: "opacity 1.4s ease 0.3s",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, #060609 0%, transparent 60%)",
        }} />
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 2 }}>

        {/* Header */}
        <div style={{
          marginBottom: "64px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.9s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div className="eyebrow">RETAIL ENVIRONMENT</div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(36px, 5.5vw, 68px)",
            fontWeight: 300, lineHeight: 1.05,
            color: "#FAFAF8", maxWidth: "580px",
          }}>
            Three floors.<br />
            <em style={{ color: "#C9A441" }}>Every category.</em><br />
            One address.
          </h2>
        </div>

        {/* Category grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: "1px",
          background: "rgba(201,164,65,0.1)",
          border: "1px solid rgba(201,164,65,0.1)",
          marginBottom: "60px",
        }}>
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.label}
              className="card-lift"
              style={{
                background: "#060609",
                padding: "28px 24px",
                borderColor: "transparent",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.7s ease ${0.1 + i * 0.08}s, transform 0.7s cubic-bezier(0.23,1,0.32,1) ${0.1 + i * 0.08}s`,
              }}
            >
              <div style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(28px, 3.5vw, 40px)",
                fontWeight: 500,
                color: "#C9A441", lineHeight: 1, marginBottom: "6px",
              }}>
                {cat.count}
              </div>
              <div style={{
                fontSize: "11px", letterSpacing: "0.2em",
                color: "#FAFAF8", marginBottom: "10px",
              }}>
                {cat.label.toUpperCase()}
              </div>
              <div style={{ fontSize: "13px", color: "rgba(250,250,248,0.45)", lineHeight: 1.6 }}>
                {cat.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Brand ticker */}
        <div style={{
          opacity: inView ? 1 : 0,
          transition: "opacity 0.8s ease 0.7s",
          marginBottom: "48px",
        }}>
          <div style={{ fontSize: "9px", letterSpacing: "0.35em", color: "rgba(250,250,248,0.3)", marginBottom: "18px" }}>
            ANCHOR & KEY TENANTS
          </div>
          <div style={{
            display: "flex", flexWrap: "wrap", gap: "8px",
          }}>
            {BRANDS.map((b) => (
              <span key={b} style={{
                padding: "6px 16px",
                border: "1px solid rgba(201,164,65,0.2)",
                fontSize: "11px", letterSpacing: "0.15em",
                color: "rgba(250,250,248,0.5)",
                fontFamily: "DM Sans, sans-serif",
                transition: "all 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#C9A441";
                e.currentTarget.style.borderColor = "rgba(201,164,65,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(250,250,248,0.5)";
                e.currentTarget.style.borderColor = "rgba(201,164,65,0.2)";
              }}>
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Leasing CTA */}
        <div style={{
          opacity: inView ? 1 : 0,
          transition: "opacity 0.8s ease 0.9s",
        }}>
          <button className="btn-gold">
            <span>EXPLORE LEASING OPPORTUNITIES</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

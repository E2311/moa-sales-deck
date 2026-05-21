import useInView from "../hooks/useInView";

const ACTIONS = [
  {
    label: "Lease a Space",
    icon: "◆",
    desc: "Retail, flagship, F&B, pop-up, or luxury. Our leasing team is ready.",
    cta: "START LEASING INQUIRY",
    contact: "leasing@mallofamerica.com",
  },
  {
    label: "Sponsor & Activate",
    icon: "◈",
    desc: "Partner with MOA for sponsorships, brand activations, and co-branded campaigns.",
    cta: "CONNECT WITH PARTNERSHIPS",
    contact: "partnerships@mallofamerica.com",
  },
  {
    label: "Book an Event",
    icon: "◉",
    desc: "Concerts, conventions, brand launches, and corporate events at scale.",
    cta: "BOOK A VENUE",
    contact: "events@mallofamerica.com",
  },
];

export default function Closing() {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      id="contact"
      className="snap-section"
      ref={ref}
      style={{
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* Background */}
      <div
        className="img-bg"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1800&q=75')",
          opacity: 0.12,
        }}
      />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, #060609 0%, rgba(6,6,9,0.7) 40%, rgba(6,6,9,0.85) 100%)",
        zIndex: 1,
      }} />

      {/* Animated grid lines */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1, opacity: 0.04,
        backgroundImage: `
          linear-gradient(rgba(201,164,65,1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,164,65,1) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }} />

      <div style={{
        position: "relative", zIndex: 2,
        maxWidth: "1200px", margin: "0 auto",
        padding: "100px 40px 80px",
        width: "100%",
      }}>

        {/* Final headline */}
        <div style={{
          textAlign: "center",
          marginBottom: "80px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(32px)",
          transition: "all 1s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: "16px", marginBottom: "28px",
          }}>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, rgba(201,164,65,0.4))" }} />
            <span style={{ fontSize: "10px", letterSpacing: "0.4em", color: "#C9A441" }}>
              THE OPPORTUNITY
            </span>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, rgba(201,164,65,0.4))" }} />
          </div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(42px, 7vw, 96px)",
            fontWeight: 300, lineHeight: 0.95,
            color: "#FAFAF8",
          }}>
            You need to be<br />
            <span style={{
              background: "linear-gradient(130deg, #C9A441 0%, #E8C97A 50%, #C9A441 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontWeight: 700,
            }}>
              part of this.
            </span>
          </h2>
          <p style={{
            marginTop: "24px",
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(16px, 2vw, 22px)",
            fontStyle: "italic",
            color: "rgba(250,250,248,0.45)",
            maxWidth: "500px", margin: "24px auto 0",
            lineHeight: 1.6,
          }}>
            40 million visitors. Every category. One address.
            North America's most visited retail destination is ready for you.
          </p>
        </div>

        {/* Action cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
          marginBottom: "64px",
        }}>
          {ACTIONS.map((a, i) => (
            <div
              key={a.label}
              className="card-lift"
              style={{
                padding: "32px 28px",
                border: "1px solid rgba(201,164,65,0.18)",
                background: "rgba(6,6,9,0.8)",
                backdropFilter: "blur(8px)",
                display: "flex", flexDirection: "column",
                justifyContent: "space-between",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(28px)",
                transition: `opacity 0.8s ease ${0.2 + i * 0.12}s, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${0.2 + i * 0.12}s`,
              }}
            >
              <div>
                <span style={{ fontSize: "24px", color: "#C9A441", display: "block", marginBottom: "14px" }}>
                  {a.icon}
                </span>
                <h3 style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "26px", fontWeight: 500,
                  color: "#FAFAF8", marginBottom: "10px",
                }}>
                  {a.label}
                </h3>
                <p style={{
                  fontSize: "13px", color: "rgba(250,250,248,0.5)",
                  lineHeight: 1.7, marginBottom: "24px",
                }}>
                  {a.desc}
                </p>
              </div>
              <div>
                <button className="btn-gold" style={{ width: "100%", justifyContent: "center", marginBottom: "12px" }}>
                  <span>{a.cta}</span>
                </button>
                <div style={{ fontSize: "10px", letterSpacing: "0.1em", color: "rgba(250,250,248,0.25)", textAlign: "center" }}>
                  {a.contact}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Property identity footer */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
          paddingTop: "32px",
          borderTop: "1px solid rgba(201,164,65,0.15)",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.8s ease 0.7s",
        }}>
          <div>
            <div style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "20px", fontWeight: 600,
              letterSpacing: "0.15em", color: "#C9A441",
            }}>
              MALL OF AMERICA
            </div>
            <div style={{ fontSize: "9px", letterSpacing: "0.35em", color: "rgba(250,250,248,0.3)", marginTop: "4px" }}>
              60 E BROADWAY, BLOOMINGTON, MN 55425
            </div>
          </div>
          <div style={{ display: "flex", gap: "24px" }}>
            {["RETAIL", "DINING", "EVENTS", "SPONSORSHIP", "LEASING"].map((l) => (
              <span key={l} style={{
                fontSize: "8px", letterSpacing: "0.3em",
                color: "rgba(250,250,248,0.25)",
                cursor: "default",
              }}>
                {l}
              </span>
            ))}
          </div>
          <div style={{ fontSize: "10px", color: "rgba(250,250,248,0.2)" }}>
            mallofamerica.com
          </div>
        </div>
      </div>
    </section>
  );
}

import useInView from "../hooks/useInView";

const DINING_CATS = [
  {
    cat: "Fine Dining",
    examples: "Twin Cities' top chefs. White tablecloth. Reservation-required.",
    icon: "◆",
  },
  {
    cat: "Casual & Fast Casual",
    examples: "From global chains to local favorites. Something for every pace.",
    icon: "◈",
  },
  {
    cat: "Specialty & Artisan",
    examples: "Craft coffee, artisan bakeries, micro-roasters, specialty desserts.",
    icon: "◇",
  },
  {
    cat: "International Cuisine",
    examples: "Japanese, Korean, Mexican, Mediterranean, Indian and more.",
    icon: "◉",
  },
];

const FOOD_STATS = [
  { n: "50+", l: "Dining Venues" },
  { n: "3M+", l: "Meals Served / Year" },
  { n: "#1",  l: "Food Destination in MN" },
];

export default function Dining() {
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="dining"
      className="snap-section"
      ref={ref}
      style={{ overflow: "hidden" }}
    >
      {/* Full-bleed image background */}
      <div
        className="img-bg"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=75')",
          opacity: 0.18,
        }}
      />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to right, #060609 55%, rgba(6,6,9,0.7) 100%)",
        zIndex: 1,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, #060609 0%, transparent 15%, transparent 85%, #060609 100%)",
        zIndex: 1,
      }} />

      <div style={{
        position: "relative", zIndex: 2,
        maxWidth: "1200px", margin: "0 auto",
        padding: "100px 40px 80px",
        minHeight: "100vh", display: "flex",
        flexDirection: "column", justifyContent: "center",
      }}>

        {/* Header */}
        <div style={{
          marginBottom: "56px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.9s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div className="eyebrow">DINING & LIFESTYLE</div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(36px, 5.5vw, 68px)",
            fontWeight: 300, lineHeight: 1.05,
            color: "#FAFAF8", maxWidth: "580px",
          }}>
            Food is not<br />
            <em style={{ color: "#C9A441" }}>an afterthought.</em>
          </h2>
          <p style={{
            marginTop: "20px", fontSize: "14px",
            lineHeight: 1.85, color: "rgba(250,250,248,0.5)",
            maxWidth: "480px",
          }}>
            Mall of America's dining landscape is a destination in its own right. Visitors plan entire trips around the restaurant and lifestyle experience alone.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px" }}>

          {/* Dining categories */}
          <div style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.9s ease 0.2s",
          }}>
            {DINING_CATS.map((d, i) => (
              <div
                key={d.cat}
                style={{
                  display: "flex", gap: "20px", alignItems: "flex-start",
                  padding: "20px 0",
                  borderBottom: i < DINING_CATS.length - 1 ? "1px solid rgba(201,164,65,0.1)" : "none",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-20px)",
                  transition: `all 0.7s ease ${0.25 + i * 0.1}s`,
                }}
              >
                <div style={{
                  fontSize: "18px", color: "#C9A441",
                  marginTop: "2px", flexShrink: 0, lineHeight: 1,
                }}>
                  {d.icon}
                </div>
                <div>
                  <div style={{
                    fontSize: "12px", letterSpacing: "0.2em",
                    color: "#FAFAF8", marginBottom: "6px",
                  }}>
                    {d.cat.toUpperCase()}
                  </div>
                  <div style={{ fontSize: "13px", color: "rgba(250,250,248,0.45)", lineHeight: 1.6 }}>
                    {d.examples}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right column: stats + quote */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.9s ease 0.4s",
          }}>
            {/* Stat strip */}
            <div style={{
              display: "flex", gap: "1px",
              background: "rgba(201,164,65,0.12)",
              border: "1px solid rgba(201,164,65,0.12)",
              marginBottom: "32px",
            }}>
              {FOOD_STATS.map((fs, i) => (
                <div key={fs.l} style={{
                  flex: 1, padding: "22px 16px",
                  background: "#060609", textAlign: "center",
                  borderRight: i < FOOD_STATS.length - 1 ? "1px solid rgba(201,164,65,0.12)" : "none",
                }}>
                  <div style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "clamp(28px, 4vw, 42px)",
                    fontWeight: 500, color: "#C9A441",
                    lineHeight: 1, marginBottom: "6px",
                  }}>
                    {fs.n}
                  </div>
                  <div style={{ fontSize: "9px", letterSpacing: "0.25em", color: "rgba(250,250,248,0.4)" }}>
                    {fs.l.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>

            {/* Pull quote */}
            <div style={{
              padding: "28px 24px",
              borderLeft: "2px solid #C9A441",
              background: "rgba(201,164,65,0.04)",
            }}>
              <p style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "21px", fontWeight: 400,
                fontStyle: "italic", color: "#FAFAF8",
                lineHeight: 1.5, marginBottom: "16px",
              }}>
                "Dining at MOA is not a stop on the way to shopping.
                It's a reason to come."
              </p>
              <div style={{ fontSize: "9px", letterSpacing: "0.3em", color: "rgba(250,250,248,0.35)" }}>
                PROPERTY POSITIONING BRIEF, 2024
              </div>
            </div>

            {/* Hotels callout */}
            <div style={{
              marginTop: "24px",
              padding: "20px 24px",
              border: "1px solid rgba(201,164,65,0.15)",
              display: "flex", gap: "16px", alignItems: "center",
            }}>
              <div style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "36px", fontWeight: 300,
                color: "#C9A441", lineHeight: 1, flexShrink: 0,
              }}>
                2
              </div>
              <div>
                <div style={{ fontSize: "10px", letterSpacing: "0.25em", color: "#FAFAF8", marginBottom: "4px" }}>
                  ON-SITE HOTELS
                </div>
                <div style={{ fontSize: "12px", color: "rgba(250,250,248,0.45)", lineHeight: 1.6 }}>
                  JW Marriott (342 rooms) · Radisson Blu (500 rooms).
                  Visitors stay, dine, and return — all without leaving the campus.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

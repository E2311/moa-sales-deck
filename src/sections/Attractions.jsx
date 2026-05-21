import useInView from "../hooks/useInView";

const ATTRACTIONS = [
  {
    name: "Nickelodeon Universe",
    tag: "INDOOR THEME PARK",
    stat: "30+",
    statLabel: "Rides & Attractions",
    desc: "A 7-acre indoor theme park at the heart of MOA. Roller coasters, log chutes, and immersive Nickelodeon brand experiences that draw families from across the country.",
    img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&q=70",
  },
  {
    name: "SEA LIFE Minnesota",
    tag: "AQUARIUM",
    stat: "10K+",
    statLabel: "Sea Creatures",
    desc: "A 1.3 million-gallon ocean adventure featuring sharks, sea turtles, and an immersive 360° tunnel walk-through — the most-visited aquarium in the Midwest.",
    img: "https://images.unsplash.com/photo-1504714146340-959ca07e1f38?w=800&q=70",
  },
  {
    name: "FlyOver America",
    tag: "FLIGHT SIMULATION",
    stat: "4D",
    statLabel: "Immersive Experience",
    desc: "A cinematic flight simulation over America's most breathtaking landscapes. Wind, mist, and scent combine with a massive dome screen for a visceral, unforgettable experience.",
    img: "https://images.unsplash.com/photo-1478860409698-8707f313ee8b?w=800&q=70",
  },
  {
    name: "Crayola Experience",
    tag: "FAMILY ATTRACTION",
    stat: "25+",
    statLabel: "Creative Activities",
    desc: "The ultimate family experience: naming and wrapping your own crayon, melting wax into art, and exploring color in ways no other destination offers.",
    img: "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=800&q=70",
  },
];

export default function Attractions() {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      id="attractions"
      className="snap-section"
      ref={ref}
      style={{
        background: "linear-gradient(180deg,#060609 0%,#0A0A10 100%)",
        padding: "100px 0 80px",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow right */}
      <div style={{
        position: "absolute", right: "-10%", top: "20%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,164,65,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{
          marginBottom: "72px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.9s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div className="eyebrow">ENTERTAINMENT</div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(36px, 5.5vw, 68px)",
            fontWeight: 300, lineHeight: 1.05,
            color: "#FAFAF8", maxWidth: "640px",
          }}>
            More than a mall.<br />
            <em style={{ color: "#C9A441" }}>A full day. Every time.</em>
          </h2>
          <p style={{
            marginTop: "20px", fontSize: "14px", lineHeight: 1.85,
            color: "rgba(250,250,248,0.5)", maxWidth: "540px",
          }}>
            MOA's entertainment portfolio is what separates it from every other retail property in North America. Visitors don't come just to shop — they come for a day-long destination experience.
          </p>
        </div>

        {/* Attraction cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px",
        }}>
          {ATTRACTIONS.map((a, i) => (
            <div
              key={a.name}
              className="card-lift"
              style={{
                border: "1px solid rgba(201,164,65,0.12)",
                overflow: "hidden",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.8s ease ${i * 0.12}s, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${i * 0.12}s`,
              }}
            >
              {/* Image */}
              <div style={{
                height: "180px",
                backgroundImage: `url('${a.img}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to bottom, transparent 40%, rgba(6,6,9,0.85) 100%)",
                }} />
                <div style={{
                  position: "absolute", bottom: "14px", left: "16px",
                  fontSize: "8px", letterSpacing: "0.3em", color: "#C9A441",
                  fontFamily: "DM Sans, sans-serif",
                }}>
                  {a.tag}
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: "20px", background: "#0D0D14" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                  <h3 style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "20px", fontWeight: 500,
                    color: "#FAFAF8", lineHeight: 1.2,
                  }}>
                    {a.name}
                  </h3>
                  <div style={{ textAlign: "right", flexShrink: 0, marginLeft: "12px" }}>
                    <div style={{
                      fontFamily: "Cormorant Garamond, serif",
                      fontSize: "22px", fontWeight: 500,
                      color: "#C9A441", lineHeight: 1,
                    }}>
                      {a.stat}
                    </div>
                    <div style={{ fontSize: "8px", letterSpacing: "0.2em", color: "rgba(250,250,248,0.35)", marginTop: "3px" }}>
                      {a.statLabel.toUpperCase()}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: "12px", lineHeight: 1.7, color: "rgba(250,250,248,0.5)" }}>
                  {a.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div style={{
          marginTop: "48px",
          padding: "24px 28px",
          border: "1px solid rgba(201,164,65,0.15)",
          display: "flex", alignItems: "center",
          gap: "20px",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.8s ease 0.65s",
        }}>
          <div style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "48px", fontWeight: 300,
            color: "#C9A441", lineHeight: 1, flexShrink: 0,
          }}>
            +
          </div>
          <div>
            <div style={{ fontSize: "11px", letterSpacing: "0.25em", color: "#FAFAF8", marginBottom: "6px" }}>
              AND MUCH MORE
            </div>
            <p style={{ fontSize: "13px", color: "rgba(250,250,248,0.45)", lineHeight: 1.6 }}>
              Mini golf, escape rooms, bowling, axe throwing, comedy clubs, luxury cinema,
              and a rotating calendar of pop-up activations and brand experiences year-round.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

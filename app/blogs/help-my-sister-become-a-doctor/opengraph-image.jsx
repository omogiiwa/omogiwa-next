import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "A photo collage of Lola, a medical student whose family is raising tuition support";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const photo = (name) => `https://omogiwa.com/${name}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#17131f",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ position: "absolute", inset: 0, display: "flex", opacity: 0.22 }}>
          <img src={photo("lola1.jpeg")} width="1200" height="630" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(18px)" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, rgba(20,16,29,0.98) 0%, rgba(20,16,29,0.92) 47%, rgba(20,16,29,0.18) 100%)" }} />
        <div style={{ width: "57%", padding: "64px 28px 58px 70px", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative" }}>
          <div style={{ fontSize: 19, letterSpacing: 4, color: "#c8b6ff", fontWeight: 700, marginBottom: 24 }}>A FAMILY APPEAL</div>
          <div style={{ fontSize: 61, lineHeight: 1.05, fontWeight: 800, letterSpacing: -2, marginBottom: 22 }}>Help Lola become a doctor.</div>
          <div style={{ fontSize: 25, lineHeight: 1.35, color: "#eee9f7", marginBottom: 28 }}>Help us raise the remaining</div>
          <div style={{ fontSize: 49, lineHeight: 1, fontWeight: 800, color: "#d4c4ff", marginBottom: 20 }}>₦968,100</div>
          <div style={{ fontSize: 21, color: "#f4efff" }}>First tuition payment due January 6, 2027</div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 17, color: "#d9d2e8", letterSpacing: 1 }}>OMOGIWA.COM · READ HER STORY</div>
        </div>
        <div style={{ width: "43%", height: "100%", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", width: 340, height: 430, right: 38, top: 100, border: "5px solid #ffffff", borderRadius: 12, overflow: "hidden", transform: "rotate(5deg)", boxShadow: "0 20px 50px rgba(0,0,0,0.4)", display: "flex" }}>
            <img src={photo("lola1.jpeg")} width="340" height="430" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ position: "absolute", width: 190, height: 230, left: 8, top: 44, border: "5px solid #ffffff", borderRadius: 10, overflow: "hidden", transform: "rotate(-8deg)", boxShadow: "0 16px 36px rgba(0,0,0,0.35)", display: "flex" }}>
            <img src={photo("lola2.jpg")} width="190" height="230" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ position: "absolute", width: 190, height: 220, left: 0, bottom: 38, border: "5px solid #ffffff", borderRadius: 10, overflow: "hidden", transform: "rotate(7deg)", boxShadow: "0 16px 36px rgba(0,0,0,0.35)", display: "flex" }}>
            <img src={photo("lola3.jpeg")} width="190" height="220" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

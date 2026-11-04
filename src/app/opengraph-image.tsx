import { ImageResponse } from "next/og";

export const alt = "NUOVX — The foundation for intelligent systems.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#080b0e", padding: 70, color: "#ffffff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
        <span style={{ fontWeight: 700, letterSpacing: 6 }}>NUOVX</span>
        <span style={{ color: "#54ded4", fontSize: 18 }}>PHYSICAL AI / ROBOTICS</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 82, letterSpacing: -4, lineHeight: 1.05, fontWeight: 700 }}>
        <span>The foundation for</span>
        <span>intelligent systems.</span>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #343b42", paddingTop: 24, fontSize: 23, color: "#d3d6d9" }}>AI infrastructure · Computer vision · Autonomous robotics</div>
    </div>,
    size,
  );
}

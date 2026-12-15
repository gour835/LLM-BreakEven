import { ImageResponse } from "next/og";
export const alt = "Thrift: LLM cost optimiser";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#E8EEE9", color: "#0F2A22" }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: "#2540FF" }}>Thrift</div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>Find out what your LLM bill is made of.</div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#4D655B" }}>Cost breakdown and savings for GPT-4-class apps</div>
      </div>
    ),
    size
  );
}

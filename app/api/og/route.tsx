import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || profile.personal.name;
  const subtitle = searchParams.get("subtitle") || "Network Engineer • Network Security • Cloud Networking";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(120deg, #0f172a 0%, #111827 40%, #0b1220 100%)",
          color: "white",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: "56px", fontWeight: 700, marginBottom: "20px" }}>{title}</div>
        <div style={{ fontSize: "28px", color: "#cbd5f5" }}>{subtitle}</div>
        <div
          style={{
            marginTop: "40px",
            fontSize: "20px",
            color: "#93c5fd",
          }}
        >
          {profile.personal.email}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

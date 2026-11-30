"use client";

import { MeshGradient } from "@paper-design/shaders-react";

// A slow living gradient behind a section. Rendered at low resolution on
// purpose (it's soft anyway), faded at its top and bottom edges, and paused
// by the shader itself when it's off screen or the tab is hidden. The palettes
// repeat their base colour so the field stays calm.
const palettes = {
  light: ["#D8E8E4", "#F4EEE2", "#D8E8E4", "#A9CFC9", "#F4EEE2", "#D8E8E4", "#8DBDB7", "#EDE5D3"],
  dark: ["#013B3D", "#006569", "#013B3D", "#013B3D", "#2E7470", "#013B3D", "#0B4F51", "#013B3D"],
};

export default function Flow({ tone, speed = 0.12, className = "" }: { tone: keyof typeof palettes; speed?: number; className?: string }) {
  return (
    <div className={`flow ${className}`} aria-hidden="true">
      <MeshGradient
        colors={palettes[tone]}
        distortion={0.95}
        swirl={0.7}
        speed={speed}
        maxPixelCount={560 * 380}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

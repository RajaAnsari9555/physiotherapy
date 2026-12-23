import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

export const metadata: Metadata = {
  title: "MotionCare | Robotic & Neuro Rehabilitation Centre",
  description:
    "Robot-assisted gait, arm, hand, and balance therapy with one-to-one neuro-physiotherapy for stroke, spinal cord injury, Parkinson's, and more—in clinic, at home, and via tele-rehab.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/body.glb"
          as="fetch"
          type="model/gltf-binary"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#0a0a0a] text-[#f7f5f0] selection:bg-[#a8dccf] selection:text-[#0a0a0a]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

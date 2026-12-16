import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

export const metadata: Metadata = {
  title: "MotionCare | Physiotherapy & Movement Rehabilitation",
  description:
    "One-to-one physiotherapy in clinic, at home, and online at MotionCare. Assessment, tailored exercise plans, and structured recovery.",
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

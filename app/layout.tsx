import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christian Nyamekye — EE+CS @ Dartmouth",
  description:
    "Building at the intersection of hardware and AI. Published researcher (ACM ETRA '26). Co-founder of Flexa. Robotics + systems engineering.",
  openGraph: {
    title: "Christian Nyamekye",
    description:
      "EE+CS @ Dartmouth. ACM ETRA '26 researcher. Co-founder, Flexa.",
    url: "https://christiannyamekye.com",
    siteName: "Christian Nyamekye",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Nyamekye",
    description:
      "EE+CS @ Dartmouth. ACM ETRA '26 researcher. Co-founder, Flexa.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

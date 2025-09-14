import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Curve Agency - Marketing & Video Editing Experts",
  description:
    "Curve Agency offers top-tier marketing, video editing, and motion graphics services to help brands grow and stand out.",
  keywords: [
    "Marketing Services",
    "Video Editing",
    "Motion Graphics",
    "Branding",
    "Content Creation",
    "Social Media Marketing",
    "Advertising",
  ].join(", "),
  openGraph: {
    title: "Curve Agency - Marketing & Video Editing Experts",
    description:
      "Expert marketing, video editing, and motion graphics solutions to grow your brand.",
    url: "https://curveagency.net",
    type: "website",
    images: [
      {
        url: "/logo-dark.png",
        width: 1200,
        height: 630,
        alt: "Curve Agency - Marketing & Video Editing Experts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@curveagency",
    title: "Curve Agency - Marketing & Video Editing Experts",
    description:
      "Premium marketing, video editing, and motion graphics solutions for brands and businesses.",
    images: ["/logo-dark.png"],
  },
};

export default async function RootLayout({ children }) {
  return (
    <html lang="ar" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://curveagency.net" />
        <link rel="icon" href="/favicon.png" type="image/x-icon" />
        <link rel="shortcut icon" href="/favicon.png " type="image/x-icon" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <meta name="theme-color" content="#181818" />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <main className="min-h-screen bg-[#181818]">{children}</main>
      </body>
    </html>
  );
}

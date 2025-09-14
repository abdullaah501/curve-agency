import Sidebar from "@/app/components/dashboard/Sidebar";
import { Geist, Geist_Mono } from "next/font/google";
import "../../globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dashboard | Curve Agency",
  description:
    "Manage your marketing, video editing, and motion graphics services with Curve Agency's dashboard.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <meta name="theme-color" content="#181818" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <main className="min-h-screen flex">
          <Sidebar />
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gold's Gym Ravet | Member Engagement Platform",
  description: "Interactive member booking, fitness assessment, PT management and branch engagement demo."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

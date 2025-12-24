import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FitnessPlanProvider } from "@/contexts/FitnessPlanContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Fitness Coach - Personalized Workout & Diet Plans",
  description: "Get AI-powered personalized fitness and nutrition plans tailored to your goals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <FitnessPlanProvider>
          {children}
        </FitnessPlanProvider>
      </body>
    </html>
  );
}

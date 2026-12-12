import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Workwire API",
  description: "Backend API for the Workwire professional network.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

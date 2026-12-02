import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Checkout PILULA MedPlanner",
  description: "Pago de participación para Hair Transplant Workshop by GeVa.",
  icons: { icon: "/assets/brand/v1-c3bc8846/favicon.svg" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false
    }
  },
  openGraph: {
    title: "Checkout PILULA MedPlanner",
    description: "Pago de participación para Hair Transplant Workshop by GeVa.",
    images: [{ url: "https://pagos.pilula.com.mx/assets/brand/v1-c3bc8846/social.png", width: 1200, height: 630 }],
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Interfaz } from "@/components/Interfaz";
import { WhatsappFlotante } from "@/components/Whatsapp";
import "./globals.css";

const fredoka = localFont({ src: "./fonts/fredoka.woff2", variable: "--fuente-fredoka", weight: "300 700", display: "swap" });
const nunito = localFont({ src: "./fonts/nunito.woff2", variable: "--fuente-nunito", weight: "200 1000", display: "swap" });

export const metadata: Metadata = {
  title: { default: "CARLA TOYS | Juguetes y sorpresas", template: "%s | CARLA TOYS" },
  description: "Descubre juguetes increíbles en CARLA TOYS: muñecas, mascotas, autos y superhéroes. Arma tu pedido y envíalo por WhatsApp.",
  // Publicación temporal: no aparece en buscadores. Quita esta línea al lanzar la tienda.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <a href="#contenido" className="sr-only z-50 rounded-full bg-noche px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Saltar al contenido</a>
        <Interfaz>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <WhatsappFlotante />
        </Interfaz>
      </body>
    </html>
  );
}

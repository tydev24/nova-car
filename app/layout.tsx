import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "NOVACAR - Service Premium de Nettoyage Auto & Moto à Domicile | Saint-Porchaire",
  description:
    "Service professionnel haut de gamme de nettoyage automobile et moto à domicile. Intérieur, extérieur, rénovation optique premium. Intervention 24h/24 - 7j/7 dans les départements 16, 17 et 33.",
  keywords:
    "nettoyage auto premium, lavage voiture luxe, nettoyage moto, Saint-Porchaire, Charente-Maritime, domicile, service haut de gamme",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}

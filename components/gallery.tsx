"use client"

import { useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const galleryImages = [
    {
      before:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Fiat%20500%20nettoy%C3%A9%20pour%20aller%20frimer%20cette%20%C3%A9t%C3%A9.jpg-4x9wnvA92g9ebZOjdKo4pUU7JOVHdM.jpeg",
      after:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Fiat%20500%20nettoy%C3%A9%20pour%20aller%20frimer%20cette%20%C3%A9t%C3%A9.jpg-4x9wnvA92g9ebZOjdKo4pUU7JOVHdM.jpeg",
      title: "Nettoyage intérieur Fiat 500",
      description: "Transformation complète de l'habitacle",
    },
    {
      before:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/L%E2%80%99hygi%C3%A8ne%20c%E2%80%99est%20super%20important%20%21N%E2%80%99h%C3%A9siter%20pas%20pour%20toute%20question.jpg-kLo2gcAqxseLOpYKl8Zkyu9JLa93ES.jpeg",
      after:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/L%E2%80%99hygi%C3%A8ne%20c%E2%80%99est%20super%20important%20%21N%E2%80%99h%C3%A9siter%20pas%20pour%20toute%20question.jpg-kLo2gcAqxseLOpYKl8Zkyu9JLa93ES.jpeg",
      title: "Nettoyage canapé",
      description: "Rénovation textile professionnel",
    },
    {
      before:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nettoyage%20optique%20d%E2%80%99un%20ami%20qui%20n%E2%80%99y%20voyez%20plus%20rien%20sur%20la%20route.jpg-ats9Ke8KXllOCznITUdhW8Y3n3Rflh.jpeg",
      after:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nettoyage%20optique%20d%E2%80%99un%20ami%20qui%20n%E2%80%99y%20voyez%20plus%20rien%20sur%20la%20route.jpg-ats9Ke8KXllOCznITUdhW8Y3n3Rflh.jpeg",
      title: "Rénovation optique",
      description: "Phares restaurés à neuf",
    },
    {
      before:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nettoyage%20complet%20int%C3%A9rieur%20%C3%A0%20SAINTES.jpg-A06Bqx2ehiMp4WnuwrhZzqDglP2mcj.jpeg",
      after:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nettoyage%20complet%20int%C3%A9rieur%20%C3%A0%20SAINTES.jpg-A06Bqx2ehiMp4WnuwrhZzqDglP2mcj.jpeg",
      title: "Nettoyage intérieur Peugeot",
      description: "Habitacle complet à Saintes",
    },
    {
      before:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nettoyage%20%2B%20option%20lustrage.jpg-S5oQkWbqTwnDlDUpK2fWGdNz2eP8oJ.jpeg",
      after:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nettoyage%20%2B%20option%20lustrage.jpg-S5oQkWbqTwnDlDUpK2fWGdNz2eP8oJ.jpeg",
      title: "Nettoyage + Lustrage",
      description: "Finition premium extérieure",
    },
    {
      before:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nettoyage%20optique%20avec%20vernis%20pour%20mon%20premier%20client.jpg-lNdSTx25CujMiJBDkLUvQQzXEoIR47.jpeg",
      after:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nettoyage%20optique%20avec%20vernis%20pour%20mon%20premier%20client.jpg-lNdSTx25CujMiJBDkLUvQQzXEoIR47.jpeg",
      title: "Rénovation optique avec vernis",
      description: "Premier client satisfait",
    },
  ]

  return (
    <section id="galerie" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-5xl mb-4">Galerie Avant/Après</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez la transformation de nos interventions professionnelles
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {galleryImages.map((image, index) => (
            <Card
              key={index}
              className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedImage(image.before)}
            >
              <div className="relative aspect-square">
                <Image src={image.before || "/placeholder.svg"} alt={image.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-montserrat font-bold text-lg mb-1">{image.title}</h3>
                  <p className="text-sm opacity-90">{image.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              <Image
                src={selectedImage || "/placeholder.svg"}
                alt="Image agrandie"
                width={800}
                height={600}
                className="object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

import { MessageCircle, Phone, MapPin } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20novacar.jpg-3A2kgz7B2i97H4r2ktIJEB51l7dVm2.jpeg"
                alt="NOVACAR Logo"
                width={50}
                height={50}
                className="rounded-full"
              />
              <div>
                <h3 className="font-montserrat font-black text-xl">NOVACAR 🧼</h3>
                <p className="text-sm opacity-80">Lavage à domicile</p>
              </div>
            </div>
            <p className="text-sm opacity-80 max-w-md">
              Service professionnel de nettoyage automobile et moto à domicile. Intervention 24h/24 - 7j/7 dans les
              départements 16, 17 et 33.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-montserrat font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Nettoyage Auto & Moto</li>
              <li>Rénovation Optique</li>
              <li>Nettoyage Mobilier</li>
              <li>Formules Premium</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-montserrat font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>06 24 66 86 06</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Saint-Porchaire</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="h-4 w-4" />
                <a href="https://wa.me/33624668606" className="hover:text-primary transition-colors">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-sm opacity-60">
            © 2024 NOVACAR. Tous droits réservés. | Service de nettoyage professionnel à domicile
          </p>
        </div>
      </div>
    </footer>
  )
}

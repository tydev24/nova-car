import { Button } from "@/components/ui/button"
import { MessageCircle, FileText, Star, Shield, Clock } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/background%20novacar.jpg-DCOayGisjTub6Pw8MryV6pDMjOBXZ1.jpeg"
          alt="Professionnel NOVACAR au travail"
          fill
          className="object-cover scale-105 animate-pulse"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      <div className="absolute top-20 left-10 w-20 h-20 bg-secondary/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-accent/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-primary/20 rounded-full blur-lg animate-pulse delay-500"></div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 glass-effect rounded-full animate-fade-in-up">
            <Star className="h-5 w-5 text-yellow-400 fill-current" />
            <span className="font-heading font-medium text-sm tracking-wide">SERVICE PREMIUM</span>
            <Star className="h-5 w-5 text-yellow-400 fill-current" />
          </div>

          <h1 className="font-heading font-black text-5xl md:text-7xl lg:text-8xl mb-6 animate-fade-in-up delay-200">
            <span className="gradient-text">NOVA</span>CAR
          </h1>

          <p className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl mb-4 animate-fade-in-up delay-300">
            Nettoyage Auto & Moto – Excellence à Domicile
          </p>

          <p className="font-body text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-400 text-gray-200">
            Service de nettoyage automobile et moto haut de gamme à domicile, disponible 24h/24 – 7j/7. Nous intervenons
            dans les départements 16, 17 et 33 avec un savoir-faire d'exception.
          </p>

          <div className="flex flex-wrap justify-center gap-8 mb-12 animate-fade-in-up delay-500">
            <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
              <Shield className="h-5 w-5 text-green-400" />
              <span className="font-body text-sm font-medium">Garantie Qualité</span>
            </div>
            <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
              <Clock className="h-5 w-5 text-blue-400" />
              <span className="font-body text-sm font-medium">24h/24 - 7j/7</span>
            </div>
            <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
              <Star className="h-5 w-5 text-yellow-400 fill-current" />
              <span className="font-body text-sm font-medium">Service Premium</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up delay-600">
            <Button
              size="lg"
              className="font-heading font-semibold text-lg px-10 py-6 bg-secondary hover:bg-secondary/90 shadow-luxury hover-lift rounded-xl border-0"
              asChild
            >
              <a href="#contact" className="flex items-center space-x-3">
                <FileText className="h-6 w-6" />
                <span>Devis Gratuit Premium</span>
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="font-heading font-semibold text-lg px-10 py-6 glass-effect border-white/30 text-white hover:bg-white/20 hover-lift rounded-xl bg-transparent"
              asChild
            >
              <a
                href="https://wa.me/33624668606"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3"
              >
                <MessageCircle className="h-6 w-6" />
                <span>WhatsApp Direct</span>
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

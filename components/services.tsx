import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Lightbulb, Sofa, Sparkles } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Car,
      title: "Nettoyage Auto & Moto Premium",
      description: "Formules Essentielle, Luxe et Prestige pour tous types de véhicules avec finitions d'exception",
      features: ["Intérieur complet premium", "Extérieur haute qualité", "Tous véhicules", "Produits professionnels"],
      gradient: "from-blue-500 to-purple-600",
    },
    {
      icon: Lightbulb,
      title: "Rénovation Optique Expert",
      description: "Restauration professionnelle de vos phares ternis avec garantie résultat",
      features: ["Phares comme neufs", "Sécurité routière optimale", "Tarif transparent 80€", "Garantie 6 mois"],
      gradient: "from-amber-500 to-orange-600",
    },
    {
      icon: Sofa,
      title: "Nettoyage Mobilier Luxe",
      description: "Canapés, matelas, fauteuils et tapis traités avec des techniques professionnelles",
      features: ["Textiles & cuir premium", "Résultats garantis", "Service à domicile", "Produits écologiques"],
      gradient: "from-emerald-500 to-teal-600",
    },
  ]

  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-br from-muted/30 via-background to-muted/20 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-secondary/10 rounded-full">
            <Sparkles className="h-5 w-5 text-secondary" />
            <span className="font-heading font-medium text-sm tracking-wide text-secondary">NOS EXPERTISES</span>
          </div>

          <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl mb-6">
            Services <span className="gradient-text">Premium</span>
          </h2>

          <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Des solutions complètes de nettoyage professionnel haut de gamme pour vos véhicules et votre mobilier, avec
            un niveau d'exigence d'exception.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group text-center hover-lift shadow-luxury border-0 bg-card/80 backdrop-blur-sm animate-fade-in-up`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader className="pb-6">
                <div
                  className={`mx-auto mb-6 p-4 bg-gradient-to-br ${service.gradient} rounded-2xl w-fit shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="h-10 w-10 text-white" />
                </div>

                <CardTitle className="font-heading font-bold text-2xl mb-3 group-hover:text-secondary transition-colors">
                  {service.title}
                </CardTitle>

                <CardDescription className="font-body text-base leading-relaxed text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="font-body text-sm text-muted-foreground flex items-center justify-center gap-2"
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

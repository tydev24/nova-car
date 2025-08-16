import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Pricing() {
  const vehicleTypes = [
    { code: "A", name: "Citadine" },
    { code: "B", name: "Berline" },
    { code: "C", name: "SUV/4x4" },
    { code: "D", name: "Utilitaire 2/3 places" },
    { code: "E", name: "Utilitaire 4/7 places" },
  ]

  const formules = [
    {
      name: "Essentielle",
      color: "bg-gray-100 border-gray-200",
      headerColor: "bg-gray-200",
      textColor: "text-gray-900",
      services: {
        interieur: [80, 100, 120, 100, 150],
        exterieur: [50, 70, 90, 110, 110],
        complet: [120, 160, 200, 200, 250],
      },
    },
    {
      name: "Luxe",
      color: "bg-orange-50 border-orange-200",
      headerColor: "bg-orange-100",
      textColor: "text-orange-900",
      services: {
        interieur: [140, 160, 180, 140, 210],
        exterieur: [80, 100, 120, 140, 140],
        integrale: [210, 250, 290, 270, 340],
      },
    },
    {
      name: "Prestige",
      color: "bg-slate-100 border-slate-300",
      headerColor: "bg-slate-200",
      textColor: "text-slate-900",
      services: {
        interieur: [180, 200, 220, 170, 260],
        exterieur: [160, 180, 200, 220, 220],
        supreme: [320, 370, 420, 380, 460],
      },
    },
  ]

  const mobilierPrices = [
    { service: "Canapé 2 places", price: "40 €" },
    { service: "Canapé 3 places", price: "50 €" },
    { service: "Canapé 4 places", price: "60 €" },
    { service: "Place supplémentaire", price: "+10 €" },
    { service: "Matelas 1 place", price: "40 €" },
    { service: "Matelas 2 places", price: "60 €" },
    { service: "Matelas King Size", price: "80 €" },
    { service: "Verso matelas", price: "+15 €" },
    { service: "Fauteuil classique", price: "30 €" },
    { service: "Fauteuil relax", price: "40 €" },
    { service: "Chaises (min 4)", price: "10 €/u" },
    { service: "Tapis < 1,5m", price: "30 €" },
    { service: "Tapis 1,5 à 3m", price: "45 €" },
    { service: "Tapis > 3m", price: "Sur devis" },
  ]

  return (
    <section id="tarifs" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-5xl mb-4">Nos Tarifs</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tarifs transparents et compétitifs pour tous nos services professionnels
          </p>
        </div>

        {/* Zones d'intervention */}
        <Card className="mb-12 max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="font-montserrat font-bold text-2xl text-center">Zones d'Intervention</CardTitle>
            <p className="text-center text-muted-foreground">Depuis Saint-Porchaire</p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="font-bold text-green-700">Zone 1</div>
                <div className="text-sm text-muted-foreground">0-20 km</div>
                <div className="font-bold text-green-600">Gratuit</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="font-bold text-blue-700">Zone 2</div>
                <div className="text-sm text-muted-foreground">21-35 km</div>
                <div className="font-bold text-blue-600">+10 €</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="font-bold text-orange-700">Zone 3</div>
                <div className="text-sm text-muted-foreground">36-50 km</div>
                <div className="font-bold text-orange-600">+20 €</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="font-bold text-purple-700">Zone 4</div>
                <div className="text-sm text-muted-foreground">51 km et +</div>
                <div className="font-bold text-purple-600">Sur devis</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Formules Auto/Moto */}
        <div className="space-y-12">
          <h3 className="font-montserrat font-bold text-2xl text-center">Formules Nettoyage Auto & Moto</h3>

          {formules.map((formule, index) => (
            <Card key={index} className={`${formule.color} max-w-6xl mx-auto`}>
              <CardHeader className={`${formule.headerColor} rounded-t-lg`}>
                <CardTitle className={`font-montserrat font-black text-2xl text-center ${formule.textColor}`}>
                  Formule {formule.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2">
                        <th className="text-left py-3 px-2 font-bold">Service</th>
                        {vehicleTypes.map((type) => (
                          <th key={type.code} className="text-center py-3 px-2 font-bold">
                            <div>{type.code}</div>
                            <div className="text-xs font-normal text-muted-foreground">{type.name}</div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(formule.services).map(([service, prices]) => (
                        <tr key={service} className="border-b">
                          <td className="py-3 px-2 font-semibold capitalize">{service}</td>
                          {prices.map((price, idx) => (
                            <td key={idx} className="text-center py-3 px-2 font-bold text-lg">
                              {price} €
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Rénovation Optique */}
        <Card className="mt-12 max-w-2xl mx-auto bg-blue-50 border-blue-200">
          <CardHeader className="bg-blue-100 rounded-t-lg">
            <CardTitle className="font-montserrat font-bold text-xl text-center text-blue-900">
              Rénovation Optique
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-black text-blue-600 mb-2">80 €</div>
            <p className="text-muted-foreground">Restauration complète de vos phares</p>
          </CardContent>
        </Card>

        {/* Nettoyage Mobilier */}
        <Card className="mt-12 max-w-4xl mx-auto bg-green-50 border-green-200">
          <CardHeader className="bg-green-100 rounded-t-lg">
            <CardTitle className="font-montserrat font-bold text-2xl text-center text-green-900">
              Nettoyage Mobilier Maison
            </CardTitle>
            <p className="text-center text-green-700">Textiles & Cuir</p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-4">
              {mobilierPrices.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-b border-green-200 last:border-b-0"
                >
                  <span className="font-medium">{item.service}</span>
                  <span className="font-bold text-green-600">{item.price}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Options supplémentaires */}
        <Card className="mt-12 max-w-3xl mx-auto bg-yellow-50 border-yellow-200">
          <CardHeader className="bg-yellow-100 rounded-t-lg">
            <CardTitle className="font-montserrat font-bold text-xl text-center text-yellow-900">
              Options Supplémentaires
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-yellow-200">
                <span className="font-medium">Préparation habitacle non vidé</span>
                <span className="font-bold text-yellow-600">+10 €</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-yellow-200">
                <span className="font-medium">Salissures extrêmes (sable, terre, etc.)</span>
                <span className="font-bold text-yellow-600">+20 €</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="font-medium">Poils d'animaux</span>
                <span className="font-bold text-yellow-600">+20 €</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-12">
          <p className="text-lg font-semibold text-primary mb-4">Devis gratuit et personnalisé</p>
          <p className="text-muted-foreground">
            Tous nos tarifs sont transparents. Contactez-nous pour un devis adapté à vos besoins.
          </p>
        </div>
      </div>
    </section>
  )
}

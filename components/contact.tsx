"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageCircle, Phone, MapPin, Clock } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-5xl mb-4">Contactez-nous</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Demandez votre devis gratuit et personnalisé
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle className="font-montserrat font-bold text-2xl">Demande de Devis Gratuit</CardTitle>
              <CardDescription>Remplissez ce formulaire et nous vous recontacterons rapidement</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">Service souhaité</Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData({ ...formData, service: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto-essentielle">Auto - Formule Essentielle</SelectItem>
                      <SelectItem value="auto-luxe">Auto - Formule Luxe</SelectItem>
                      <SelectItem value="auto-prestige">Auto - Formule Prestige</SelectItem>
                      <SelectItem value="moto">Nettoyage Moto</SelectItem>
                      <SelectItem value="optique">Rénovation Optique</SelectItem>
                      <SelectItem value="mobilier">Nettoyage Mobilier</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Décrivez votre demande..."
                  />
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Envoyer ma demande
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat font-bold text-xl flex items-center space-x-2">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>Contact Direct</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">06 24 66 86 06</p>
                    <p className="text-sm text-muted-foreground">Disponible 24h/24 - 7j/7</p>
                  </div>
                </div>
                <Button className="w-full" asChild>
                  <a
                    href="https://wa.me/33624668606"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Contacter via WhatsApp</span>
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat font-bold text-xl flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Zone d'Intervention</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <div className="flex justify-between">
                    <span>Zone 1 (0-20 km)</span>
                    <span className="font-semibold text-green-600">Gratuit</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Zone 2 (21-35 km)</span>
                    <span className="font-semibold">+10 €</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Zone 3 (36-50 km)</span>
                    <span className="font-semibold">+20 €</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Zone 4 (51 km et +)</span>
                    <span className="font-semibold">Sur devis</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Basé à Saint-Porchaire - Départements 16, 17 et 33</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat font-bold text-xl flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>Horaires</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-lg font-semibold text-primary">24h/24 - 7j/7</p>
                <p className="text-sm text-muted-foreground text-center mt-2">
                  Service disponible tous les jours de l'année
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

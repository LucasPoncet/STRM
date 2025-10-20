"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Building, MessageSquare } from "lucide-react"

const contactInfo = [
  {
    icon: Building,
    title: "Siège Social",
    details: ["123 Avenue de l'Électricité", "75001 Paris, France"],
  },
  {
    icon: Phone,
    title: "Téléphone",
    details: ["+33 1 23 45 67 89", "Service client : +33 1 23 45 67 90"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["contact@strm.fr", "devis@strm.fr"],
  },
  {
    icon: Clock,
    title: "Horaires",
    details: ["Lun - Ven : 8h00 - 18h00", "Sam : 9h00 - 12h00"],
  },
]

const offices = [
  {
    city: "Paris",
    address: "123 Avenue de l'Électricité, 75001 Paris",
    phone: "+33 1 23 45 67 89",
    email: "paris@strm.fr",
  },
  {
    city: "Lyon",
    address: "45 Rue de l'Innovation, 69000 Lyon",
    phone: "+33 4 78 90 12 34",
    email: "lyon@strm.fr",
  },
  {
    city: "Marseille",
    address: "78 Boulevard du Progrès, 13000 Marseille",
    phone: "+33 4 91 23 45 67",
    email: "marseille@strm.fr",
  },
  {
    city: "Toulouse",
    address: "12 Place de la Technologie, 31000 Toulouse",
    phone: "+33 5 61 78 90 12",
    email: "toulouse@strm.fr",
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Contactez-nous</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Parlons de votre projet électrique. Notre équipe est là pour vous accompagner
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">Demande de Contact</h2>
                <p className="text-lg text-muted-foreground text-pretty">
                  Remplissez ce formulaire et nous vous recontacterons dans les plus brefs délais
                </p>
              </div>

              <Card className="border-0 shadow-card">
                <CardContent className="p-8">
                  {isSubmitted ? (
                    <div className="text-center py-8">
                      <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-foreground mb-2">Message envoyé !</h3>
                      <p className="text-muted-foreground">
                        Nous avons bien reçu votre demande et vous recontacterons rapidement.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Nom complet *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone">Téléphone</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="company">Entreprise</Label>
                          <Input
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="subject">Sujet *</Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          className="mt-1"
                          placeholder="Décrivez votre projet ou votre demande..."
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full">
                        <Send className="h-4 w-4 mr-2" />
                        Envoyer le message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">Nos Coordonnées</h2>
                <p className="text-lg text-muted-foreground text-pretty">
                  Plusieurs moyens de nous joindre selon vos préférences
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <Card key={info.title} className="border-0 shadow-soft">
                    <CardContent className="p-6">
                      <div className="flex items-start">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                          <info.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground mb-2">{info.title}</h3>
                          {info.details.map((detail, index) => (
                            <p key={index} className="text-muted-foreground">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Contact */}
              <Card className="border border-primary/20 bg-primary/5 mt-8">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <MessageSquare className="h-6 w-6 text-primary mr-3" />
                    <h3 className="text-lg font-semibold text-foreground">Contact Rapide</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">Pour une réponse immédiate, appelez-nous directement :</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button asChild className="flex-1">
                      <a href="tel:+33123456789">
                        <Phone className="h-4 w-4 mr-2" />
                        Appeler maintenant
                      </a>
                    </Button>
                    <Button variant="outline" asChild className="flex-1 bg-transparent">
                      <a href="mailto:contact@strm.fr">
                        <Mail className="h-4 w-4 mr-2" />
                        Email direct
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Nos Agences</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Retrouvez-nous dans toute la France pour un service de proximité
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office) => (
              <Card key={office.city} className="border-0 shadow-soft">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{office.city}</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>{office.address}</p>
                      <p className="flex items-center justify-center">
                        <Phone className="h-3 w-3 mr-1" />
                        {office.phone}
                      </p>
                      <p className="flex items-center justify-center">
                        <Mail className="h-3 w-3 mr-1" />
                        {office.email}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Nous Trouver</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Notre siège social au cœur de Paris
            </p>
          </div>

          <Card className="border-0 shadow-card overflow-hidden">
            <div className="h-96 bg-muted flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Carte Interactive</h3>
                <p className="text-muted-foreground">123 Avenue de l'Électricité, 75001 Paris</p>
                <Button className="mt-4" asChild>
                  <a
                    href="https://maps.google.com/?q=123+Avenue+de+l'Électricité,+75001+Paris"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ouvrir dans Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}

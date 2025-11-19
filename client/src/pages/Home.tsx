import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code, Palette, Zap } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Code,
      title: "Code Propre",
      description: "Je développe du code maintenable et bien structuré suivant les meilleures pratiques.",
    },
    {
      icon: Palette,
      title: "Design Moderne",
      description: "Création d'interfaces utilisateur élégantes et intuitives avec les technologies actuelles.",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimisation des applications pour une expérience utilisateur rapide et fluide.",
    },
  ];

  const recentProjects = [
    {
      title: "Application E-commerce",
      description: "Plateforme de vente en ligne complète avec paiement intégré.",
      image: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=400&h=300&fit=crop",
    },
    {
      title: "Dashboard Analytics",
      description: "Tableau de bord en temps réel avec visualisations de données avancées.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    },
    {
      title: "Application Mobile",
      description: "Application mobile pour la gestion de tâches avec synchronisation cloud.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Développeur Web <span className="text-primary">Créatif</span> & Passionné
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Je crée des applications web modernes et performantes qui transforment les idées en réalité. Spécialisé en React, Node.js et technologies web contemporaines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/projects">
              <a>
                <Button size="lg" className="w-full sm:w-auto">
                  Voir mes projets
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </a>
            </Link>
            <Link href="/contact">
              <a>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Me contacter
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Mes Forces</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="bg-background">
                  <CardHeader>
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold">Projets Récents</h2>
          <Link href="/projects">
            <a className="text-primary hover:text-primary/80 font-medium flex items-center gap-2">
              Voir tous les projets
              <ArrowRight size={20} />
            </a>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentProjects.map((project) => (
            <Card key={project.title} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à démarrer un projet ?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Contactez-moi pour discuter de votre prochain projet. Je suis toujours intéressé par de nouveaux défis et opportunités.
          </p>
          <Link href="/contact">
            <a>
              <Button size="lg" variant="secondary">
                Commencer une conversation
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}

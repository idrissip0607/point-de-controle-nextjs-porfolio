import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Application E-commerce",
      description: "Une plateforme e-commerce complète avec panier, paiement et gestion d'inventaire.",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      image: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&h=400&fit=crop",
      links: {
        live: "#",
        github: "#",
      },
    },
    {
      id: 2,
      title: "Dashboard Analytics",
      description: "Un tableau de bord analytique en temps réel avec visualisations de données.",
      tags: ["React", "TypeScript", "Chart.js", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      links: {
        live: "#",
        github: "#",
      },
    },
    {
      id: 3,
      title: "Application Mobile",
      description: "Une application mobile pour la gestion de tâches avec synchronisation cloud.",
      tags: ["React Native", "Firebase", "Redux"],
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
      links: {
        live: "#",
        github: "#",
      },
    },
    {
      id: 4,
      title: "Plateforme SaaS",
      description: "Une plateforme SaaS pour la collaboration d'équipe avec authentification OAuth.",
      tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      links: {
        live: "#",
        github: "#",
      },
    },
    {
      id: 5,
      title: "Blog Personnel",
      description: "Un blog statique avec système de commentaires et optimisation SEO.",
      tags: ["Next.js", "MDX", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
      links: {
        live: "#",
        github: "#",
      },
    },
    {
      id: 6,
      title: "Système de Réservation",
      description: "Un système de réservation en ligne avec calendrier interactif.",
      tags: ["React", "Express", "MongoDB", "Socket.io"],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      links: {
        live: "#",
        github: "#",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Mes Projets</h1>
          <p className="text-lg text-muted-foreground">
            Voici une sélection de projets sur lesquels j'ai travaillé. Chaque projet représente une opportunité d'apprentissage et d'innovation.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container mx-auto px-4 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Project Info */}
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => window.open(project.links.live, "_blank")}
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Voir
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => window.open(project.links.github, "_blank")}
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

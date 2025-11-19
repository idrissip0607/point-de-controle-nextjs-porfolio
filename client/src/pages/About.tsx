import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function About() {
  const skills = [
    { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Next.js"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "REST API"] },
    { category: "Outils", items: ["Git", "Docker", "VS Code", "Figma"] },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">À propos de moi</h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Je suis un développeur web passionné avec plusieurs années d'expérience dans la création d'applications web modernes et performantes. J'aime transformer des idées en solutions numériques élégantes et fonctionnelles.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Mon approche combine une attention particulière au design, une architecture solide et les meilleures pratiques de développement. Je travaille avec les technologies les plus récentes pour créer des expériences utilisateur exceptionnelles.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12">Compétences</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((skillGroup) => (
              <Card key={skillGroup.category}>
                <CardHeader>
                  <CardTitle className="text-xl">{skillGroup.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {skillGroup.items.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold mb-12">Expérience</h2>
        <div className="space-y-8 max-w-3xl">
          {[
            {
              title: "Développeur Senior",
              company: "Tech Company",
              period: "2022 - Présent",
              description: "Responsable du développement frontend et architecture des applications web.",
            },
            {
              title: "Développeur Full Stack",
              company: "Digital Agency",
              period: "2020 - 2022",
              description: "Conception et développement de solutions web complètes pour divers clients.",
            },
            {
              title: "Développeur Junior",
              company: "Startup Tech",
              period: "2018 - 2020",
              description: "Apprentissage et développement de fonctionnalités frontend avec React.",
            },
          ].map((job, index) => (
            <div key={index} className="border-l-2 border-primary pl-6 pb-8">
              <h3 className="text-xl font-bold">{job.title}</h3>
              <p className="text-primary font-medium">{job.company}</p>
              <p className="text-sm text-muted-foreground mb-2">{job.period}</p>
              <p className="text-muted-foreground">{job.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

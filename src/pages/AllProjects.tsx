import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import countmein from "@/assets/countmein.png";
import project2 from "@/assets/project-2.jpg";
import elibrary from "@/assets/elibrary.png";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState } from "react";

const AllProjects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const allProjects = [
    {
      title: "CountMeIn - Attendance Management System",
      description:
        "CountMeIn is a comprehensive attendance management system designed to streamline the process of tracking attendance for both events and classes. The system provides an efficient way to manage student participation across various academic activities.",
      image: countmein,
      technologies: ["React", "JavaScript", "Node.js", "PostgreSQL", "Django"],
      liveUrl: "https://countmein.vercel.app/",
      githubUrl: "https://bitbucket.org/midtermact/countmein/src/developer/",
      featured: true,
      category: "Web Application",
    },
    {
      title: "Converso - SaaS Video Record Platform",
      description:
        "Converso is a SaaS platform that allows users to record, transcribe, and analyze video conversations. It provides tools for collaboration, feedback, and insights to enhance communication.",
      image: project2,
      technologies: ["Next.js", "Stripe", "MongoDB", "Tailwind CSS"],
      liveUrl: "https://saas-app-b5yq.vercel.app/",
      githubUrl: "https://github.com/Fearless0906/Saas-App.git",
      featured: false,
      category: "Communication",
    },
    {
      title: "E-Library Management System",
      description:
        "An E-Library Management System that allows users to search, borrow, and manage books online. It features a user-friendly interface for both students and librarians.",
      image: elibrary,
      technologies: [
        "React",
        "Node.js",
        "Electron",
        "MySQL",
        "PostgreSQL",
        "JavaScript",
      ],
      githubUrl: "https://github.com/jason090687/myapp.git",
      featured: false,
      category: "Web Application",
    },
  ];

  const categories = [
    "All",
    ...Array.from(new Set(allProjects.map((p) => p.category))),
  ];

  return (
    <div className="min-h-screen bg-background">
      <ThemeToggle />

      {/* Header */}
      <header className="py-12 px-6 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              asChild
            >
              <Link to="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>

          <div className="text-center fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              All <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive collection of my work spanning web applications,
              mobile apps, and developer tools. Each project represents a unique
              challenge and learning experience.
            </p>
          </div>
        </div>
      </header>

      {/* Category Filters */}
      <div className="py-8 px-6 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                className={
                  selectedCategory === category
                    ? "bg-primary hover:bg-primary-glow"
                    : "hover:bg-primary/10"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects
              .filter(
                (project) =>
                  selectedCategory === "All" ||
                  project.category === selectedCategory
              )
              .map((project, index) => (
                <Card
                  key={index}
                  className="card-hover border-border group fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {project.featured && (
                      <Badge
                        variant="secondary"
                        className="absolute top-4 right-4 bg-accent text-accent-foreground"
                      >
                        Featured
                      </Badge>
                    )}
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold">{project.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {project.category}
                      </Badge>
                    </div>

                    <p className="text-muted-foreground mb-4 text-sm">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies
                        .slice(0, 4)
                        .map((tech, techIndex) => (
                          <Badge
                            key={techIndex}
                            variant="outline"
                            className="text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      {project.technologies.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 4}
                        </Badge>
                      )}
                    </div>
                  </CardContent>

                  <CardFooter className="p-6 pt-0 flex gap-3">
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary-glow"
                      asChild
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 fade-in-up">
            <h3 className="text-2xl font-bold mb-4">
              Interested in working together?
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm always excited to take on new challenges and collaborate on
              innovative projects.
            </p>
            <Button
              size="lg"
              className="bg-accent hover:bg-accent-glow text-accent-foreground"
              asChild
            >
              <Link to="/#contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllProjects;

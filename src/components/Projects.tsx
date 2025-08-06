import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import countmein from "@/assets/countmein.png";
import project2 from "@/assets/project-2.jpg";
import elibrary from "@/assets/elibrary.png";

const Projects = () => {
  const projects = [
    {
      title: "CountMeIn - Attendance Management System",
      description:
        "CountMeIn is a comprehensive attendance management system designed to streamline the process of tracking attendance for both events and classes. The system provides an efficient way to manage student participation across various academic activities.",
      image: countmein,
      technologies: ["React", "JavaScript", "Node.js", "PostgreSQL", "Django"],
      liveUrl: "https://countmein.vercel.app/",
      githubUrl: "https://bitbucket.org/midtermact/countmein/src/developer/",
      featured: true,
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
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills in
            full-stack development, UI/UX design, and problem-solving.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`card-hover border-border group ${
                project.featured ? "lg:col-span-2 lg:row-span-1" : ""
              } fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 md:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  {project.featured && (
                    <Badge
                      variant="secondary"
                      className="bg-accent text-accent-foreground"
                    >
                      Featured
                    </Badge>
                  )}
                </div>

                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="outline"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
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

        <div className="text-center mt-12 fade-in-up">
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            asChild
          >
            <Link to="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;

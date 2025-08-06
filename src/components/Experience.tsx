import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "Dominus I.T Computer Trading",
      position: "Full-Stack Developer",
      location: "Molugan, El Salvador City, Philippines",
      duration: "2022 - Present",
      description:
        "Lead development of multiple web applications using React, Node.js, and cloud services. Focused on building scalable, maintainable code and enhancing user experience.",
      achievements: [
        "Improved application performance by 30%",
        "Implemented CI/CD pipelines for faster deployments",
        "Reduced bug count by 40% through automated testing",
        "Led team in adopting Agile methodologies",
      ],
      technologies: ["React", "Node.js", "AWS", "Docker", "PostgreSQL"],
    },
    {
      company: "Tech Solutions Inc.",
      position: "Frontend Developer",
      location: "Remote",
      duration: "2020 - 2022",
      description:
        "Developed responsive web applications and collaborated with design team to implement pixel-perfect UIs. Built reusable component library used across multiple projects.",
      achievements: [
        "Built component library with 50+ components",
        "Improved mobile performance by 45%",
        "Reduced development time by 30%",
        "Contributed to design system",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Styled Components",
        "Jest",
        "Storybook",
      ],
    },
    {
      company: "Freelance Web Developer",
      position: "Full-Stack Developer",
      location: "Remote",
      duration: "2020 - 2021",
      description:
        "Developed custom websites and web applications for clients across various industries. Worked directly with clients to gather requirements and deliver solutions.",
      achievements: [
        "Delivered 20+ client projects",
        "Maintained 98% client satisfaction rate",
        "Reduced project delivery time by 25%",
        "Established testing procedures",
      ],
      technologies: ["React", "PHP", "WordPress", "MySQL", "jQuery"],
    },
  ];

  const education = [
    {
      degree: "Bachelor of Information Technology",
      school: "University of Science and Technology Northern Mindanao",
      duration: "2021 - 2025",
      location: "Lapasan, Cagayan de Oro",
      achievements: ["Dean's List", "IT Honor Society", "Academic Excellence"],
    },
  ];

  return (
    <section className="py-20 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My professional journey and the impact I've made at various
            organizations.
          </p>
        </div>

        <div className="space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className="card-hover border-border fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                      <h3 className="text-2xl font-bold">{exp.position}</h3>
                      <Badge
                        variant="secondary"
                        className="w-fit bg-primary/10 text-primary"
                      >
                        {exp.duration}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Building className="h-4 w-4" />
                        <span>{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">
                      {exp.description}
                    </p>

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Key Achievements:</h4>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:w-64">
                    <h4 className="font-semibold mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="outline"
                          className="text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="fade-in-up">
          <h3 className="text-3xl font-bold mb-8 text-center">
            <span className="text-gradient">Education</span>
          </h3>

          {education.map((edu, index) => (
            <Card key={index} className="card-hover border-border">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <h4 className="text-xl font-bold mb-2">{edu.degree}</h4>
                    <div className="flex items-center gap-4 text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <Building className="h-4 w-4" />
                        <span>{edu.school}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.achievements.map((achievement, achIndex) => (
                        <Badge
                          key={achIndex}
                          variant="outline"
                          className="text-xs"
                        >
                          {achievement}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-accent/10 text-accent w-fit"
                  >
                    {edu.duration}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

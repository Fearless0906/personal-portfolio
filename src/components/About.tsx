import { Card, CardContent } from "@/components/ui/card";
import { Code, Palette, Rocket, Users } from "lucide-react";

const About = () => {
  const skills = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "React, TypeScript, Next.js, Tailwind CSS",
      color: "text-primary",
    },
    {
      icon: Rocket,
      title: "Backend Development",
      description: "Node.js, Python, PostgreSQL, MongoDB",
      color: "text-accent",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Figma, Adobe XD, User Research, Prototyping",
      color: "text-primary-glow",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Agile, Git, Code Reviews, Team Leadership",
      color: "text-accent-glow",
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate full-stack developer with a year of hands-on
            experience creating digital solutions that bridge the gap between
            design and functionality. I love turning complex problems into
            simple, beautiful designs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="fade-in-left">
            <h3 className="text-2xl font-bold mb-6">My Journey</h3>
            <p className="text-muted-foreground mb-4">
              With a solid foundation in web development and a genuine passion
              for modern technologies, I've embarked on an exciting journey in
              software development. My focus began with front-end development,
              learning and implementing modern frameworks like React and
              Next.js, while actively expanding into full-stack development.
            </p>
            <p className="text-muted-foreground mb-4">
              In my professional experience, I've contributed to meaningful
              projects, collaborated with talented teams, and built responsive
              web applications that solve real-world problems. I take pride in
              writing clean, maintainable code and creating user-friendly
              interfaces that enhance the user experience.
            </p>
            <p className="text-muted-foreground">
              I maintain a commitment to best practices, clean code
              architecture, and staying current with industry trends. Beyond
              coding, I actively contribute to the developer community through
              open-source projects and technical mentorship, believing in the
              power of knowledge sharing and collaborative growth.
            </p>
          </div>

          <div className="fade-in-right">
            <div className="card-gradient rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Experience</span>
                  <span className="font-medium">1+ Year</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Projects Completed
                  </span>
                  <span className="font-medium">10+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium">
                    Molugan, El Salvador City, Philippines
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Availability</span>
                  <span className="font-medium text-accent">Open to Work</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 fade-in-up">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card key={index} className="card-hover border-border bg-card">
                <CardContent className="p-6 text-center">
                  <Icon className={`h-12 w-12 mx-auto mb-4 ${skill.color}`} />
                  <h3 className="text-lg font-semibold mb-2">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {skill.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;

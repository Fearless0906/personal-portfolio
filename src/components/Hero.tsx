import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import { supabase } from "@/integrations/supabase/clients";
import { toast } from "sonner";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const downloadResume = async () => {
    try {
      const { data, error } = await supabase.storage
        .from("documents")
        .download("jason-piit-resume.pdf");

      if (error) {
        // If file doesn't exist, show a message
        toast.error("Resume not available", {
          description:
            "Please upload your resume file to make it available for download.",
        });
        return;
      }

      // Create a blob URL and trigger download
      const url = URL.createObjectURL(data);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Jason-Piit-Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("Resume downloaded!", {
        description: "Your resume has been downloaded successfully.",
      });
    } catch (error) {
      console.error("Error downloading resume:", error);
      toast.error("Download failed", {
        description:
          "There was an error downloading the resume. Please try again.",
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-gradient opacity-90" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Hi, I'm <span className="text-gradient">Jason Piit</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Full-Stack Developer & UI/UX Designer crafting beautiful digital
          experiences with modern technologies and user-centered design.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary-glow shadow-primary transition-all duration-300 hover:shadow-lg hover:scale-105"
            onClick={scrollToProjects}
          >
            View My Work
            <ArrowDown className="ml-2 h-4 w-4" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="border-accent text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-105"
            onClick={downloadResume}
          >
            <Download className="mr-2 h-4 w-4" />
            Download Resume
          </Button>
        </div>

        <div className="flex justify-center space-x-6">
          <a
            href="https://github.com/Fearless0906"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/jason-piit-47b8a316b/?jobid=1234"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:jasonpiit9@gmail.com"
            className="text-muted-foreground hover:text-accent transition-colors duration-300 hover:scale-110 transform"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;

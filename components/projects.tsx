"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Airport Lost & Found System",
    description:
      "A full-stack web-based system to digitize airport lost & found operations, enabling item reporting, tracking, and verification. Reduced manual handling by 60-70% with optimized database schema.",
    tech: ["HTML", "CSS", "Tailwind CSS", "PHP", "MySQL"],
    github: "https://github.com/Parulvera/Airport-Lost-found",
    period: "Jun 2025 – Jul 2025",
    highlights: ["60-70% reduction in manual processing", "~65% improved data accuracy"],
  },
  {
    title: "AI Based Health Chatbot",
    description:
      "An AI-powered conversational chatbot for symptom-based health guidance using JavaScript and external APIs. Implemented intent detection and response-mapping logic for reliable health information.",
    tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "API"],
    github: "https://github.com/Parulvera/AI-Health-Chatbot",
    period: "Dec 2024 – Feb 2025",
    highlights: ["~75% improvement in query resolution", "~60% increased response accuracy"],
  },
  {
    title: "Kalaghar - Art Marketplace",
    description:
      "A full-stack art marketplace platform connecting artists and buyers, supporting artwork listings for both digital and physical art. Features secure authentication and payment workflow integration.",
    tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/Parulvera/Art-Marketplace-Website",
    period: "Jul 2024 – Nov 2024",
    highlights: ["~65% improved conversion rate", "~55% increased user trust"],
  },
]

export function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-primary font-medium tracking-wide mb-2">My Work</p>
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative p-8 bg-card rounded-2xl border border-border/50 transition-all duration-500 hover:shadow-xl hover:border-primary/20 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="space-y-4 flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {project.period}
                      </p>
                      <h3 className="text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                      >
                        <ArrowUpRight className="h-3 w-3" />
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-secondary rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 gap-2 hover:scale-105 transition-all duration-300"
          >
            <a
              href="https://github.com/Parulvera"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
              See More on GitHub
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

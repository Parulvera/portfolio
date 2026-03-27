"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github, ArrowUpRight, Sparkles, Calendar, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Airport Lost & Found System",
    description:
      "A full-stack web-based system to digitize airport lost & found operations, enabling item reporting, tracking, and verification. Reduced manual handling by 60-70% with optimized database schema.",
    tech: ["HTML", "CSS", "Tailwind CSS", "PHP", "MySQL"],
    github: "https://github.com/Parulvera/Airport-Lost-found",
    period: "Jun 2025 – Jul 2025",
    highlights: ["60-70% reduction in manual processing", "~65% improved data accuracy"],
    gradient: "from-blue-500/20 via-cyan-500/10 to-teal-500/20",
    accentColor: "text-blue-500",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop",
  },
  {
    title: "AI Based Health Chatbot",
    description:
      "An AI-powered conversational chatbot for symptom-based health guidance using JavaScript and external APIs. Implemented intent detection and response-mapping logic for reliable health information.",
    tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "API"],
    github: "https://github.com/Parulvera/AI-Health-Chatbot",
    period: "Dec 2024 – Feb 2025",
    highlights: ["~75% improvement in query resolution", "~60% increased response accuracy"],
    gradient: "from-emerald-500/20 via-green-500/10 to-teal-500/20",
    accentColor: "text-emerald-500",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
  },
  {
    title: "Kalaghar - Art Marketplace",
    description:
      "A full-stack art marketplace platform connecting artists and buyers, supporting artwork listings for both digital and physical art. Features secure authentication and payment workflow integration.",
    tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/Parulvera/Art-Marketplace-Website",
    period: "Jul 2024 – Nov 2024",
    highlights: ["~65% improved conversion rate", "~55% increased user trust"],
    gradient: "from-purple-500/20 via-violet-500/10 to-pink-500/20",
    accentColor: "text-purple-500",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=400&fit=crop",
  },
]

export function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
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
    <section id="projects" ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-primary font-medium tracking-wide mb-2 flex items-center justify-center gap-2">
            <Layers className="w-4 h-4" />
            My Work
          </p>
          <h2 className="text-3xl md:text-5xl font-bold font-serif">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A collection of projects that showcase my passion for building impactful web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className={`group relative overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                transform: hoveredIndex === index ? "translateY(-12px) scale(1.02)" : "translateY(0) scale(1)",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  crossOrigin="anonymous"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                
                {/* Featured badge */}
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm border-0">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Featured
                  </Badge>
                </div>

                {/* Period badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant="outline" className="bg-card/90 backdrop-blur-sm border-0 text-xs">
                    <Calendar className="w-3 h-3 mr-1" />
                    {project.period}
                  </Badge>
                </div>
              </div>

              <CardHeader className="relative pb-2">
                <h3 className={`text-xl font-bold group-hover:${project.accentColor} transition-colors`}>
                  {project.title}
                </h3>
              </CardHeader>

              <CardContent className="relative space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((highlight, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full"
                    >
                      <ArrowUpRight className={`w-3 h-3 ${project.accentColor}`} />
                      {highlight}
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs font-normal border-border/50 bg-background/50"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.tech.length > 4 && (
                    <Badge variant="outline" className="text-xs font-normal border-border/50 bg-background/50">
                      +{project.tech.length - 4}
                    </Badge>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-2">
                  <Button asChild size="sm" variant="default" className="flex-1 group/btn">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                      Code
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="flex-1 group/btn">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Card>
          ))}
        </div>

        {/* View more */}
        <div
          className={`text-center mt-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 gap-2 hover:scale-105 transition-all duration-300 group"
          >
            <a href="https://github.com/Parulvera" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4 group-hover:rotate-12 transition-transform" />
              See More on GitHub
              <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

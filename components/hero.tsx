"use client"

import { useEffect, useState } from "react"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section className="min-h-screen flex flex-col justify-center relative px-6 pt-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-primary font-medium tracking-wide opacity-0 animate-fade-in-up stagger-1">
              Hello, I&apos;m
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight opacity-0 animate-fade-in-up stagger-2">
              Parul Verma
            </h1>
            <div className="flex items-center gap-3 opacity-0 animate-fade-in-up stagger-3">
              <div className="h-px w-12 bg-primary" />
              <p className="text-xl md:text-2xl text-muted-foreground">
                Full Stack Developer
              </p>
            </div>
          </div>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed opacity-0 animate-fade-in-up stagger-4">
            Crafting digital experiences with code. I build accessible,
            performant web applications with a focus on clean design and
            thoughtful interactions.
          </p>

          <div className="flex flex-wrap items-center gap-4 opacity-0 animate-fade-in-up stagger-5">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <a href="#projects">View My Work</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-8 transition-all duration-300 hover:scale-105"
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          <div className="flex items-center gap-4 pt-4 opacity-0 animate-fade-in-up stagger-6">
            <a
              href="https://github.com/Parulvera"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/parul13/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:vermaparul0001@gmail.com"
              className="p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in stagger-6">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          <span className="text-sm">Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: "3s" }} />
    </section>
  )
}

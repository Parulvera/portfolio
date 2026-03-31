"use client"

import { useEffect, useState } from "react"
import { ArrowDown, Github, Linkedin, Mail, Download, Sparkles, Code, Coffee, Zap, Terminal, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const roles = ["Full Stack Developer", "React Enthusiast", "Problem Solver", "Code Crafter"]

const stickyNotes = [
  {
    text: "// Code is poetry",
    subtext: "written in logic",
    font: "font-mono text-xs",
    rotation: "-rotate-3",
    bg: "bg-amber-100 dark:bg-amber-900/40",
    icon: Terminal,
    position: "top-0 right-0",
  },
  {
    text: '"Great code is',
    subtext: 'invisible design"',
    font: "font-serif italic text-xs",
    rotation: "rotate-2",
    bg: "bg-pink-100 dark:bg-pink-900/40",
    icon: Sparkles,
    position: "top-32 right-12",
  },
  {
    text: "Every bug is a",
    subtext: "learning opportunity",
    font: "font-sans text-xs",
    rotation: "-rotate-4",
    bg: "bg-emerald-100 dark:bg-emerald-900/40",
    icon: Code,
    position: "top-64 right-0",
  },
  {
    text: "Build for users,",
    subtext: "not just machines",
    font: "font-sans text-xs",
    rotation: "rotate-3",
    bg: "bg-orange-100 dark:bg-orange-900/40",
    icon: Coffee,
    position: "top-96 right-20",
  },
  {
    text: "Ship > Perfect",
    subtext: "Move fast & iterate",
    font: "font-mono text-xs font-bold",
    rotation: "-rotate-2",
    bg: "bg-blue-100 dark:bg-blue-900/40",
    icon: Zap,
    position: "top-20 right-48",
  },
]

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const role = roles[currentRole]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < role.length) {
          setDisplayText(role.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }
      }
    }, isDeleting ? 50 : 100)
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRole, mounted])

  if (!mounted) return null

  return (
    <section className="min-h-screen flex flex-col justify-center relative px-6 pt-20 overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            {/* Profile Photo - Small, Left side */}
            <div className="flex items-center gap-4 opacity-0 animate-fade-in-up stagger-0">
              <div className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-pulse" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-primary shadow-lg">
                  <Image
                    src="/profile.jpg"
                    alt="Parul Verma"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <div>
                <p className="text-xs md:text-sm font-medium text-primary">Hey there! 👋</p>
                <p className="text-xs text-muted-foreground">Parul Verma</p>
              </div>
            </div>
            {/* Available badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium opacity-0 animate-fade-in-up stagger-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Available for opportunities
            </div>

            <div className="space-y-4">
              <p className="text-primary font-medium tracking-wide opacity-0 animate-fade-in-up stagger-2">
                Hello, I&apos;m
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight opacity-0 animate-fade-in-up stagger-3">
                <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent bg-[length:200%_auto] hover:animate-shimmer">
                  Parul Verma
                </span>
              </h1>
              <div className="h-10 flex items-center gap-3 opacity-0 animate-fade-in-up stagger-4">
                <div className="h-px w-12 bg-primary" />
                <p className="text-lg md:text-xl text-muted-foreground">
                  {displayText}
                  <span className="animate-pulse text-primary">|</span>
                </p>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed opacity-0 animate-fade-in-up stagger-5">
              Crafting digital experiences with code. I build accessible,
              performant web applications with a focus on clean design and
              thoughtful interactions.
            </p>

            <div className="flex flex-wrap items-center gap-3 md:gap-4 opacity-0 animate-fade-in-up stagger-6">
              <Button
                asChild
                size="lg"
                className="rounded-full px-6 md:px-8 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 group text-sm md:text-base"
              >
                <a href="/Parul_Verma_CV.pdf" download>
                  <Download className="h-4 w-4 mr-2 group-hover:animate-bounce" />
                  Download CV
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-6 md:px-8 transition-all duration-300 hover:scale-105 group text-sm md:text-base"
              >
                <a href="#contact">
                  <Mail className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" />
                  Get In Touch
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-3 md:gap-4 pt-4 opacity-0 animate-fade-in-up stagger-7">
              {[
                { href: "https://github.com/Parulvera", icon: Github, label: "GitHub" },
                { href: "https://www.linkedin.com/in/parul13/", icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:vermaparul0001@gmail.com", icon: Mail, label: "Email" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 md:p-3 rounded-xl bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg group"
                >
                  <social.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Side - Sticky Notes (Hidden on mobile) */}
          <div className="hidden lg:block relative h-screen max-h-[600px] flex items-start justify-center pt-12">
            {stickyNotes.map((note, index) => (
              <div
                key={index}
                className={`absolute ${note.position} p-3 md:p-4 w-36 md:w-40 rounded-lg shadow-lg ${note.bg} ${note.rotation} transition-all duration-500 hover:scale-110 hover:rotate-0 hover:z-20 cursor-default group border-l-4 border-foreground/20 opacity-0 animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.15 + 0.5}s` }}
              >
                {/* Tape effect */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-3 bg-gradient-to-b from-white/40 to-white/10 rounded-sm shadow-sm" />
                <note.icon className="w-4 h-4 mb-1 text-foreground/70 group-hover:text-primary transition-colors" />
                <p className={`${note.font} text-foreground/90 font-semibold text-xs md:text-sm leading-tight`}>{note.text}</p>
                <p className={`${note.font} text-foreground/60 text-xs leading-tight mt-0.5`}>{note.subtext}</p>
              </div>
            ))}

            {/* Floating code symbols */}
            <div className="absolute top-8 right-56 text-4xl md:text-6xl font-mono text-primary/20 animate-float select-none">
              {"</>"}
            </div>
            <div className="absolute bottom-24 right-12 text-3xl md:text-4xl font-mono text-accent/20 animate-float select-none" style={{ animationDelay: "1s" }}>
              {"{ }"}
            </div>
            <div className="absolute top-1/2 right-72 text-2xl md:text-3xl font-mono text-primary/15 animate-float select-none" style={{ animationDelay: "2s" }}>
              {"=>"}
            </div>
            
            {/* Small floating hearts/stars */}
            <Heart className="absolute top-32 right-64 w-3 h-3 md:w-4 md:h-4 text-pink-400/40 animate-float" style={{ animationDelay: "1.5s" }} />
            <Zap className="absolute bottom-48 right-56 w-4 h-4 md:w-5 md:h-5 text-amber-400/40 animate-float" style={{ animationDelay: "2.5s" }} />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in stagger-6">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}

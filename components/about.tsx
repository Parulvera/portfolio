"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Coffee, Heart, Lightbulb, MapPin, GraduationCap, Zap, Trophy } from "lucide-react"

const stats = [
  { value: "500+", label: "DSA Problems", icon: Trophy },
  { value: "5+", label: "Projects Built", icon: Code },
  { value: "2027", label: "Graduating", icon: GraduationCap },
]

const floatingCards = [
  { text: "Coffee Lover", icon: Coffee, position: "-top-4 -right-4", delay: "0s", color: "text-amber-500" },
  { text: "Loves Coding", icon: Heart, position: "-bottom-4 -left-4", delay: "1s", color: "text-red-500" },
  { text: "Dev Mode: ON", icon: Code, position: "top-1/2 -right-8", delay: "2s", color: "text-emerald-500" },
]

const interests = [
  "Web Development",
  "UI/UX Design",
  "Open Source",
  "Problem Solving",
  "Learning New Tech",
]

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 bg-secondary/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-primary font-medium tracking-wide mb-2 flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" />
            Get To Know Me
          </p>
          <h2 className="text-3xl md:text-5xl font-bold font-serif">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Image with floating cards */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto -mt-8">
              {/* Animated rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-spin-slow" style={{ padding: "20px" }} />
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/20" style={{ padding: "40px", animation: "spin-slow 25s linear infinite reverse" }} />
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse" />
              
              {/* Main image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt="Parul Verma"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating cards around photo */}
              {floatingCards.map((card, index) => (
                <Card
                  key={card.text}
                  className={`absolute ${card.position} p-3 shadow-lg animate-float bg-card/90 backdrop-blur-sm border-border/50 hover:scale-110 transition-transform cursor-default`}
                  style={{ animationDelay: card.delay }}
                >
                  <div className="flex items-center gap-2">
                    <card.icon className={`w-4 h-4 ${card.color}`} />
                    <span className="text-sm font-medium whitespace-nowrap">{card.text}</span>
                  </div>
                </Card>
              ))}

              {/* Small decorative elements */}
              <div className="absolute -top-6 left-1/4 w-3 h-3 bg-primary rounded-full animate-float" style={{ animationDelay: "0.5s" }} />
              <div className="absolute -bottom-2 right-1/4 w-2 h-2 bg-accent rounded-full animate-float" style={{ animationDelay: "1.5s" }} />
            </div>
          </div>

          {/* Content */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">
                Hey there! I&apos;m <span className="text-primary">Parul</span>
              </h3>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I&apos;m a B.Tech Computer Science student at Lovely Professional
                University, passionate about creating elegant solutions to
                complex problems. My journey in tech started with curiosity and
                has evolved into a dedication for full-stack development.
              </p>
              <p>
                I specialize in building responsive web applications using
                modern technologies like React, Node.js, and various databases.
                I believe in writing clean, maintainable code that delivers
                exceptional user experiences.
              </p>
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium">Punjab, India</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-accent/50 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Lightbulb className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Focus</p>
                    <p className="font-medium">Full Stack Dev</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map((stat, index) => (
                <Card
                  key={stat.label}
                  className={`text-center p-4 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:scale-110 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 scroll-in-up group`}
                  style={{ animationDelay: `${400 + index * 150}ms` }}
                >
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors mx-auto w-fit mb-2">
                    <stat.icon className="w-5 h-5 text-primary group-hover:scale-125 transition-transform" />
                  </div>
                  <p className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </Card>
              ))}
            </div>

            {/* Interests */}
            <div className="pt-4">
              <p className="text-sm font-medium mb-3">Things I&apos;m passionate about:</p>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span
                    key={interest}
                    className={`px-3 py-1.5 text-sm rounded-full bg-primary/10 text-primary hover:bg-primary/20 hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-default scroll-in-up group`}
                    style={{ animationDelay: `${700 + index * 75}ms` }}
                  >
                    <span className="group-hover:text-accent transition-colors">{interest}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

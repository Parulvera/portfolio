"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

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
    <section id="about" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt="Parul Verma"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-float" />
              <div
                className="absolute -bottom-2 -left-2 w-6 h-6 bg-accent rounded-full animate-float"
                style={{ animationDelay: "2s" }}
              />
            </div>
          </div>

          {/* Content */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="space-y-2">
              <p className="text-primary font-medium tracking-wide">About Me</p>
              <h2 className="text-3xl md:text-4xl font-bold">
                Passionate about building impactful solutions
              </h2>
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
              <p>
                When I&apos;m not coding, you&apos;ll find me participating in
                hackathons, solving DSA problems, or exploring new technologies.
                I&apos;m always eager to learn and take on new challenges.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-secondary/50 rounded-xl">
                <p className="text-2xl font-bold text-primary">100+</p>
                <p className="text-sm text-muted-foreground">
                  DSA Problems Solved
                </p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-xl">
                <p className="text-2xl font-bold text-primary">3+</p>
                <p className="text-sm text-muted-foreground">
                  Projects Completed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

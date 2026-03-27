"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Award, BookOpen } from "lucide-react"

const education = [
  {
    institution: "Lovely Professional University",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    period: "Aug 2023 - Present",
    grade: "CGPA: 6.2",
    location: "Phagwara, Punjab",
  },
  {
    institution: "Govt Senior Secondary School",
    degree: "Intermediate",
    field: "",
    period: "April 2022 - March 2023",
    grade: "Percentage: 77%",
    location: "Karsog, Himachal Pradesh",
  },
  {
    institution: "Day Star Public School",
    degree: "Matriculation",
    field: "",
    period: "April 2020 - March 2021",
    grade: "Percentage: 99%",
    location: "Karsog, Himachal Pradesh",
  },
]

const trainings = [
  {
    title: "Logic Building, Programming and Data Structures",
    provider: "LPU (Skill Development Course)",
    period: "Jun 2025 – Jul 2025",
    highlights: [
      "Completed 5-week program on logic building and core data structures",
      "Solved 100+ coding problems using structured algorithms",
      "Earned Grade A with strong proficiency in algorithmic thinking",
    ],
  },
]

const certificates = [
  {
    title: "Cloud Computing",
    provider: "NPTEL (12-Week Course)",
    period: "Jan 2025 – Apr 2025",
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    provider: "IBM",
    period: "Aug 2024 - Sep 2024",
  },
  {
    title: "Digital Systems: From Logic Gates to Processors",
    provider: "Online Course",
    period: "Aug 2024 – Sep 2024",
  },
]

export function Experience() {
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
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 px-6 bg-secondary/30"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-primary font-medium tracking-wide mb-2">
            My Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Education & Training
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-primary/10 rounded-xl">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-3 top-2 bottom-2 w-px bg-border" />

              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div
                    key={edu.institution}
                    className={`relative pl-10 transition-all duration-500 ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-card border-2 border-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>

                    <div className="p-5 bg-card rounded-xl border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                      <p className="text-sm text-primary font-medium mb-1">
                        {edu.period}
                      </p>
                      <h4 className="font-semibold text-lg">{edu.institution}</h4>
                      <p className="text-muted-foreground">
                        {edu.degree}
                        {edu.field && ` in ${edu.field}`}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-sm text-muted-foreground">
                          {edu.location}
                        </p>
                        <span className="text-sm font-medium text-primary">
                          {edu.grade}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Training & Certificates */}
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            {/* Training */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-accent/10 rounded-xl">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Training</h3>
              </div>

              {trainings.map((training, index) => (
                <div
                  key={training.title}
                  className={`p-5 bg-card rounded-xl border border-border/50 hover:shadow-lg hover:border-accent/20 transition-all duration-300 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${index * 150 + 300}ms` }}
                >
                  <p className="text-sm text-accent font-medium mb-1">
                    {training.period}
                  </p>
                  <h4 className="font-semibold text-lg">{training.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    {training.provider}
                  </p>
                  <ul className="space-y-2">
                    {training.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certificates */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Certificates</h3>
              </div>

              <div className="space-y-3">
                {certificates.map((cert, index) => (
                  <div
                    key={cert.title}
                    className={`p-4 bg-card rounded-xl border border-border/50 hover:shadow-md hover:border-primary/20 transition-all duration-300 ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                    style={{ transitionDelay: `${index * 100 + 500}ms` }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{cert.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {cert.provider}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {cert.period}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"

const skills = {
  languages: ["C++", "JavaScript", "C", "PHP"],
  frameworks: ["React.js", "Node.js", "Express.js", "Tailwind CSS"],
  databases: ["MySQL", "MongoDB"],
  tools: ["Git", "GitHub", "Postman", "VS Code"],
  soft: ["Problem-Solving", "Communication", "Innovation", "Adaptability"],
}

const skillCategories = [
  { name: "Languages", items: skills.languages, color: "bg-primary" },
  { name: "Frameworks & Libraries", items: skills.frameworks, color: "bg-accent" },
  { name: "Databases", items: skills.databases, color: "bg-primary" },
  { name: "Tools & Platforms", items: skills.tools, color: "bg-accent" },
  { name: "Soft Skills", items: skills.soft, color: "bg-primary" },
]

export function Skills() {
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
    <section id="skills" ref={sectionRef} className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-primary font-medium tracking-wide mb-2">
            What I Know
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Skills & Technologies</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.name}
              className={`p-6 bg-card rounded-2xl border border-border/50 transition-all duration-500 hover:shadow-lg hover:-translate-y-1 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${category.color}`} />
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 text-sm bg-secondary rounded-full transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-primary-foreground cursor-default ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                    style={{
                      transitionDelay: `${categoryIndex * 100 + skillIndex * 50}ms`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

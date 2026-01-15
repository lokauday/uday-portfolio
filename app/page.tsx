"use client";

import { motion } from "framer-motion";
import { Download, Mail, Linkedin, Copy, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Section } from "@/components/section";
import { SkillChips } from "@/components/skill-chips";
import { Timeline } from "@/components/timeline";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { useRecruiterMode } from "@/lib/recruiter-mode-provider";

export default function Home() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);
  const { enabled: recruiterMode } = useRecruiterMode();

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col items-center gap-4 mb-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 text-xs font-medium text-muted-foreground shadow-sm">
                <span
                  className={`h-2 w-2 rounded-full ${profile.availability.status === "open" ? "bg-emerald-500 animate-pulse" : "bg-amber-400"}`}
                  aria-hidden="true"
                />
                <span>{profile.availability.text}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
              {profile.personal.name.split(" ").map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
            >
              {profile.personal.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto"
            >
              {profile.personal.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <Link href="/resume">
                <Button size="lg" className="w-full sm:w-auto">
                  <Download className="mr-2 h-5 w-5" />
                  View Resume
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Me
                </Button>
              </Link>
              {profile.personal.linkedin && (
                <a
                  href={profile.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button variant="outline" size="lg" className="w-full">
                    <Linkedin className="mr-2 h-5 w-5" />
                    LinkedIn
                  </Button>
                </a>
              )}
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className={`grid grid-cols-2 md:grid-cols-4 max-w-3xl mx-auto ${recruiterMode ? "gap-4" : "gap-6"}`}
            >
              {[
                { label: "Years Experience", value: "3+" },
                { label: "Certifications", value: profile.certifications.length.toString() },
                { label: "Projects", value: profile.projects.length.toString() },
                { label: "Skills", value: profile.skills.length.toString() },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm"
            >
              <button
                onClick={() => copyToClipboard(profile.personal.email, "email")}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {copied === "email" ? (
                  <>
                    <Check className="h-4 w-4 text-primary" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    <span>{profile.personal.email}</span>
                    <Copy className="h-4 w-4" />
                  </>
                )}
              </button>
              <span className="text-muted-foreground">•</span>
              <button
                onClick={() => copyToClipboard(profile.personal.phone, "phone")}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {copied === "phone" ? (
                  <>
                    <Check className="h-4 w-4 text-primary" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <span>{profile.personal.phone}</span>
                    <Copy className="h-4 w-4" />
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Recruiter Quick Scan */}
      {recruiterMode && (
        <Section
          id="quick-scan"
          title="Quick Scan"
          subtitle="Recruiter-friendly highlights for fast screening"
          className="bg-muted/30"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 recruiter-density-tight">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Top Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {profile.recruiterQuickScan.topSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Core Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {profile.recruiterQuickScan.coreTools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Recent Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {profile.recruiterQuickScan.recentImpact.map((impact) => (
                    <li key={impact}>{impact}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {profile.certifications.map((cert) => (
                    <li key={cert.name}>{cert.name}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>
      )}

      {/* Now Section */}
      <Section id="now" title="Now" subtitle="What I'm focused on this season">
        <div className="grid md:grid-cols-2 gap-6">
          {profile.now.map((item) => (
            <Card key={item.label} className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">{item.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" title="Skills" subtitle="Technical expertise across networking, security, and cloud technologies">
        <SkillChips skills={profile.skills} />
      </Section>

      {/* Experience Section */}
      <Section id="experience" title="Experience" subtitle="Building robust network infrastructure and security solutions">
        <Timeline experiences={profile.experiences} />
      </Section>

      {/* Certifications Section */}
      <Section id="certifications" title="Certifications" subtitle="Industry-recognized credentials validating technical expertise">
        <div className="grid md:grid-cols-2 gap-6">
          {profile.certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{cert.name}</CardTitle>
                  <CardDescription>{cert.issuer}</CardDescription>
                </CardHeader>
                <CardContent>
                  {cert.year && (
                    <p className="text-sm text-muted-foreground">Issued: {cert.year}</p>
                  )}
                  {cert.credentialId && (
                    <p className="text-sm text-muted-foreground">ID: {cert.credentialId}</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Toolbox Section */}
      <Section id="toolbox" title="Toolbox" subtitle="Tools and technologies I use daily">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.toolbox.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-md bg-muted text-sm text-muted-foreground"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Featured Projects */}
      <Section id="projects" title="Featured Projects" subtitle="Selected work showcasing technical solutions and implementations">
        <div className="grid md:grid-cols-2 gap-6">
          {profile.projects.slice(0, 3).map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/projects">
            <Button variant="outline" size="lg">
              View All Projects
            </Button>
          </Link>
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials" title="Testimonials" subtitle="What colleagues and peers say">
        <div className="grid md:grid-cols-2 gap-6">
          {profile.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                    {testimonial.isPlaceholder && (
                      <span className="text-xs text-muted-foreground/50">Placeholder</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
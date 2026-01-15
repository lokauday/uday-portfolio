"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export default function ResumePage() {
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    window.print();
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(profile.personal.resumeSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 no-print flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <Button onClick={handleDownload} size="lg">
            <Download className="mr-2 h-5 w-5" />
            Download PDF
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">
            Use your browser&apos;s print function (Ctrl+P / Cmd+P) to save as PDF.
          </p>
        </div>
        <Button variant="outline" onClick={handleCopySummary} className="md:self-start">
          {copied ? <Check className="mr-2 h-4 w-4 text-primary" /> : <Copy className="mr-2 h-4 w-4" />}
          Copy Resume Summary
        </Button>
      </div>

      <div className="bg-background border border-border rounded-lg p-8 md:p-12 print:border-0 print:shadow-none">
        {/* Header */}
        <header className="mb-8 pb-8 border-b border-border">
          <h1 className="text-4xl font-bold mb-2">{profile.personal.name}</h1>
          <p className="text-xl text-muted-foreground mb-4">{profile.personal.title}</p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span>{profile.personal.email}</span>
            <span>•</span>
            <span>{profile.personal.phone}</span>
            {profile.personal.location && (
              <>
                <span>•</span>
                <span>{profile.personal.location}</span>
              </>
            )}
            {profile.personal.linkedin && (
              <>
                <span>•</span>
                <a href={profile.personal.linkedin} className="hover:text-foreground">
                  LinkedIn
                </a>
              </>
            )}
          </div>
        </header>

        {/* Summary */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 border-b border-border pb-2">Professional Summary</h2>
          <p className="text-muted-foreground leading-relaxed">{profile.personal.resumeSummary}</p>
        </section>

        {/* Experience */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 border-b border-border pb-2">Professional Experience</h2>
          <div className="space-y-6">
            {profile.experiences.map((exp, index) => (
              <div key={index} className={index < profile.experiences.length - 1 ? "pb-6 border-b border-border" : ""}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <p className="text-lg font-semibold text-primary">{exp.company}</p>
                  </div>
                  <div className="mt-2 md:mt-0 text-sm text-muted-foreground">
                    <p>{exp.period}</p>
                    {exp.location && <p>{exp.location}</p>}
                  </div>
                </div>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
                  {exp.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 border-b border-border pb-2">Technical Skills</h2>
          {Object.entries(
            profile.skills.reduce((acc, skill) => {
              if (!acc[skill.category]) acc[skill.category] = [];
              acc[skill.category].push(skill.name);
              return acc;
            }, {} as Record<string, string[]>)
          ).map(([category, skills]) => (
            <div key={category} className="mb-4">
              <h3 className="font-semibold mb-2">{category}:</h3>
              <p className="text-muted-foreground">{skills.join(", ")}</p>
            </div>
          ))}
        </section>

        {/* Certifications */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 border-b border-border pb-2">Certifications</h2>
          <ul className="space-y-2">
            {profile.certifications.map((cert, index) => (
              <li key={index} className="flex flex-col md:flex-row md:justify-between">
                <span className="font-semibold">{cert.name}</span>
                <span className="text-muted-foreground">
                  {cert.issuer}
                  {cert.year && ` • ${cert.year}`}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Application Kit */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 border-b border-border pb-2">Application Kit</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Short Bio (50 words)</h3>
              <p className="text-muted-foreground">{profile.applicationKit.shortBio50}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Short Bio (120 words)</h3>
              <p className="text-muted-foreground">{profile.applicationKit.shortBio120}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Core Keywords</h3>
              <p className="text-muted-foreground">{profile.applicationKit.coreKeywords.join(", ")}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Links</h3>
              <div className="flex flex-wrap gap-4 text-muted-foreground">
                {profile.applicationKit.links.linkedin && (
                  <a href={profile.applicationKit.links.linkedin} className="hover:text-foreground">
                    LinkedIn
                  </a>
                )}
                {profile.applicationKit.links.github && (
                  <a href={profile.applicationKit.links.github} className="hover:text-foreground">
                    GitHub
                  </a>
                )}
                {profile.applicationKit.links.portfolio && (
                  <a href={profile.applicationKit.links.portfolio} className="hover:text-foreground">
                    Portfolio
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-2xl font-bold mb-4 border-b border-border pb-2">Education</h2>
          <div className="space-y-4">
            {profile.education.map((edu, index) => (
              <div key={index}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-1">
                  <div>
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                  </div>
                  <div className="mt-1 md:mt-0 text-sm text-muted-foreground">
                    <p>{edu.period}</p>
                    {edu.location && <p>{edu.location}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
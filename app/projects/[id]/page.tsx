import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Calendar, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/json-ld";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return profile.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = profile.projects.find((p) => p.id === id);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `${siteUrl}/projects/${project.id}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `${siteUrl}/projects/${project.id}`,
      images: [
        `${siteUrl}/api/og?title=${encodeURIComponent(project.title)}&subtitle=${encodeURIComponent(
          project.company ?? "Case Study"
        )}`,
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [
        `${siteUrl}/api/og?title=${encodeURIComponent(project.title)}&subtitle=${encodeURIComponent(
          project.company ?? "Case Study"
        )}`,
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = profile.projects.find((p) => p.id === id);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  if (!project) {
    notFound();
  }

  const projectIndex = profile.projects.findIndex((p) => p.id === project.id);
  const previous = profile.projects[projectIndex - 1];
  const next = profile.projects[projectIndex + 1];
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    { name: "Projects", url: `${siteUrl}/projects` },
    { name: project.title, url: `${siteUrl}/projects/${project.id}` },
  ]);

  return (
    <div className="min-h-screen pt-16 pb-20">
      <JsonLd data={breadcrumbJsonLd} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/projects" className="inline-flex items-center mb-8 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-4">
            {project.company && (
              <div className="flex items-center">
                <Building2 className="mr-2 h-4 w-4" />
                {project.company}
              </div>
            )}
            <div className="flex items-center">
              <Calendar className="mr-2 h-4 w-4" />
              {project.period}
            </div>
            <span className="px-3 py-1 rounded-full bg-muted text-sm">{project.type}</span>
          </div>
          {project.disclaimer && (
            <p className="text-sm text-muted-foreground italic">{project.disclaimer}</p>
          )}
        </div>

        <div className="prose prose-slate dark:prose-invert max-w-none mb-8">
          <p className="text-lg text-muted-foreground leading-relaxed">{project.description}</p>
        </div>

        {/* Impact Callouts */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {project.impactCallouts.map((impact) => (
            <Card key={impact} className="border-l-4 border-l-primary">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">{impact}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Problem */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Problem</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
          </CardContent>
        </Card>

        {/* Approach */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Approach</CardTitle>
          </CardHeader>
          <CardContent>
            {Array.isArray(project.approach) ? (
              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                {project.approach.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground leading-relaxed">{project.approach}</p>
            )}
          </CardContent>
        </Card>

        {/* Technologies */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Tech Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-md bg-muted text-sm text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skills Demonstrated */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Skills Demonstrated</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid md:grid-cols-2 gap-2 text-muted-foreground">
              {project.skillsDemonstrated.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="text-primary">•</span>
                  {skill}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Results */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Results & Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 list-disc list-inside text-muted-foreground">
              {project.results.map((result, index) => (
                <li key={index}>{result}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Learnings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>What I Learned</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 list-disc list-inside text-muted-foreground">
              {project.learnings.map((learning, index) => (
                <li key={index}>{learning}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Screenshots Placeholder */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Artifacts</CardTitle>
            <CardDescription>Diagrams and implementation artifacts (placeholders)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {project.artifacts.map((artifact) => (
                <div key={artifact.src} className="space-y-2">
                  <div className="relative aspect-video rounded-lg overflow-hidden border border-border bg-muted">
                    <Image src={artifact.src} alt={artifact.caption} fill sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                  <p className="text-xs text-muted-foreground">{artifact.caption}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground italic">
              Note: Actual screenshots are available upon request or in internal documentation
            </p>
          </CardContent>
        </Card>

        {/* Related Skills */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Related Skills</CardTitle>
            <CardDescription>Jump to skills section on the home page</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {project.relatedSkills.map((skill) => (
                <Link
                  key={skill}
                  href={`/#skills`}
                  className="px-3 py-1.5 rounded-md bg-muted text-sm text-muted-foreground hover:text-foreground"
                >
                  {skill}
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Previous / Next */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-between">
          {previous ? (
            <Link href={`/projects/${previous.id}`} className="w-full sm:w-auto">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {previous.title}
              </Button>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link href={`/projects/${next.id}`} className="w-full sm:w-auto">
              <Button variant="outline" className="w-full">
                {next.title}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
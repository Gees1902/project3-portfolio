import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { getPublishedProjects } from '@/lib/cms'

export async function Projects() {
  const projects = await getPublishedProjects()

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 md:py-32">
        <SectionHeading id="projects-heading" eyebrow="Featured Projects" title="Selected work." />
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const { summary, image, imageAlt, tags, repoUrl, demoUrl } = project.data
            return (
              <li key={project.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-champagne/50">
                  {image && (
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
                      <Image
                        src={image}
                        alt={imageAlt ?? ''}
                        fill
                        sizes="(min-width: 768px) 560px, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                    <h3 className="font-serif text-2xl tracking-tight text-balance">{project.data.title}</h3>
                    <p className="leading-relaxed text-muted-foreground text-pretty">{summary}</p>
                    {tags && tags.length > 0 && (
                      <ul aria-label="Technologies" className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-champagne/30 px-3 py-1 text-xs text-champagne"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                    {(repoUrl || demoUrl) && (
                      <div className="mt-auto flex gap-5 pt-2 text-sm">
                        {repoUrl && <ProjectLink href={repoUrl} label="Code" title={project.data.title} />}
                        {demoUrl && <ProjectLink href={demoUrl} label="Live demo" title={project.data.title} />}
                      </div>
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function ProjectLink({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-sm text-champagne underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {label}
      <span className="sr-only">{` for ${title} (opens in a new tab)`}</span>
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  )
}

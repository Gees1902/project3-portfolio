import { SectionHeading } from '@/components/section-heading'
import { skills } from '@/lib/site'

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-border bg-card/40"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 md:py-32">
        <SectionHeading id="skills-heading" eyebrow="Skills" title="Tools I build with." />
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="group flex flex-col gap-1 bg-background p-6 transition-colors hover:bg-card md:p-8"
            >
              <span className="font-serif text-xl tracking-tight transition-colors group-hover:text-champagne md:text-2xl">
                {skill.name}
              </span>
              <span className="text-sm text-muted-foreground">{skill.group}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

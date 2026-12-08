import { ArrowUpRight, CodeXml, Mail, UserRound } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site'

const channels = [
  { label: 'LinkedIn', icon: UserRound, href: site.contact.linkedin, external: true },
  { label: 'GitHub', icon: CodeXml, href: site.contact.github, external: true },
  {
    label: 'Email',
    icon: Mail,
    href: site.contact.email ? `mailto:${site.contact.email}` : '',
    external: false,
  },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.5fr] md:py-32">
        <div className="flex flex-col gap-6">
          <SectionHeading id="contact-heading" eyebrow="Contact" title="Let&apos;s connect." />
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Open to conversations about cloud engineering, cloud security, and AI.
          </p>
        </div>
        <ul className="flex flex-col divide-y divide-border border-y border-border">
          {channels.map(({ label, icon: Icon, href, external }) => {
            const content = (
              <>
                <span className="flex items-center gap-4">
                  <Icon className="size-5 text-champagne" aria-hidden="true" />
                  <span className="font-serif text-2xl tracking-tight">{label}</span>
                </span>
                {href ? (
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne"
                    aria-hidden="true"
                  />
                ) : (
                  <span className="text-sm text-muted-foreground">Coming soon</span>
                )}
              </>
            )
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 py-6 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {content}
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-4 py-6 opacity-80">{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

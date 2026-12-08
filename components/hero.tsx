import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { LinkButton } from '@/components/link-button'
import { site } from '@/lib/site'

const reveal = 'animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-16 md:grid-cols-[1.4fr_1fr] md:pb-32 md:pt-28"
    >
      <div className="flex flex-col gap-8">
        <p className={`${reveal} text-sm font-medium uppercase tracking-[0.2em] text-champagne`}>
          {site.name}
        </p>
        <h1
          id="hero-heading"
          className={`${reveal} delay-100 font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl`}
        >
          Building <em className="text-champagne">secure</em> cloud solutions.
        </h1>
        <ul
          aria-label="Focus areas"
          className={`${reveal} delay-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-muted-foreground sm:text-lg`}
        >
          {site.focusAreas.map((area, i) => (
            <li key={area} className="flex items-center gap-4">
              {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-champagne/70" />}
              {area}
            </li>
          ))}
        </ul>
        <div className={`${reveal} delay-300 flex flex-wrap gap-3`}>
          <LinkButton href="#projects">
            View Projects
            <ArrowDown className="size-4" aria-hidden="true" />
          </LinkButton>
          <LinkButton href="#contact" variant="outline">
            Connect
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </LinkButton>
        </div>
      </div>

      <div className={`${reveal} delay-300 mx-auto w-full max-w-xs md:max-w-sm`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-champagne/40 bg-card p-2">
          <div className="relative flex size-full items-center justify-center overflow-hidden rounded-[1.6rem] border border-border bg-background">
            {site.photo ? (
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 768px) 384px, 320px"
                className="object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="font-serif text-7xl text-champagne/90" aria-hidden="true">
                  {site.initials}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Profile photo placeholder
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

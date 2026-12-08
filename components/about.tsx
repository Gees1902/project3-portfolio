import { SectionHeading } from '@/components/section-heading'

const focus = [
  {
    title: 'AWS',
    body: 'Designing and deploying workloads on AWS with attention to networking, identity, and resilience.',
  },
  {
    title: 'Security automation',
    body: 'Turning security checks and responses into repeatable, automated workflows.',
  },
  {
    title: 'Infrastructure as code',
    body: 'Defining environments with Terraform, CloudFormation, and AWS CDK so they are reviewable and reproducible.',
  },
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.5fr] md:py-32">
        <SectionHeading id="about-heading" eyebrow="About" title="Enterprise experience, hands-on cloud work." />
        <div className="flex flex-col gap-10">
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            I bring a background in enterprise technology to cloud engineering, pairing an
            understanding of how large organizations operate with hands-on projects across AWS,
            security automation, and infrastructure as code.
          </p>
          <div>
  <h3 className="text-xl font-semibold text-foreground">
    Certifications
  </h3>
  <ul className="mt-4 space-y-3 border-t border-champagne/40 pt-4 text-muted-foreground">
    <li>CompTIA Security+</li>
    <li>ISC2 Certified in Cybersecurity (CC)</li>
    <li>AWS Certified Cloud Practitioner</li>
  </ul>
</div>
          <dl className="grid gap-8 sm:grid-cols-3">
            {focus.map((item) => (
              <div key={item.title} className="flex flex-col gap-2 border-t border-champagne/40 pt-4">
                <dt className="font-medium text-foreground">{item.title}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

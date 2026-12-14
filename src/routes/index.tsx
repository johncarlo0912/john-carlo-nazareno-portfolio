import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Database,
  Mail,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "John Carlo Nazareno — IT Professional & FileMaker Developer" },
      {
        name: "description",
        content:
          "Portfolio of John Carlo Nazareno: IT support, systems administration, and business application development with Claris FileMaker Pro.",
      },
      { property: "og:title", content: "John Carlo Nazareno — IT Professional & FileMaker Developer" },
      {
        property: "og:description",
        content:
          "IT support, systems administration, and business application development with Claris FileMaker Pro.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const projects = [
  {
    number: "01",
    title: "IT Asset Management System",
    category: "Internal tools",
    description:
      "A VB.NET desktop application with MS SQL Server that centralized hardware and software tracking, reduced manual entry errors, and made asset accountability easier across departments.",
    tools: ["VB.NET", "MS SQL Server"],
  },
  {
    number: "02",
    title: "Vehicle Request & Deployment",
    category: "Operations",
    description:
      "A FileMaker module for handling vehicle requests, deployment scheduling, and trip monitoring in one connected workflow.",
    tools: ["Claris FileMaker Pro", "Workflow automation"],
  },
  {
    number: "03",
    title: "Production Monitoring Module",
    category: "Manufacturing",
    description:
      "A production-tracking module that gave management a clearer, real-time view of day-to-day operations.",
    tools: ["Claris FileMaker Pro", "Real-time tracking"],
  },
  {
    number: "04",
    title: "Job Vacancy Module",
    category: "Recruitment",
    description:
      "An enhancement to the recruitment system, improving job-posting management and applicant tracking.",
    tools: ["Claris FileMaker Pro", "Applicant tracking"],
  },
];

const experience = [
  {
    period: "Dec 2025 — Apr 2026",
    role: "Junior Programmer",
    company: "Citihomes Builder and Development Inc.",
    summary:
      "Built an IT asset management application while supporting, maintaining, and improving the software used across departments.",
    highlights: [
      "Developed a VB.NET and MS SQL Server desktop application for hardware and software tracking.",
      "Provided day-to-day application support, tested and maintained code, and guided users through upgrades and training.",
    ],
  },
  {
    period: "Oct 2022 — Dec 2025",
    role: "Software Developer",
    company: "Fabtech International Corporation",
    summary:
      "Developed FileMaker Pro modules that automated work across departments, alongside hands-on support for business-critical systems.",
    highlights: [
      "Delivered vehicle deployment, production monitoring, and recruitment module enhancements.",
      "Collaborated on development, testing, and deployment; created user manuals and onboarding documentation.",
      "Supported computers, printers, biometrics, CCTV, mobile devices, and projectors across the Fabtech Group.",
    ],
  },
  {
    period: "Dec 2024 — Feb 2025",
    role: "Freelance FileMaker Pro Developer",
    company: "In-Depth Hosting",
    summary:
      "Worked directly with the business owner to improve FileMaker workflows and database performance.",
    highlights: [
      "Analyzed workflows and developed FileMaker Pro enhancements for operational efficiency.",
      "Optimized database structures and relationships for stronger data integrity and consistency.",
    ],
  },
  {
    period: "May 2021 — Sep 2022",
    role: "Junior Programmer",
    company: "Orion Cepheid, Inc. (Datablitz)",
    summary:
      "Supported e-commerce operations across Shopify, Shopee, and Lazada, with a focus on reliable storefront and order workflows.",
    highlights: [
      "Managed product listings, pricing, inventory, order processing, and customer communications through Mailchimp.",
      "Maintained Shopify navigation, collections, categories, SEO, and third-party integrations.",
    ],
  },
  {
    period: "Jul 2019 — May 2021",
    role: "IT Staff",
    company: "Ataw Marketing",
    summary:
      "Provided frontline company-wide support and administered the ERP, POS, devices, and network equipment.",
    highlights: [
      "Installed and maintained computers, printers, peripherals, and network equipment; deployed POS terminals.",
      "Managed ERP accounts and issues, wrote user manuals, and trained staff on ERP and POS systems.",
      "Built a Django company website prototype presented to top management.",
    ],
  },
];

const skillGroups = [
  {
    icon: Wrench,
    title: "IT support & systems",
    description:
      "Practical, people-first support that keeps everyday work moving.",
    skills: [
      "Hardware & software troubleshooting",
      "Network setup & basic administration",
      "POS & ERP administration",
      "System deployment & installation",
      "Desktop & end-user support",
      "Technical documentation & training",
    ],
  },
  {
    icon: Code2,
    title: "Applications & development",
    description:
      "Business-focused development, maintenance, and platform management.",
    skills: [
      "Claris FileMaker Pro",
      "Database design & management",
      "MS SQL & phpMyAdmin",
      "VB.NET",
      "HTML, CSS, PHP & Django",
      "Shopify, Shopee & Lazada",
    ],
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="shrink-0 text-sm font-semibold tracking-tight text-foreground sm:text-base"
          >
            John Carlo Nazareno<span className="text-primary">.</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            <a className="nav-link" href="#work">Selected work</a>
            <a className="nav-link" href="#experience">Experience</a>
            <a className="nav-link" href="#expertise">Expertise</a>
            <a className="nav-link" href="#about">About</a>
          </nav>
          <a
            href="mailto:jcnazareno18@gmail.com"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Let’s talk <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden">
          <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-36">
            <div className="relative z-10">
              <p className="eyebrow mb-7">
                <span className="size-2 rounded-full bg-technical" />
                IT professional · Claris FileMaker Pro specialist
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                I build business systems that make work <span className="font-editorial font-normal italic text-primary">simpler.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
                From hands-on IT support to business application development, I help teams solve practical problems with dependable technology.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                >
                  Explore selected work <ArrowDownRight aria-hidden="true" className="size-4" />
                </a>
                <a
                  href="#experience"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-5 py-3 text-sm font-medium text-foreground transition hover:border-primary/40"
                >
                  View experience <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><MapPin aria-hidden="true" className="size-4 text-primary" /> Tondo, Manila, Philippines</span>
                <span className="inline-flex items-center gap-2"><Briefcase aria-hidden="true" className="size-4 text-primary" /> 6+ years across IT & development</span>
              </div>
            </div>

            <aside className="hero-panel relative mx-auto w-full max-w-[440px] overflow-hidden rounded-[2rem] border border-border/80 bg-card p-7 shadow-xl shadow-primary/5 sm:p-9" aria-label="Professional profile highlights">
              <div className="panel-glow absolute -right-20 -top-20 size-64 rounded-full" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center justify-between border-b border-border pb-6">
                  <span className="eyebrow">A practical technologist</span>
                  <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-primary">Manila, PH</span>
                </div>
                <div className="py-8">
                  <p className="text-sm text-muted-foreground">Focus</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight">People, processes & systems</p>
                  <p className="mt-3 max-w-sm leading-7 text-muted-foreground">Connecting technical support with the thoughtful development of tools teams rely on.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-secondary p-4">
                    <p className="text-3xl font-semibold tracking-tight text-primary">6<span className="text-xl">+</span></p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">Years in IT & technology</p>
                  </div>
                  <div className="rounded-2xl bg-secondary p-4">
                    <p className="text-3xl font-semibold tracking-tight text-primary">3<span className="text-xl">+</span></p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">Years specializing in FileMaker Pro</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-border px-4 py-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-tint text-primary"><Database aria-hidden="true" className="size-5" /></span>
                  <div>
                    <p className="text-sm font-medium">Claris Certified Specialist</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">FileMaker Pro · App Developer</p>
                  </div>
                  <Check aria-hidden="true" className="ml-auto size-4 shrink-0 text-primary" />
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 border-y border-border bg-card/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="section-heading mb-11">
              <div>
                <p className="eyebrow mb-4">01 / Selected work</p>
                <h2 className="section-title">Useful tools. <span className="font-editorial font-normal italic text-primary">Real work.</span></h2>
              </div>
              <p className="max-w-md leading-7 text-muted-foreground">A selection of business applications and modules built to make day-to-day operations clearer and easier to manage.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <article key={project.number} className="project-card group rounded-3xl border border-border bg-background p-6 sm:p-8">
                  <div className="mb-12 flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-primary"><Code2 aria-hidden="true" className="size-5" /></span>
                    <span className="text-xs font-medium tracking-[0.16em] text-muted-foreground">{project.number} / 04</span>
                  </div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{project.category}</p>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
                  <p className="mt-3 min-h-[5.5rem] max-w-lg leading-7 text-muted-foreground">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tools.map((tool) => <span key={tool} className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">{tool}</span>)}
                  </div>
                  <div className="project-rule mt-7 h-px w-full" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="section-heading mb-14">
              <div>
                <p className="eyebrow mb-4">02 / Experience</p>
                <h2 className="section-title">A career built <span className="font-editorial font-normal italic text-primary">hands-on.</span></h2>
              </div>
              <p className="max-w-md leading-7 text-muted-foreground">More than six years moving between technical support, systems administration, e-commerce operations, and application development.</p>
            </div>
            <div className="space-y-0">
              {experience.map((job, index) => (
                <article key={`${job.company}-${job.period}`} className="experience-row grid gap-4 border-t border-border py-8 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-10 sm:py-10">
                  <div className="flex items-start gap-3 sm:block">
                    <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary sm:mb-4"><span className="text-xs font-semibold">0{index + 1}</span></span>
                    <p className="pt-2 text-sm text-muted-foreground sm:pt-0">{job.period}</p>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
                      <p className="text-sm font-medium text-primary">{job.company}</p>
                    </div>
                    <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{job.summary}</p>
                    <ul className="mt-4 grid gap-2.5">
                      {job.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-technical" />{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="expertise" className="scroll-mt-24 border-y border-border bg-card/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mb-11">
              <p className="eyebrow mb-4">03 / Expertise</p>
              <h2 className="section-title">A wide view of <span className="font-editorial font-normal italic text-primary">technology.</span></h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <article key={group.title} className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-tint text-primary"><Icon aria-hidden="true" className="size-5" /></span>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight">{group.title}</h3>
                    <p className="mt-2 max-w-md leading-7 text-muted-foreground">{group.description}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {group.skills.map((skill) => <li key={skill} className="flex items-start gap-2.5 text-sm leading-6"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />{skill}</li>)}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-4">04 / Background</p>
              <h2 className="section-title">Built on a <span className="font-editorial font-normal italic text-primary">solid foundation.</span></h2>
              <p className="mt-5 max-w-lg leading-7 text-muted-foreground">I’m an IT professional from Tondo, Manila, with experience spanning end-user support, systems administration, and business application development. I enjoy making technology practical, clear, and easier for people to use.</p>
              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-primary"><Database aria-hidden="true" className="size-5" /></span>
                <div>
                  <p className="font-medium">Claris FileMaker Pro Specialist</p>
                  <p className="text-sm text-muted-foreground">Certified App Developer</p>
                </div>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <article className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-primary"><Briefcase aria-hidden="true" className="size-5" /></div>
                <p className="eyebrow mt-7">Education</p>
                <h3 className="mt-3 text-lg font-semibold leading-7">Bachelor of Science in Information Technology</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Universidad de Manila <span className="mx-1.5 text-border">/</span> 2019</p>
              </article>
              <article className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-primary"><Database aria-hidden="true" className="size-5" /></div>
                <p className="eyebrow mt-7">Certifications</p>
                <ul className="mt-3 space-y-4">
                  <li><p className="text-sm font-semibold leading-6">App Developer for Claris FileMaker Pro Specialist</p><p className="text-xs text-muted-foreground">Claris · Dec 2023</p></li>
                  <li><p className="text-sm font-semibold leading-6">App Developer for Claris FileMaker Pro Associate</p><p className="text-xs text-muted-foreground">Claris · Dec 2023</p></li>
                  <li><p className="text-sm font-semibold leading-6">MTA: Security Fundamentals</p><p className="text-xs text-muted-foreground">Microsoft · 2018</p></li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 px-5 pb-10 sm:px-8 sm:pb-12">
          <div className="contact-panel relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
            <div className="contact-decoration absolute -right-16 -top-24 size-72 rounded-full border border-primary-foreground/10" aria-hidden="true" />
            <div className="contact-decoration absolute -right-2 -top-10 size-44 rounded-full border border-primary-foreground/10" aria-hidden="true" />
            <div className="relative grid items-end gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">Let’s connect</p>
                <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">Good work starts with a good conversation.</h2>
                <p className="mt-4 max-w-xl leading-7 text-primary-foreground/75">For professional inquiries, collaborations, or a conversation about systems and support, get in touch.</p>
              </div>
              <a href="mailto:jcnazareno18@gmail.com" className="inline-flex w-fit items-center gap-3 rounded-full bg-background px-5 py-3.5 text-sm font-semibold text-primary transition hover:bg-background/90">
                <Mail aria-hidden="true" className="size-4" /> Email John Carlo <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>John Carlo Nazareno <span className="mx-1 text-border">/</span> IT Professional & Application Developer</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="footer-link" href="mailto:jcnazareno18@gmail.com"><Mail aria-hidden="true" className="size-4" /> jcnazareno18@gmail.com</a>
          <a className="footer-link" href="tel:09524705078"><Phone aria-hidden="true" className="size-4" /> 09524705078</a>
        </div>
      </footer>
    </div>
  );
}

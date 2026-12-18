import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Database,
  Download,
  Link2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "John Carlo Nazareno — IT Professional & Claris FileMaker Developer" },
      {
        name: "description",
        content:
          "IT professional with 6+ years across technical support, systems administration, e-commerce operations, and business application development, including 3 years and 2 months focused on Claris FileMaker Pro.",
      },
      { property: "og:title", content: "John Carlo Nazareno — IT Professional & Claris FileMaker Developer" },
      {
        property: "og:description",
        content:
          "IT support and business application development, grounded in hands-on operations and Claris FileMaker Pro experience.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://resume-to-remarkable-portfolio-44.lovable.app/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://resume-to-remarkable-portfolio-44.lovable.app/" }],
  }),
  component: Index,
});

const resumeUrl = "/downloads/john-carlo-nazareno-resume.pdf";

const projects = [
  {
    number: "01",
    title: "IT Asset Management System",
    category: "Internal tools · Citihomes",
    description:
      "Built a VB.NET desktop application with Microsoft SQL Server to centralize hardware and software tracking and improve asset accountability across departments.",
    overview:
      "A desktop application for recording and tracking company hardware and software assets.",
    objective: "Centralize asset tracking and make accountability across departments easier to manage.",
    problem: "Manual data entry made asset records harder to keep consistent and increased entry errors.",
    role: "Junior Programmer; built and maintained application code to meet business requirements.",
    technologies: ["VB.NET", "Microsoft SQL Server"],
    functionality: ["Hardware and software asset tracking", "Centralized asset records"],
    contributions: [
      "Built the desktop asset management application.",
      "Supported, tested, and maintained applications used across departments.",
      "Guided users through upgrades and hands-on training.",
    ],
    confidentiality: true,
  },
  {
    number: "02",
    title: "Vehicle Request & Deployment",
    category: "Operations · Fabtech International",
    description:
      "Developed a FileMaker module for handling vehicle requests, deployment scheduling, and trip monitoring in one workflow.",
    overview:
      "A FileMaker-based module that brings vehicle requests, deployment scheduling, and trip monitoring together.",
    objective: "Support the vehicle request and deployment process in a connected operational workflow.",
    problem: "Teams needed a way to manage vehicle requests, scheduling, and trip monitoring together.",
    role: "Software Developer; contributed to FileMaker module development with the IT team.",
    technologies: ["Claris FileMaker Pro", "FileMaker scripting", "Workflow automation"],
    functionality: ["Vehicle requests", "Deployment scheduling", "Trip monitoring"],
    contributions: [
      "Developed and enhanced the FileMaker module.",
      "Worked with fellow developers on application testing and deployment.",
      "Prepared user documentation and onboarding materials as part of broader team responsibilities.",
    ],
    confidentiality: true,
  },
  {
    number: "03",
    title: "Production Monitoring Module",
    category: "Manufacturing · Fabtech International",
    description:
      "Developed a production-tracking module that gave management a clearer, real-time view of day-to-day production activities.",
    overview:
      "A FileMaker module for monitoring production activities and providing management with real-time visibility.",
    objective: "Make day-to-day production activity easier for management to monitor.",
    problem: "Management needed a clearer, timely view of production activity across operations.",
    role: "Software Developer; developed and enhanced the module with the IT team.",
    technologies: ["Claris FileMaker Pro", "FileMaker scripting"],
    functionality: ["Production activity tracking", "Real-time production monitoring"],
    contributions: [
      "Developed the production monitoring module.",
      "Collaborated with fellow developers on testing and deployment.",
    ],
    confidentiality: true,
  },
  {
    number: "04",
    title: "Job Vacancy Module",
    category: "Recruitment · Fabtech International",
    description:
      "Enhanced the recruitment module by improving job-posting management and applicant tracking.",
    overview:
      "An enhancement to the company's recruitment module, focused on job vacancies and applicants.",
    objective: "Improve recruitment workflows for managing job postings and tracking applicants.",
    problem: "The existing recruitment module needed improvements to job-posting management and applicant tracking.",
    role: "Software Developer; contributed an enhancement to the FileMaker recruitment module.",
    technologies: ["Claris FileMaker Pro", "FileMaker scripting"],
    functionality: ["Job-posting management", "Applicant tracking"],
    contributions: [
      "Enhanced job-posting management and applicant tracking.",
      "Worked with fellow developers through testing and deployment.",
    ],
    confidentiality: true,
  },
];

const experience = [
  {
    period: "Dec 2025 — Apr 2026",
    role: "Junior Programmer",
    company: "Citihomes Builder and Development Inc.",
    responsibilities: [
      "Provided day-to-day application support and troubleshooting for software used across departments.",
      "Wrote, tested, and maintained application code to meet business and operational requirements.",
      "Guided end users through upgrades and hands-on training.",
    ],
    contribution:
      "Built an IT asset management application in VB.NET and Microsoft SQL Server to centralize hardware and software tracking, reduce manual entry errors, and improve asset accountability.",
  },
  {
    period: "Oct 2022 — Dec 2025",
    role: "Software Developer",
    company: "Fabtech International Corporation",
    responsibilities: [
      "Developed and enhanced FileMaker Pro modules to automate business processes across departments.",
      "Provided hardware, software, and business-system support across the Fabtech Group.",
      "Collaborated with developers through application testing and deployment; prepared user manuals and onboarding documentation.",
    ],
    contribution:
      "Contributed to the vehicle request and deployment, production monitoring, and recruitment modules featured above.",
  },
  {
    period: "Dec 2024 — Feb 2025",
    role: "Freelance FileMaker Pro Developer",
    company: "In-Depth Hosting",
    responsibilities: [
      "Worked directly with the business owner to analyze workflows and develop FileMaker Pro enhancements.",
      "Optimized database structures and relationships for data integrity, consistency, and system performance.",
    ],
  },
  {
    period: "May 2021 — Sep 2022",
    role: "Junior Programmer",
    company: "Orion Cepheid, Inc. (Datablitz)",
    responsibilities: [
      "Supported Shopify storefront operations and managed product listings, pricing, and inventory across Shopify, Shopee, and Lazada.",
      "Processed orders and customer communications using Mailchimp; maintained Shopify navigation, collections, categories, and SEO.",
      "Configured and maintained third-party applications and integrations.",
    ],
  },
  {
    period: "Jul 2019 — May 2021",
    role: "IT Staff",
    company: "Ataw Marketing",
    responsibilities: [
      "Provided frontline remote, chat, and on-site support for hardware, software, and network issues.",
      "Installed and maintained computers, printers, peripherals, and network equipment; administered ERP accounts and issues.",
      "Installed and configured POS terminals, wrote user manuals, and trained staff on ERP and POS systems.",
    ],
    contribution:
      "Built a Django company website prototype that was presented to top management before the team's focus returned to IT support.",
  },
];

const skillGroups = [
  {
    icon: Code2,
    title: "Application development",
    skills: ["Claris FileMaker Pro", "FileMaker scripting", "Database design", "Workflow automation", "VB.NET"],
  },
  {
    icon: Database,
    title: "Database & data management",
    skills: ["Microsoft SQL Server", "Relational database concepts", "Data management", "phpMyAdmin"],
  },
  {
    icon: Wrench,
    title: "IT support & infrastructure",
    skills: [
      "Hardware and software troubleshooting",
      "Windows OS support",
      "Network troubleshooting",
      "PC setup and deployment",
      "POS installation and support",
    ],
  },
  {
    icon: Briefcase,
    title: "E-commerce & web platforms",
    skills: ["Shopify", "Shopee", "Lazada", "Mailchimp", "HTML, CSS, PHP, and Django"],
  },
  {
    icon: Check,
    title: "Other technical skills",
    skills: ["Technical documentation", "User training", "Application testing and maintenance"],
  },
];

function ProjectDetails({ project }: { project: (typeof projects)[number] }) {
  return (
    <details className="project-details mt-6 border-t border-border pt-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-primary">
        <span>View project details</span>
        <Plus aria-hidden="true" className="details-indicator size-4 shrink-0" />
      </summary>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <ProjectFact title="Project overview" items={[project.overview]} />
        <ProjectFact title="Business objective" items={[project.objective]} />
        <ProjectFact title="Problem addressed" items={[project.problem]} />
        <ProjectFact title="My role" items={[project.role]} />
        <ProjectFact title="Key functionalities" items={project.functionality} />
        <ProjectFact title="My contributions" items={project.contributions} />
        <div className="sm:col-span-2">
          <ProjectFact title="Technologies used" items={project.technologies} />
        </div>
      </div>
      {project.confidentiality && (
        <p className="mt-6 rounded-2xl bg-secondary/70 p-4 text-xs leading-6 text-muted-foreground">
          This project was developed for a previous employer. Screenshots, source code, and proprietary implementation details are not publicly disclosed due to confidentiality obligations.
        </p>
      )}
    </details>
  );
}

function ProjectFact({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{title}</h4>
      {items.length === 1 ? (
        <p className="mt-2 text-sm leading-6">{items[0]}</p>
      ) : (
        <ul className="mt-2 grid gap-1.5">
          {items.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-6">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-technical" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Index() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const closeMobileNav = () => setMobileNavOpen(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:gap-6 sm:px-8">
          <a href="#top" className="shrink-0 text-sm font-semibold tracking-tight text-foreground sm:text-base">
            John Carlo Nazareno
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            <a className="nav-link text-sm" href="#work">Projects</a>
            <a className="nav-link text-sm" href="#experience">Experience</a>
            <a className="nav-link text-sm" href="#expertise">Skills</a>
            <a className="nav-link text-sm" href="#about">About</a>
            <a className="nav-link text-sm" href="#credentials">Credentials</a>
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 sm:gap-2 sm:px-4"
            >
              Let’s talk <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <button
              type="button"
              aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileNavOpen((open) => !open)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground lg:hidden"
            >
              {mobileNavOpen ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
            </button>
          </div>
          {mobileNavOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="mobile-nav absolute inset-x-4 top-[calc(100%+0.5rem)] grid gap-1 rounded-2xl border border-border bg-background p-3 lg:hidden"
            >
              {[
                ["Projects", "#work"],
                ["Experience", "#experience"],
                ["Skills", "#expertise"],
                ["About", "#about"],
                ["Credentials", "#credentials"],
                ["Contact", "#contact"],
              ].map(([label, target]) => (
                <a key={target} className="rounded-xl px-3 py-2.5 text-sm text-foreground hover:bg-secondary" href={target} onClick={closeMobileNav}>
                  {label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden">
          <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-32">
            <div className="relative z-10">
              <p className="eyebrow mb-7">
                <span className="size-2 rounded-full bg-technical" />
                IT Professional <span aria-hidden="true">|</span> Claris FileMaker Developer
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                I build business systems that make work <span className="font-editorial font-normal italic text-primary">simpler.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
                I combine hands-on IT support with business application development—helping teams maintain dependable systems and improve practical, day-to-day workflows.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90">
                  View My Projects <ArrowDownRight aria-hidden="true" className="size-4" />
                </a>
                <a href={resumeUrl} download="John-Carlo-Nazareno-Resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-5 py-3 text-sm font-medium text-foreground transition hover:border-primary/40">
                  Download My Resume <Download aria-hidden="true" className="size-4" />
                </a>
                <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-medium text-primary transition hover:bg-secondary">
                  Contact Me <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><MapPin aria-hidden="true" className="size-4 text-primary" /> Tondo, Manila, Philippines</span>
                <span className="inline-flex items-center gap-2"><Briefcase aria-hidden="true" className="size-4 text-primary" /> 6+ years across IT & development</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-foreground"><span className="size-2 rounded-full bg-technical" /> Open to opportunities</span>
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
                  <p className="mt-2 text-2xl font-semibold tracking-tight">Support, processes & applications</p>
                  <p className="mt-3 max-w-sm leading-7 text-muted-foreground">Experience supporting the people and systems behind everyday business operations.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-secondary p-4">
                    <p className="text-3xl font-semibold tracking-tight text-primary">6<span className="text-xl">+</span></p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">Years in IT & technology</p>
                  </div>
                  <div className="rounded-2xl bg-secondary p-4">
                    <p className="text-3xl font-semibold tracking-tight text-primary">3<span className="text-xl">y 2m</span></p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">FileMaker development experience</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-border px-4 py-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-tint text-primary"><Database aria-hidden="true" className="size-5" /></span>
                  <div>
                    <p className="text-sm font-medium">Claris Certified Specialist</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">App Developer · FileMaker Pro</p>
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
                <p className="eyebrow mb-4">01 / Selected projects</p>
                <h2 className="section-title">Useful tools. <span className="font-editorial font-normal italic text-primary">Real work.</span></h2>
              </div>
              <p className="max-w-md leading-7 text-muted-foreground">Text-only overviews of business applications and modules, focused on the work described in my professional experience.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <article key={project.number} className="project-card rounded-3xl border border-border bg-background p-6 sm:p-8">
                  <div className="mb-10 flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-primary"><Code2 aria-hidden="true" className="size-5" /></span>
                    <span className="text-xs font-medium tracking-[0.12em] text-muted-foreground">{project.number} / 04</span>
                  </div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.13em] text-primary">{project.category}</p>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
                  <p className="mt-3 min-h-[5.5rem] max-w-lg leading-7 text-muted-foreground">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tool) => <span key={tool} className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">{tool}</span>)}
                  </div>
                  <div className="project-rule mt-7 h-px w-full" aria-hidden="true" />
                  <ProjectDetails project={project} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="section-heading mb-14">
              <div>
                <p className="eyebrow mb-4">02 / Professional experience</p>
                <h2 className="section-title">A career built <span className="font-editorial font-normal italic text-primary">hands-on.</span></h2>
              </div>
              <p className="max-w-md leading-7 text-muted-foreground">From frontline IT support and e-commerce operations to business application development and FileMaker work.</p>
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
                    <h4 className="eyebrow mt-5">Responsibilities</h4>
                    <ul className="mt-3 grid gap-2.5">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-technical" />{item}</li>
                      ))}
                    </ul>
                    {job.contribution && (
                      <div className="mt-5 rounded-2xl bg-secondary/70 p-4 sm:p-5">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Project contribution</h4>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{job.contribution}</p>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="expertise" className="scroll-mt-24 border-y border-border bg-card/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mb-11">
              <p className="eyebrow mb-4">03 / Technical skills</p>
              <h2 className="section-title">A wide view of <span className="font-editorial font-normal italic text-primary">technology.</span></h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <article key={group.title} className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-tint text-primary"><Icon aria-hidden="true" className="size-5" /></span>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight">{group.title}</h3>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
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
              <p className="eyebrow mb-4">04 / About me</p>
              <h2 className="section-title">Technology grounded in <span className="font-editorial font-normal italic text-primary">real work.</span></h2>
              <p className="mt-5 max-w-lg leading-7 text-muted-foreground">I’m an IT professional from Tondo, Manila, with more than six years of experience across support, systems administration, e-commerce operations, and application development. I have 3 years and 2 months of FileMaker development experience, including work on business modules and workflow improvements.</p>
              <p className="mt-4 max-w-lg leading-7 text-muted-foreground">My career moved from frontline IT support into e-commerce operations and junior programming, then software development focused on FileMaker. Supporting users and business systems throughout that path helps me keep applications practical, maintainable, and grounded in how teams work.</p>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <p className="eyebrow mb-6">Career progression</p>
              <ol className="grid gap-5">
                {[
                  ["01", "IT support", "Ataw Marketing — frontline support, ERP/POS, devices, and networks."],
                  ["02", "E-commerce operations & junior programming", "Orion Cepheid (Datablitz) — storefront, catalog, orders, integrations, and customer communications."],
                  ["03", "Software development", "Fabtech International — FileMaker modules, application support, testing, and documentation."],
                  ["04", "FileMaker development", "Freelance workflow improvements and database optimization for In-Depth Hosting."],
                  ["05", "Application development & support", "Citihomes — VB.NET and SQL Server asset management alongside application support and user training."],
                ].map(([number, title, note]) => (
                  <li key={number} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-brand-tint text-xs font-semibold text-primary">{number}</span>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="additional-projects" className="scroll-mt-24 border-y border-border bg-card/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <div className="section-heading mb-10">
              <div>
                <p className="eyebrow mb-4">05 / Additional projects</p>
                <h2 className="section-title">More work, <span className="font-editorial font-normal italic text-primary">kept in context.</span></h2>
              </div>
              <p className="max-w-md leading-7 text-muted-foreground">A verified project outside the four featured case summaries, included without screenshots or proprietary details.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                <p className="eyebrow">Web prototype · Ataw Marketing</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">Company website prototype</h3>
                <p className="mt-3 leading-7 text-muted-foreground">Built a Django website prototype and presented it to top management before the team’s focus shifted back to IT support.</p>
                <div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">Django</span></div>
              </article>
              <article className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                <p className="eyebrow">Client work · In-Depth Hosting</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">FileMaker workflow improvements</h3>
                <p className="mt-3 leading-7 text-muted-foreground">Analyzed workflows with the business owner, developed FileMaker Pro enhancements, and optimized database structures and relationships for data integrity and consistency.</p>
                <div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">Claris FileMaker Pro</span><span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">Database design</span></div>
              </article>
            </div>
            <p className="mt-6 text-sm leading-6 text-muted-foreground">No additional Citihomes or Fabtech modules are listed here unless their names and contributions can be verified; HR/RJV automation is not included because it is not documented in the supplied resume.</p>
          </div>
        </section>

        <section id="credentials" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mb-11">
              <p className="eyebrow mb-4">06 / Education & certifications</p>
              <h2 className="section-title">Learning and <span className="font-editorial font-normal italic text-primary">credentials.</span></h2>
            </div>
            <div className="grid gap-5 md:grid-cols-[0.85fr_1.15fr]">
              <article className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-primary"><Briefcase aria-hidden="true" className="size-5" /></div>
                <p className="eyebrow mt-7">Education</p>
                <h3 className="mt-3 text-lg font-semibold leading-7">Bachelor of Science in Information Technology</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Universidad de Manila <span className="mx-1.5 text-border">/</span> 2019</p>
              </article>
              <article className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-primary"><Database aria-hidden="true" className="size-5" /></div>
                <p className="eyebrow mt-7">Certifications</p>
                <ul className="mt-4 grid gap-5 sm:grid-cols-2">
                  <li className="sm:col-span-2"><p className="text-sm font-semibold leading-6">App Developer for Claris FileMaker Pro Specialist</p><p className="text-xs text-muted-foreground">Claris Certified Specialist · Claris · Issued Dec 2023</p></li>
                  <li><p className="text-sm font-semibold leading-6">App Developer for Claris FileMaker Pro Associate</p><p className="text-xs text-muted-foreground">Claris · Issued Dec 2023</p></li>
                  <li><p className="text-sm font-semibold leading-6">MTA: Security Fundamentals</p><p className="text-xs text-muted-foreground">Microsoft · Issued 2018</p></li>
                </ul>
                <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">Additional certifications can be added here when earned.</p>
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
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">Contact me</p>
                <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">Let’s talk about the work you need done.</h2>
                <p className="mt-4 max-w-xl leading-7 text-primary-foreground/75">For potential clients, employers, and collaborators, I welcome a conversation about application development, business systems, and IT support.</p>
                <a href="mailto:jcnazareno18@gmail.com" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary-foreground underline decoration-primary-foreground/40 underline-offset-4 hover:decoration-primary-foreground">
                  <Mail aria-hidden="true" className="size-4" /> jcnazareno18@gmail.com
                </a>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={resumeUrl} download="John-Carlo-Nazareno-Resume.pdf" className="inline-flex w-fit items-center gap-3 rounded-full bg-background px-5 py-3.5 text-sm font-semibold text-primary transition hover:bg-background/90">
                  <Download aria-hidden="true" className="size-4" /> Download resume <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
                <a href="tel:09524705078" className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-foreground/30 px-5 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary-foreground/10">
                  <Phone aria-hidden="true" className="size-4" /> Call 09524705078
                </a>
                <a href="https://www.linkedin.com/in/john-carlo-nazareno-733547159/" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-foreground/30 px-5 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary-foreground/10">
                  <Link2 aria-hidden="true" className="size-4" /> LinkedIn profile <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>© 2026 John Carlo Nazareno <span className="mx-1 text-border">/</span> IT Professional & Application Developer</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a className="footer-link" href="mailto:jcnazareno18@gmail.com"><Mail aria-hidden="true" className="size-4" /> jcnazareno18@gmail.com</a>
          <a className="footer-link" href="tel:09524705078"><Phone aria-hidden="true" className="size-4" /> 09524705078</a>
          <a className="footer-link" href="https://www.linkedin.com/in/john-carlo-nazareno-733547159/" target="_blank" rel="noreferrer"><Link2 aria-hidden="true" className="size-4" /> LinkedIn</a>
          <a className="footer-link" href={resumeUrl} download="John-Carlo-Nazareno-Resume.pdf"><Download aria-hidden="true" className="size-4" /> Resume</a>
        </div>
      </footer>

      <a href="#top" aria-label="Back to top" className="fixed bottom-5 right-5 z-20 flex size-11 items-center justify-center rounded-full border border-border bg-background text-primary shadow-lg transition hover:border-primary/40 hover:bg-secondary sm:bottom-7 sm:right-7">
        <ArrowUp aria-hidden="true" className="size-5" />
      </a>
    </div>
  );
}
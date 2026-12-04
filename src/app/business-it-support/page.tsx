import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Globe,
  Info,
  Laptop,
  Lock,
  Mail,
  Network,
  Phone,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Business IT Support",
  description:
    "Dependable IT support for Kenyan small and medium-sized businesses, schools, and organisations without dedicated ICT personnel. Quotation-based remote and appointment-only on-site support.",
  alternates: {
    canonical: "/business-it-support",
  },
};

const WHATSAPP_BASE = "https://wa.me/254791326693";

function whatsappUrl(message: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

const BUSINESS_WHATSAPP_URL = whatsappUrl(
  "Hello MrFixIt IT Solutions, I would like to enquire about Business IT Support for our organisation."
);

const organisationalChallenges = [
  {
    title: "Recurring workstation and software issues",
    description:
      "Slow computers, operating system errors, and software conflicts that interrupt daily office or classroom work.",
  },
  {
    title: "Unreliable office or lab connectivity",
    description:
      "Existing LAN or Wi-Fi faults, router and switch misconfigurations, and internet connectivity issues that disrupt operations.",
  },
  {
    title: "Security gaps and missing backups",
    description:
      "Malware exposure, unhardened systems, and lack of clear backup and recovery routines for important business or school files. Backup and recovery planning does not guarantee successful data recovery.",
  },
  {
    title: "No dedicated ICT personnel",
    description:
      "Growing teams, offices, and schools that need practical technical assistance without hiring full-time in-house ICT staff.",
  },
];

const supportAreas = [
  {
    title: "Workstation & Computer Lab Support",
    icon: Laptop,
    items: [
      "Computer diagnostics and fault isolation",
      "Operating system and software installation and troubleshooting",
      "Performance optimisation and malware removal assistance",
      "Printer and peripheral configuration",
      "Computer lab software configuration, diagnostics, and routine maintenance only",
    ],
  },
  {
    title: "Network Troubleshooting & Configuration",
    icon: Network,
    items: [
      "LAN and Wi-Fi connectivity troubleshooting",
      "Router and switch configuration",
      "Network fault diagnosis and isolation",
      "Internet connectivity diagnostics and performance assessment",
      "Network security configuration and troubleshooting existing infrastructure",
    ],
  },
  {
    title: "Cybersecurity & Backup Planning",
    icon: ShieldCheck,
    items: [
      "Basic security assessments and website security reviews",
      "Vulnerability assessments with written authorisation and agreed scope",
      "Firewall and endpoint security configuration",
      "System hardening and cybersecurity awareness",
      "Backup and recovery planning",
    ],
  },
  {
    title: "Business & Institutional Websites",
    icon: Globe,
    items: [
      "Company profile and small-business websites",
      "School and institutional websites",
      "Service and product catalogues",
      "Website redesign and ongoing website maintenance",
      "Contact forms and WhatsApp integration for customer websites",
    ],
  },
];

const engagementSteps = [
  {
    step: "01",
    title: "Share your organisation's needs",
    description:
      "Contact us via WhatsApp or email to outline your IT challenges, number of systems, or project goals.",
  },
  {
    step: "02",
    title: "Assessment and scope definition",
    description:
      "We review the requirements and prepare a clear quotation outlining the proposed work and whether support will be remote or on-site.",
  },
  {
    step: "03",
    title: "Authorisation and approval",
    description:
      "Chargeable work begins only after you approve the quotation. Remote access requires explicit permission, and security testing requires written authorisation and an agreed scope.",
  },
  {
    step: "04",
    title: "Agreed delivery",
    description:
      "Support is delivered remotely across Kenya where practical, or through confirmed, appointment-only on-site visits in Kamakis, Ruiru, and nearby areas.",
  },
];

export default function BusinessItSupportPage() {
  return (
    <>
      {/* 1. Hero / Business IT Support Introduction */}
      <section className="border-b border-transparent bg-navy text-white dark:border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan">
              <Building2 size={18} aria-hidden="true" />
              <span>Business &amp; Institutional IT Support</span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Dependable IT support for Kenyan businesses, schools, and growing
              teams
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              MrFixIt IT Solutions helps small and medium-sized businesses,
              schools, educational institutions, and offices without dedicated
              ICT personnel keep their computers, software, security, and
              existing networks working reliably.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={BUSINESS_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white"
              >
                Discuss Your IT Needs
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>

              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Explore All Services
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Common Organisational IT Challenges */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Organisational Challenges
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Practical solutions for everyday workplace IT challenges
            </h2>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              Small offices and schools often deal with technical disruptions
              that slow staff and students down. We focus on clear fault
              diagnosis and practical fixes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {organisationalChallenges.map((challenge) => (
              <article
                key={challenge.title}
                className="rounded-xl border border-border bg-surface-subtle p-6 sm:p-8"
              >
                <h3 className="text-lg font-bold text-heading">
                  {challenge.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">
                  {challenge.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Available Support Services */}
      <section className="border-y border-border bg-surface-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                Available Support
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                Support tailored to SMEs, schools, and offices
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-heading transition-colors hover:text-accent"
            >
              View full service catalogue
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {supportAreas.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.title}
                  className="rounded-xl border border-border bg-surface-primary p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-heading">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-heading">
                      {area.title}
                    </h3>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {area.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-text-primary"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-xl border border-border bg-surface-primary p-6">
            <div className="flex items-start gap-3">
              <Info
                size={20}
                className="mt-0.5 shrink-0 text-heading"
                aria-hidden="true"
              />
              <div className="text-sm leading-6 text-text-secondary">
                <strong className="font-semibold text-heading">
                  Service boundaries:
                </strong>{" "}
                MrFixIt does not physically repair computer hardware or replace
                components; we diagnose faults and advise on repair or
                replacement options. Network support is strictly limited to
                troubleshooting and configuration of existing infrastructure and
                excludes Wi-Fi and internet installation, physical router and
                switch installation, structured cabling installation, new LAN
                infrastructure deployment, and fibre installation or
                termination.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. One-Off vs. Recurring Support */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Engagement Options
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              One-off assistance or possible recurring support
            </h2>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              Engagements are scoped around your organisation&apos;s actual
              requirements and quoted clearly before work begins.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-border bg-surface-subtle p-6 sm:p-8">
              <h3 className="text-xl font-bold text-heading">
                One-off IT support
              </h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                Suitable when your office or school needs help with a specific
                technical fault, software or OS setup, computer lab software
                maintenance, a security review, network troubleshooting, or a
                new website.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-text-primary">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>Scoped and quoted per request</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>No ongoing commitment required</span>
                </li>
              </ul>
            </article>

            <article className="rounded-xl border border-border bg-surface-subtle p-6 sm:p-8">
              <h3 className="text-xl font-bold text-heading">
                Recurring support arrangements
              </h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                Available as a possible arrangement for organisations that want
                periodic routine maintenance, scheduled computer lab software
                checks, or ongoing website maintenance, subject to availability,
                an agreed scope, and an approved quotation.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-text-primary">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Subject to availability, agreed scope, and quotation
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Any agreed support is provided within normal operating
                    hours: Monday–Friday, 7:00 AM–7:00 PM EAT. Availability and
                    response arrangements are agreed separately.
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 5. How Engagements, Quotations & Approvals Work */}
      <section className="border-y border-transparent bg-navy py-16 text-white sm:py-20 dark:border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-cyan">
              Process &amp; Governance
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How business engagements and approvals work
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-200">
              Every engagement follows clear permissions so your organisation
              stays in full control of scope, cost, and system access.
            </p>
          </div>

          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-white/15 bg-white/5 p-6"
              >
                <span className="text-sm font-bold text-cyan">
                  Step {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <FileCheck2
                  size={18}
                  className="shrink-0 text-cyan"
                  aria-hidden="true"
                />
                <span>Quotation approval</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Customers receive a quotation before chargeable work begins and
                must approve the proposed work first.
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <Lock
                  size={18}
                  className="shrink-0 text-cyan"
                  aria-hidden="true"
                />
                <span>Remote access permission</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Any remote support session requires the customer&apos;s explicit
                permission before access takes place.
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <ShieldCheck
                  size={18}
                  className="shrink-0 text-cyan"
                  aria-hidden="true"
                />
                <span>Written security authorisation</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Vulnerability and security testing requires written customer
                authorisation and an agreed scope in advance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Business Enquiry CTA */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-2xl border border-border bg-surface-primary p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                  Business Enquiries
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  Ready to discuss IT support for your organisation?
                </h2>
                <p className="mt-4 text-base leading-7 text-text-secondary">
                  Reach out on WhatsApp or by email to describe your
                  organisation&apos;s IT needs and request a quotation.
                </p>

                <ul className="mt-5 space-y-2 text-sm text-text-secondary">
                  <li>
                    <strong className="font-semibold text-heading">
                      Operating hours:
                    </strong>{" "}
                    Monday – Friday, 7:00 AM – 7:00 PM EAT
                  </li>
                  <li>
                    <strong className="font-semibold text-heading">
                      On-site visits:
                    </strong>{" "}
                    Strictly by confirmed appointment only (Kamakis, Ruiru and
                    nearby areas; remote support across Kenya where practical)
                  </li>
                  <li>
                    <strong className="font-semibold text-heading">
                      Walk-in visits:
                    </strong>{" "}
                    No physical office or walk-in customers
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch">
                <a
                  href={BUSINESS_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-btn-primary-bg px-6 py-3 text-sm font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover-bg hover:text-btn-primary-hover-text"
                >
                  Request a Business Quotation
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-surface-subtle px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-heading hover:bg-surface-muted"
                >
                  View Contact Page
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <div className="flex flex-wrap items-center justify-center gap-5 pt-1 text-sm font-semibold text-accent">
                  <a
                    href="mailto:main.mrfixit@gmail.com"
                    className="inline-flex min-h-10 items-center gap-1.5 transition-colors hover:text-heading"
                  >
                    <Mail size={16} aria-hidden="true" />
                    Email
                  </a>

                  <a
                    href="tel:+254791326693"
                    className="inline-flex min-h-10 items-center gap-1.5 transition-colors hover:text-heading"
                  >
                    <Phone size={16} aria-hidden="true" />
                    +254 791 326 693
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

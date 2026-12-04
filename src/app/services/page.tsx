import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Globe,
  Info,
  Laptop,
  Mail,
  Network,
  Phone,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore MrFixIt IT Solutions services: IT support and computer diagnostics, cybersecurity consulting, website design and development, and network troubleshooting and configuration.",
  alternates: {
    canonical: "/services",
  },
};

const WHATSAPP_BASE = "https://wa.me/254791326693";

function whatsappUrl(message: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

const GENERAL_WHATSAPP_URL = whatsappUrl(
  "Hello MrFixIt IT Solutions, I would like to enquire about your IT services."
);

const serviceDivisions = [
  {
    id: "it-support",
    eyebrow: "Division 01",
    title: "IT Support, Diagnostics & Computer Maintenance",
    summary:
      "Practical troubleshooting, software setup, and ongoing maintenance for individuals, households, businesses, and school computer labs.",
    services: [
      "Computer diagnostics and fault isolation",
      "Operating system installation and configuration",
      "Software installation and troubleshooting",
      "Computer performance optimisation",
      "Malware removal assistance",
      "Backup and recovery assistance",
      "Printer and peripheral configuration",
      "Computer lab software configuration, diagnostics and routine maintenance",
    ],
    boundaryTitle: "Service scope boundary",
    boundaryText:
      "MrFixIt does not physically repair computer hardware or replace components. We diagnose and isolate faults and advise customers on appropriate repair or replacement options.",
    icon: Laptop,
    imageSrc: "/images/service-it-support.webp",
    imageAlt:
      "Kenyan IT support specialist diagnosing a software issue on a laptop in a modern office",
    ctaLabel: "Enquire About IT Support",
    whatsappHref: whatsappUrl(
      "Hello MrFixIt IT Solutions, I need assistance with IT support, diagnostics, or computer maintenance."
    ),
  },
  {
    id: "cybersecurity",
    eyebrow: "Division 02",
    title: "Cybersecurity & Computer Security Consulting",
    summary:
      "Practical security reviews, system hardening, and risk-reduction guidance for everyday users, small businesses, and organisations.",
    services: [
      "Basic security assessments",
      "Website security reviews",
      "Vulnerability assessments with written authorisation and agreed scope",
      "Firewall and endpoint security configuration",
      "System hardening",
      "Backup and recovery planning",
      "Cybersecurity awareness",
    ],
    boundaryTitle: "Authorisation & realistic scope",
    boundaryText:
      "All security and vulnerability testing requires written customer authorisation and an agreed scope. We focus on practical risk reduction without promising guaranteed cybersecurity protection or guaranteed data recovery.",
    icon: ShieldCheck,
    imageSrc: "/images/service-cybersecurity.webp",
    imageAlt:
      "Kenyan cybersecurity consultant reviewing a security assessment and firewall dashboard on a laptop",
    ctaLabel: "Enquire About Cybersecurity",
    whatsappHref: whatsappUrl(
      "Hello MrFixIt IT Solutions, I would like to enquire about cybersecurity and computer security consulting."
    ),
  },
  {
    id: "web-development",
    eyebrow: "Division 03",
    title: "Website Design & Development",
    summary:
      "Clean, responsive, and maintainable websites built to help Kenyan businesses, schools, and organisations present their work clearly online.",
    services: [
      "Small-business websites",
      "Company profile websites",
      "School and institutional websites",
      "Landing pages",
      "Service and product catalogues",
      "Website redesign",
      "Website maintenance",
      "Contact forms and WhatsApp integration for customer websites",
    ],
    boundaryTitle: "Quotation-based delivery",
    boundaryText:
      "Each website project is scoped and quoted based on your requirements and approved before work begins. (Note: MrFixIt's own website uses WhatsApp, email, and telephone links rather than a backend enquiry form.)",
    icon: Globe,
    imageSrc: "/images/service-web-development.webp",
    imageAlt:
      "Kenyan web developer reviewing a responsive small-business website layout on a laptop",
    ctaLabel: "Enquire About Websites",
    whatsappHref: whatsappUrl(
      "Hello MrFixIt IT Solutions, I would like to enquire about website design and development."
    ),
  },
  {
    id: "network-infrastructure",
    eyebrow: "Division 04",
    title: "Network & IT Infrastructure",
    summary:
      "Focused troubleshooting, diagnostics, and configuration for existing home, office, and institutional networks.",
    services: [
      "LAN and Wi-Fi connectivity troubleshooting",
      "Router and switch configuration",
      "Network fault diagnosis and isolation",
      "Internet connectivity diagnostics",
      "Network performance assessment",
      "Network security configuration",
      "Troubleshooting existing network infrastructure",
    ],
    boundaryTitle: "Troubleshooting & configuration only",
    boundaryText:
      "MrFixIt provides network troubleshooting and configuration only. This division excludes Wi-Fi and internet installation, physical router and switch installation, structured cabling installation, new LAN infrastructure deployment, and fibre installation and termination.",
    icon: Network,
    imageSrc: "/images/service-network-troubleshooting.webp",
    imageAlt:
      "Kenyan IT specialist examining network connectivity diagnostics and configuration metrics on a laptop",
    ctaLabel: "Enquire About Network Support",
    whatsappHref: whatsappUrl(
      "Hello MrFixIt IT Solutions, I need assistance with network troubleshooting or configuration."
    ),
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-transparent bg-navy text-white dark:border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-cyan">
              Our Services
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Practical IT services for individuals, businesses, and schools
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              Explore our four approved service divisions. All work is
              quotation-based and begins only after your approval, with remote
              support across Kenya where practical and appointment-only on-site
              visits in Kamakis, Ruiru, and nearby areas.
            </p>
          </div>

          <nav
            aria-label="Service divisions"
            className="mt-8 flex flex-wrap gap-3"
          >
            {serviceDivisions.map((division) => (
              <a
                key={division.id}
                href={`#${division.id}`}
                className="inline-flex min-h-11 items-center rounded-lg border border-white/25 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-cyan hover:bg-white/10 hover:text-cyan"
              >
                {division.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Four Service Divisions */}
      {serviceDivisions.map((division, index) => {
        const Icon = division.icon;
        const isMuted = index % 2 === 1;

        return (
          <section
            key={division.id}
            id={division.id}
            className={
              isMuted
                ? "scroll-mt-24 border-y border-border bg-surface-subtle py-16 sm:py-20"
                : "scroll-mt-24 bg-background py-16 sm:py-20"
            }
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-heading">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold uppercase tracking-wider text-accent">
                      {division.eyebrow}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                    {division.title}
                  </h2>

                  <p className="mt-4 text-base leading-7 text-text-secondary">
                    {division.summary}
                  </p>

                  <div className="mt-6 overflow-hidden rounded-xl border border-border bg-surface-muted">
                    <div className="aspect-video w-full overflow-hidden">
                      <Image
                        src={division.imageSrc}
                        alt={division.imageAlt}
                        width={1200}
                        height={675}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={division.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-btn-primary-bg px-5 py-3 text-sm font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover-bg hover:text-btn-primary-hover-text"
                    >
                      {division.ctaLabel}
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>

                    <a
                      href="mailto:main.mrfixit@gmail.com"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-surface-primary px-5 py-3 text-sm font-semibold text-heading transition-colors hover:border-heading"
                    >
                      <Mail size={16} aria-hidden="true" />
                      Email Enquiry
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div
                    className={
                      isMuted
                        ? "rounded-xl border border-border bg-surface-primary p-6 sm:p-8"
                        : "rounded-xl border border-border bg-surface-subtle p-6 sm:p-8"
                    }
                  >
                    <h3 className="text-base font-bold text-heading">
                      Included services
                    </h3>

                    <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                      {division.services.map((item) => (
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

                    <div className="mt-6 rounded-lg border border-border bg-surface-muted p-4">
                      <div className="flex items-start gap-2.5">
                        <Info
                          size={18}
                          className="mt-0.5 shrink-0 text-heading"
                          aria-hidden="true"
                        />
                        <div className="text-xs leading-6 text-text-secondary sm:text-sm">
                          <strong className="font-semibold text-heading">
                            {division.boundaryTitle}:
                          </strong>{" "}
                          {division.boundaryText}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Business & Institutional Support Callout */}
      <section className="border-y border-transparent bg-navy py-16 text-white sm:py-20 dark:border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan">
                <Building2 size={18} aria-hidden="true" />
                <span>Organisational &amp; School Support</span>
              </div>

              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Need ongoing IT support for a business or school?
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">
                Learn how MrFixIt supports small and medium-sized businesses,
                schools, and organisations without dedicated ICT personnel
                through one-off or recurring arrangements.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/business-it-support"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white"
              >
                View Business IT Support
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* General Enquiry CTA */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-2xl border border-border bg-surface-primary p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                  Request a Quotation
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  Not sure which service fits your situation?
                </h2>
                <p className="mt-4 text-base leading-7 text-text-secondary">
                  Describe your issue or requirement on WhatsApp or by email. We
                  will review your enquiry and share a clear quotation for your
                  approval before any chargeable work begins.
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
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-btn-primary-bg px-6 py-3 text-sm font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover-bg hover:text-btn-primary-hover-text"
                >
                  Enquire on WhatsApp
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <a
                  href="mailto:main.mrfixit@gmail.com"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-surface-subtle px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-heading hover:bg-surface-muted"
                >
                  <Mail size={18} aria-hidden="true" />
                  Email main.mrfixit@gmail.com
                </a>

                <a
                  href="tel:+254791326693"
                  className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-heading"
                >
                  <Phone size={16} aria-hidden="true" />
                  Call +254 791 326 693
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

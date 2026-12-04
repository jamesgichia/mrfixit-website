import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Laptop,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute:
      "MrFixIt IT Solutions | Practical Technology Solutions for Kenyan Businesses",
  },
  description:
    "MrFixIt IT Solutions provides practical technology solutions for Kenyan businesses, individuals, households, and educational institutions: IT support and diagnostics, cybersecurity consulting, website design and development, and network troubleshooting.",
  alternates: {
    canonical: "/",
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
    title: "IT Support, Diagnostics & Computer Maintenance",
    description:
      "Computer diagnostics and fault isolation, OS and software installation, performance optimisation, malware removal assistance, backup and recovery assistance, printer and peripheral configuration, and computer lab software configuration and routine maintenance.",
    boundary:
      "Diagnostics and software support only — no physical hardware repair or component replacement.",
    icon: Laptop,
    whatsappHref: whatsappUrl(
      "Hello MrFixIt IT Solutions, I need assistance with IT support, diagnostics, or computer maintenance."
    ),
  },
  {
    title: "Cybersecurity & Computer Security Consulting",
    description:
      "Basic security assessments, website security reviews, vulnerability assessments with written authorisation and an agreed scope, firewall and endpoint configuration, system hardening, backup planning, and security awareness.",
    boundary:
      "Practical risk reduction and authorised assessments without unrealistic guarantees.",
    icon: ShieldCheck,
    whatsappHref: whatsappUrl(
      "Hello MrFixIt IT Solutions, I would like to enquire about cybersecurity and computer security consulting."
    ),
  },
  {
    title: "Website Design & Development",
    description:
      "Small-business websites, company profiles, school and institutional websites, landing pages, service and product catalogues, website redesigns, ongoing maintenance, and WhatsApp integration.",
    boundary:
      "Clean, mobile-friendly websites built for reliability and clear customer enquiries.",
    icon: Globe,
    whatsappHref: whatsappUrl(
      "Hello MrFixIt IT Solutions, I would like to enquire about website design and development."
    ),
  },
  {
    title: "Network & IT Infrastructure",
    description:
      "LAN and Wi-Fi connectivity troubleshooting, router and switch configuration, network fault diagnosis and isolation, internet diagnostics, performance assessment, and network security configuration.",
    boundary:
      "Troubleshooting and configuration only — excludes Wi-Fi and internet installation, physical router and switch installation, structured cabling installation, new LAN infrastructure deployment, and fibre installation and termination.",
    icon: Network,
    whatsappHref: whatsappUrl(
      "Hello MrFixIt IT Solutions, I need assistance with network troubleshooting or configuration."
    ),
  },
];

const targetGroups = [
  "Individuals and households",
  "Small and medium-sized businesses",
  "Schools and educational institutions",
  "Organisations without dedicated ICT personnel",
];

const whyChooseItems = [
  {
    title: "Practical technology solutions",
    description:
      "Straightforward recommendations focused on resolving real operational issues without unnecessary complexity.",
  },
  {
    title: "Clear fault diagnosis",
    description:
      "Careful isolation of software, configuration, and connectivity problems so you know what is wrong and what options exist.",
  },
  {
    title: "Transparent quotations",
    description:
      "Pricing is quotation-based. Customers receive a clear quotation before chargeable work begins and approve the proposed work.",
  },
  {
    title: "Customer-authorised work",
    description:
      "Chargeable work begins only after quotation approval, and any remote access requires the customer's explicit permission.",
  },
  {
    title: "Remote and scheduled on-site support",
    description:
      "Remote assistance across Kenya where practical, plus scheduled on-site visits in Kamakis, Ruiru, and nearby areas.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Describe the problem",
    description:
      "Reach out via WhatsApp or email and share what you need help with, whether for a home computer, office network, or website.",
  },
  {
    step: "02",
    title: "Receive an assessment and quotation",
    description:
      "We review your enquiry, clarify the scope, and provide a clear quotation and recommended approach.",
  },
  {
    step: "03",
    title: "Approve the proposed work",
    description:
      "You review the quotation and confirm before any chargeable work or scheduled on-site visit proceeds.",
  },
  {
    step: "04",
    title: "Receive the agreed support",
    description:
      "Work is carried out remotely (with your permission) or during a confirmed on-site appointment.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="border-b border-transparent bg-navy text-white dark:border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold tracking-wide text-cyan">
                Practical Technology Solutions for Kenyan Businesses.
              </p>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                Technology should work for you, not against you.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                MrFixIt IT Solutions is an independent Kenyan IT services
                business offering dependable IT support and computer
                diagnostics, cybersecurity consulting, website design and
                development, and network troubleshooting and configuration.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white"
                >
                  Request IT Support
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <Link
                  href="/services"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Explore Our Services
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-xl">
                <div className="aspect-video w-full overflow-hidden bg-navy">
                  <Image
                    src="/images/mrfixit-business-it-support.webp"
                    alt="MrFixIt IT Solutions specialist assisting a Kenyan business professional on a laptop in a modern office"
                    width={1200}
                    height={675}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="border-t border-white/15 p-5 sm:p-6">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-cyan">
                    How We Support You
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <Clock
                        size={17}
                        className="mt-0.5 shrink-0 text-cyan"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          Operating hours:
                        </strong>{" "}
                        Monday – Friday, 7:00 AM – 7:00 PM EAT
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <MapPin
                        size={17}
                        className="mt-0.5 shrink-0 text-cyan"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          Service coverage:
                        </strong>{" "}
                        Scheduled on-site visits in Kamakis, Ruiru and nearby
                        areas; remote support across Kenya where practical.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-cyan"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          Quotation-based:
                        </strong>{" "}
                        Customer approval required before chargeable work
                        begins. No walk-in office.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Business Introduction */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                Who We Serve
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                Independent IT support built around practical results
              </h2>
              <p className="mt-4 text-base leading-7 text-text-secondary">
                MrFixIt IT Solutions works directly with customers to diagnose
                technical issues, improve system reliability, strengthen
                security practices, and build clear online presences. Every
                engagement starts with a straightforward conversation and a
                confirmed quotation.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-border bg-surface-subtle p-6 sm:p-8">
                <h3 className="text-base font-bold text-heading">
                  Trusted support for everyday and organisational needs
                </h3>
                <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {targetGroups.map((group) => (
                    <li
                      key={group}
                      className="flex items-start gap-2.5 text-sm font-medium text-text-primary"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{group}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Service Divisions */}
      <section className="border-y border-border bg-surface-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Our Services
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Four focused IT service divisions
            </h2>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              Explore our core areas of support or send a prefilled WhatsApp
              enquiry directly for the service you need.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {serviceDivisions.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface-primary p-6 sm:p-8"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-heading">
                      <Icon size={22} aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-heading">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-text-secondary">
                      {service.description}
                    </p>

                    <p className="mt-3 text-xs font-medium leading-6 text-text-secondary">
                      {service.boundary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-5">
                    <Link
                      href="/services"
                      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-heading transition-colors hover:text-accent"
                    >
                      Learn more
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>

                    <a
                      href={service.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-heading"
                    >
                      Enquire on WhatsApp
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Choose MrFixIt */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Why Choose MrFixIt
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Clear communication and accountable service
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseItems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-surface-subtle p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-bold text-heading">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Business & Institutional Support */}
      <section className="border-y border-transparent bg-navy py-16 text-white sm:py-20 dark:border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan">
                <Building2 size={18} aria-hidden="true" />
                <span>Business &amp; Institutional Support</span>
              </div>

              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Dependable IT support for SMEs, schools, and growing teams
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">
                Whether your organisation needs occasional troubleshooting or
                recurring IT assistance without hiring full-time ICT staff, we
                provide structured support for small businesses, schools,
                computer labs, and offices.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/business-it-support"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white"
              >
                Explore Business IT Support
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. How It Works */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              How It Works
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              A straightforward process from enquiry to agreed support
            </h2>
          </div>

          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-border bg-surface-subtle p-6"
              >
                <span className="text-sm font-bold text-accent">
                  Step {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-heading">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Final Enquiry CTA */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-2xl border border-border bg-surface-primary p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                  Get in Touch
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  Ready to discuss your IT needs?
                </h2>
                <p className="mt-4 text-base leading-7 text-text-secondary">
                  Send us a message on WhatsApp or by email to request a
                  quotation or schedule an assessment.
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
                  Request a Quotation on WhatsApp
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

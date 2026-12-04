import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe,
  Laptop,
  Lock,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about MrFixIt IT Solutions — an independent Kenyan IT services business providing practical, quotation-based IT support, cybersecurity consulting, website development, and network troubleshooting.",
  alternates: {
    canonical: "/about",
  },
};

const WHATSAPP_BASE = "https://wa.me/254791326693";

function whatsappUrl(message: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

const GENERAL_WHATSAPP_URL = whatsappUrl(
  "Hello MrFixIt IT Solutions, I would like to enquire about your IT services."
);

const customerGroups = [
  "Individuals and households",
  "Small and medium-sized businesses",
  "Schools and educational institutions",
  "Offices and organisations without dedicated ICT personnel",
];

const serviceDivisions = [
  {
    title: "IT Support, Diagnostics & Computer Maintenance",
    description:
      "Computer diagnostics and fault isolation, OS and software installation, performance optimisation, malware removal assistance, backup and recovery assistance, printer and peripheral configuration, and computer lab software configuration, diagnostics and routine maintenance.",
    boundary:
      "Diagnostics and software support only — excludes physical hardware repair and component replacement.",
    icon: Laptop,
  },
  {
    title: "Cybersecurity & Computer Security Consulting",
    description:
      "Basic security assessments, website security reviews, vulnerability assessments with written authorisation and an agreed scope, firewall and endpoint configuration, system hardening, backup planning, and cybersecurity awareness.",
    boundary:
      "Focuses on practical risk reduction without promising guaranteed cybersecurity protection or guaranteed data recovery.",
    icon: ShieldCheck,
  },
  {
    title: "Website Design & Development",
    description:
      "Small-business websites, company profile websites, school and institutional websites, landing pages, service and product catalogues, website redesigns, maintenance, and contact/WhatsApp integration for customer websites.",
    boundary:
      "Built for clarity, mobile responsiveness, and straightforward customer enquiries.",
    icon: Globe,
  },
  {
    title: "Network & IT Infrastructure",
    description:
      "LAN and Wi-Fi connectivity troubleshooting, router and switch configuration, network fault diagnosis and isolation, internet connectivity diagnostics, performance assessment, and network security configuration.",
    boundary:
      "Troubleshooting and configuration of existing infrastructure only — excludes Wi-Fi or internet installation, physical router or switch installation, structured cabling installation, new LAN infrastructure deployment, and fibre installation or termination.",
    icon: Network,
  },
];

const deliveryPrinciples = [
  {
    title: "Remote support across Kenya",
    description:
      "Remote assistance is available throughout Kenya where practical, including for many software, configuration, and diagnostic issues.",
    icon: Globe,
  },
  {
    title: "Appointment-only on-site visits",
    description:
      "On-site support is available in Kamakis, Ruiru, and nearby areas strictly by scheduled, confirmed appointment.",
    icon: MapPin,
  },
  {
    title: "No physical walk-in office",
    description:
      "MrFixIt operates without a physical office or public walk-in address. Walk-in customers are not accepted.",
    icon: Clock,
  },
  {
    title: "Honest diagnostic & advisory work",
    description:
      "We focus on clear fault isolation and practical recommendations, and any recurring support is arranged separately subject to availability, agreed scope, and quotation.",
    icon: CheckCircle2,
  },
];

const customerCommitments = [
  {
    title: "Clear quotations before work begins",
    description:
      "Pricing is quotation-based. Customers receive a clear quotation and approve the proposed work before any chargeable work starts.",
    icon: FileCheck2,
  },
  {
    title: "Explicit permission for remote access",
    description:
      "Remote support sessions never start unannounced—remote access takes place only with the customer's explicit permission.",
    icon: Lock,
  },
  {
    title: "Written authorisation for security testing",
    description:
      "Vulnerability and security assessments are carried out only with written customer authorisation and an agreed scope.",
    icon: ShieldCheck,
  },
  {
    title: "Responsible data handling",
    description:
      "Customer data is handled with permission and care, and backup considerations are discussed before potentially disruptive work.",
    icon: CheckCircle2,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. Company Introduction / Hero */}
      <section className="border-b border-transparent bg-navy text-white dark:border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-cyan">
              About MrFixIt IT Solutions
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Practical Technology Solutions for Kenyan Businesses.
            </h1>
            <p className="mt-4 text-lg font-medium text-cyan">
              Technology should work for you, not against you.
            </p>
            <p className="mt-5 text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              MrFixIt IT Solutions is an independent Kenyan IT services business
              focused on practical, reliable technology support. We help
              individuals, businesses, and institutions resolve technical
              problems clearly and professionally—without unnecessary jargon or
              overcomplicated solutions.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white"
              >
                Explore Our Services
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Contact MrFixIt
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission, Purpose & Who We Serve */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                Mission &amp; Purpose
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                Built around practical, dependable technology support
              </h2>
              <p className="mt-4 text-base leading-7 text-text-secondary">
                Our purpose is to make day-to-day technology easier to manage
                and more dependable. Whether troubleshooting a slow computer,
                reviewing system security, configuring an existing office
                network, or building a clear website, we focus on solutions that
                fit the customer&apos;s real needs.
              </p>
              <p className="mt-4 text-base leading-7 text-text-secondary">
                MrFixIt operates as an independent IT services business with a
                clear focus on customer communication, transparent quotations,
                and accountable delivery.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-border bg-surface-subtle p-6 sm:p-8">
                <h3 className="text-base font-bold text-heading">
                  Customers we serve
                </h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  We work with both individual users and organisations that
                  require occasional or structured IT assistance:
                </p>
                <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {customerGroups.map((group) => (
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

                <div className="mt-6 border-t border-border pt-5">
                  <Link
                    href="/business-it-support"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-heading transition-colors hover:text-accent"
                  >
                    Learn about Business IT Support
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Approved Service Divisions Overview */}
      <section className="border-y border-border bg-surface-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                What We Do
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                Four approved service divisions
              </h2>
              <p className="mt-4 text-base leading-7 text-text-secondary">
                Every service we offer falls within four clearly defined
                divisions, each with transparent scope boundaries.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-heading transition-colors hover:text-accent"
            >
              View full service details
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {serviceDivisions.map((division) => {
              const Icon = division.icon;
              return (
                <article
                  key={division.title}
                  className="rounded-xl border border-border bg-surface-primary p-6 sm:p-8"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-heading">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-heading">
                    {division.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {division.description}
                  </p>
                  <p className="mt-3 text-xs font-medium leading-6 text-text-secondary">
                    {division.boundary}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Approach & Service Delivery Philosophy */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Our Approach
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              How we deliver technology support
            </h2>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              We operate Monday–Friday from 7:00 AM–7:00 PM EAT with a clear,
              structured delivery model designed around clarity and mutual
              respect.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {deliveryPrinciples.map((principle) => {
              const Icon = principle.icon;
              return (
                <article
                  key={principle.title}
                  className="rounded-xl border border-border bg-surface-subtle p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <Icon
                      size={20}
                      className="mt-1 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-heading">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-text-secondary">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Customer Commitment */}
      <section className="border-y border-transparent bg-navy py-16 text-white sm:py-20 dark:border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-cyan">
              Customer Commitment
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Transparency, permission, and care in every engagement
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-200">
              Trust is earned through clear expectations. We communicate
              expectations clearly, keep customers informed, and seek the
              required approvals before proceeding.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {customerCommitments.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-white/15 bg-white/5 p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <Icon
                      size={20}
                      className="mt-1 shrink-0 text-cyan"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-200">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Contact CTA */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-2xl border border-border bg-surface-primary p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                  Get in Touch
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  Have an IT question or need a quotation?
                </h2>
                <p className="mt-4 text-base leading-7 text-text-secondary">
                  Reach out on WhatsApp or by email to discuss your needs. We
                  will review your enquiry and provide a clear quotation before
                  any chargeable work begins.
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

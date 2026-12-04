import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Business IT Support", href: "/business-it-support" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const services = [
  {
    label: "IT Support & Computer Maintenance",
    href: "/services#it-support",
  },
  {
    label: "Cybersecurity Consulting",
    href: "/services#cybersecurity",
  },
  {
    label: "Website Design & Development",
    href: "/services#web-development",
  },
  {
    label: "Network Troubleshooting",
    href: "/services#network-infrastructure",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-transparent bg-navy text-white dark:border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex flex-col leading-tight">
              <span className="text-2xl font-extrabold tracking-tight">
                Mr<span className="text-cyan">Fix</span>It
              </span>
              <span className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.19em] text-slate-300">
                IT Solutions
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-300">
              Practical technology solutions for Kenyan businesses,
              individuals and educational institutions.
            </p>

            <p className="mt-4 text-sm font-medium text-cyan">
              Technology should work for you, not against you.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider">
              Our Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-slate-300 transition-colors hover:text-cyan"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider">
              Contact Us
            </h2>

            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-cyan" />
                <a
                  href="tel:+254791326693"
                  className="text-sm text-slate-300 hover:text-cyan"
                >
                  +254 791 326 693
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1 shrink-0 text-cyan" />
                <a
                  href="mailto:main.mrfixit@gmail.com"
                  className="break-all text-sm text-slate-300 hover:text-cyan"
                >
                  main.mrfixit@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-cyan" />
                <span className="text-sm leading-6 text-slate-300">
                  Kamakis, Ruiru and nearby areas
                  <br />
                  Remote support across Kenya where practical
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-8">
          <div className="flex flex-col gap-5 text-sm text-slate-300 md:flex-row md:items-center md:justify-between">
            <div>
              <p>Monday – Friday | 7:00 AM – 7:00 PM EAT</p>
              <p className="mt-2">
                On-site visits are by appointment only. No walk-in office.
              </p>
            </div>

            <p>
              © {new Date().getFullYear()} MrFixIt IT Solutions. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

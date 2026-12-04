"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import ThemeToggle from "../theme/ThemeToggle";
import MobileNavigation from "./MobileNavigation";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Business IT Support", href: "/business-it-support" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface-primary shadow-sm">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="MrFixIt IT Solutions home"
          className="flex shrink-0 flex-col leading-tight"
        >
          <span className="text-2xl font-extrabold tracking-tight text-heading">
            Mr<span className="text-accent">Fix</span>It
          </span>
          <span className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.19em] text-text-secondary">
            IT Solutions
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-7">
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "whitespace-nowrap text-sm font-semibold text-accent underline decoration-accent decoration-2 underline-offset-8 transition-colors"
                        : "whitespace-nowrap text-sm font-medium text-text-secondary transition-colors hover:text-accent"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          <a
            href="https://wa.me/254791326693?text=Hello%20MrFixIt%20IT%20Solutions.%20I%20would%20like%20to%20make%20an%20enquiry."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-btn-primary-bg px-4 py-2.5 text-sm font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover-bg hover:text-btn-primary-hover-text"
          >
            Get in touch
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <MobileNavigation />
      </div>
    </header>
  );
}

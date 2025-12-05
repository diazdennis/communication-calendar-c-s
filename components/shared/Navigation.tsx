"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import classNames from "classnames";

const links = [
  { href: "/", label: "Home" },
  { href: "/calendar", label: "Calendar" },
  { href: "/communication", label: "Communication" },
];

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <nav className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={classNames(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors md:text-base",
              active
                ? "bg-primary-100 text-primary-700 shadow-sm"
                : "text-slate-700 hover:bg-slate-100"
            )}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur shadow-sm transition">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-card" />
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              CSDP Portal
            </p>
            <p className="text-lg font-semibold text-slate-900">
              Dashboard
            </p>
          </div>
        </div>

        <div className="hidden md:block">
          <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
        </div>

        <button
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity" onClick={() => setOpen(false)} />
          <div className="relative z-10 origin-top-right animate-[fadeIn_150ms_ease,slideIn_180ms_ease] rounded-b-2xl bg-white px-4 pb-4 shadow-card">
            <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}


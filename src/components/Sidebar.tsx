"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { title: "Getting Started", links: [{ name: "Introduction", href: "/docs" }, { name: "Installation", href: "/docs/installation" }, { name: "Quick Start", href: "/docs/quick-start" }] },
  { title: "Configuration", links: [{ name: "Configuration File", href: "/docs/configuration" }, { name: "Checks", href: "/docs/checks" }] },
  { title: "CLI Reference", links: [{ name: "Commands", href: "/docs/commands" }, { name: "Exit Codes", href: "/docs/exit-codes" }] },
];

function NavigationList() {
  const pathname = usePathname();
  return (
    <nav aria-label="Documentation pages">
      {navigation.map((section) => (
        <section key={section.title} className="mb-8">
          <h2 className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[.18em] text-text-muted">{section.title}</h2>
          <ul className="space-y-1">
            {section.links.map((link) => {
              const active = pathname === link.href;
              return <li key={link.href}><Link href={link.href} aria-current={active ? "page" : undefined} className={`block rounded-md border-l-2 px-3 py-2 text-sm transition-colors ${active ? "border-accent bg-accent/10 font-medium text-accent" : "border-transparent text-text-secondary hover:bg-surface-hover hover:text-text-primary"}`}>{link.name}</Link></li>;
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
}

export default function Sidebar() {
  return (
    <>
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-border px-4 py-8 md:block">
        <NavigationList />
      </aside>
      <details className="group border-b border-border bg-surface md:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3 text-sm text-text-secondary [&::-webkit-details-marker]:hidden">
          <span>Documentation menu</span><span aria-hidden="true" className="font-mono text-accent group-open:rotate-45">+</span>
        </summary>
        <div className="max-h-[65vh] overflow-y-auto border-t border-border px-3 py-5"><NavigationList /></div>
      </details>
    </>
  );
}


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    title: "Getting Started",
    links: [
      { name: "Introduction", href: "/docs" },
      { name: "Installation", href: "/docs/installation" },
      { name: "Quick Start", href: "/docs/quick-start" },
    ],
  },
  {
    title: "Configuration",
    links: [
      { name: "Configuration File", href: "/docs/configuration" },
      { name: "Checks", href: "/docs/checks" },
    ],
  },
  {
    title: "CLI Reference",
    links: [
      { name: "Commands", href: "/docs/commands" },
      { name: "Exit Codes", href: "/docs/exit-codes" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:block w-64 shrink-0 border-r border-gray-200">
      <nav className="sticky top-0 h-[calc(100vh-4rem)] overflow-y-auto px-6 py-8">
        {navigation.map((section) => (
          <div key={section.title} className="mb-8">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              {section.title}
            </h3>

            <ul className="space-y-1">
              {section.links.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? "bg-gray-100 font-medium text-black"
                          : "text-gray-600 hover:bg-gray-50 hover:text-black"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

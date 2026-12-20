import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-border bg-background/95 px-4 text-text-secondary backdrop-blur sm:px-6">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between">
        <Link href="/" aria-label="vitals docs" className="flex items-center gap-2 text-xl font-bold tracking-tight text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring">
          <Logo className="text-accent" />
          <span>vitals<span className="ml-2 text-sm font-normal text-accent">docs</span></span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-4 text-sm sm:gap-6">
          <Link href="/docs" className="text-accent">Documentation</Link>
          <a href="https://github.com/Inengs/vitals" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text-primary">GitHub</a>
          <Link href="/docs/installation" className="hidden rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover sm:inline-flex">Get started</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

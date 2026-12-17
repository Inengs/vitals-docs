
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="h-16 border-b border-gray-200 px-6 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold">
        Vitals
      </Link>

      <nav className="flex items-center gap-6 text-sm">
        <Link href="/docs">Documentation</Link>
        <a
          href="https://github.com/Inengs/vitals"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}

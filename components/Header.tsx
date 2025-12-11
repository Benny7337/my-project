import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="max-w-layout mx-auto px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center" aria-hidden />
          <span className="text-xl font-semibold text-text">Namaste AI</span>
        </div>

        <nav aria-label="Primary navigation">
          <ul className="hidden lg:flex items-center gap-8 text-sm">
            <li>
              <Link href="#" className="text-muted hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 rounded px-2 py-1">Home</Link>
            </li>
            <li>
              <Link href="#features" className="text-muted hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 rounded px-2 py-1">Features</Link>
            </li>
            <li>
              <Link href="#contact" className="text-muted hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 rounded px-2 py-1">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

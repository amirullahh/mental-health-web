'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';

const navItems = [
  { name: 'Tentang', href: '/tentang' },
  { name: 'Layanan', href: '/layanan' },
  { name: 'Blog', href: '/blog' },
  { name: 'Kontak', href: '/kontak' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="py-5 px-6 md:px-12 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-primary">
        Mudita
      </Link>

      <nav className="hidden md:flex space-x-8 text-sm font-medium">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`hover:text-primary transition ${
              pathname === item.href ? 'text-primary' : 'text-foreground/80'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="flex items-center space-x-4">
        <ThemeToggle />
        <Link
          href="/layanan"
          className="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-purple-600 transition"
        >
          Mulai Konseling
        </Link>
      </div>
    </header>
  );
}
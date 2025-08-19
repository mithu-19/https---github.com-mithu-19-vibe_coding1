'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: '/browse', label: 'Browse' },
    { href: '/trending', label: 'Recently Trending' },
  ];

  return (
    <header className="w-full max-w-4xl mb-8">
      <nav className="flex justify-center items-center gap-6">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'font-headline text-lg transition-colors hover:text-primary',
              (pathname === item.href || (pathname === '/' && item.href === '/browse'))
                ? 'text-primary font-bold'
                : 'text-muted-foreground'
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

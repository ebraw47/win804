'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import MobileNavigation from './MobileNavigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/download-win804-game', label: 'Download' },
  { href: '/deposit-money-in-win804-game', label: 'Deposit' },
  { href: '/withdraw-money-from-win804-game', label: 'Withdraw' },
  { href: '/win804-game-for-pc', label: 'PC Version' },
  { href: '/about-us', label: 'About Us' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact-us', label: 'Contact Us' },
];

export default function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#FFD54A]/25 bg-[#0B3D24]/95 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center px-4 py-2.5 md:py-3 md:px-8 min-h-[3.5rem] md:min-h-0">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/win804-game-header-logo.webp"
            alt="Win804 Game Logo"
            width={165}
            height={50}
            className="object-contain h-9 w-auto md:h-10 drop-shadow-[0_2px_8px_rgba(255,213,74,0.35)]"
            priority={true}
            fetchPriority="high"
          />
          <span className="sr-only">Win804 Game</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-7">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative font-semibold transition-colors pb-1 group ${
                isActive(href)
                  ? 'text-accent'
                  : 'text-white hover:text-accent'
              }`}
            >
              {label}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-accent rounded-full transition-all duration-300 ${
                  isActive(href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
          <a
            href="https://win804app.cool/?dl=bun09m"
            target="_blank"
            rel="noopener noreferrer"
            className="win804-cta rounded-full px-4 py-2 text-sm font-bold shadow-lg"
          >
            Deposit
          </a>
        </nav>

        {/* Mobile Navigation */}
        <MobileNavigation />
      </div>
    </header>
  );
} 
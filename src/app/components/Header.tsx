'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Car Loan' },
  { href: '/refinance', label: 'Re-Finance' },
  { href: '/smsf', label: 'SMSF' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 md:px-12 py-3">
      <div className="max-w-6xl mx-auto grid grid-cols-[auto_1fr_auto] items-center gap-4">
        {/* Logo */}
        <div className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mnm_logo.png"
            alt="M&M Finance logo"
            className="h-10 md:h-14 w-auto object-contain"
            style={{ mixBlendMode: 'multiply' }}
          />
        </div>

        {/* Tagline — centre */}
        <p className="hidden md:block text-center text-sm font-medium text-[#005f78] tracking-wide italic">
          Your trusted partner for all your loan needs.
        </p>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                pathname === link.href
                  ? 'bg-[#005f78] text-white'
                  : 'text-gray-600 hover:text-[#005f78] hover:bg-[#f0fafb]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Car Loan' },
  { href: '/refinance', label: 'Re-Finance' },
  { href: '/smsf', label: 'SMSF' },
]

export default function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 py-3">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between gap-4">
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

          {/* Tagline */}
          <p className="block text-center text-[10px] sm:text-xs md:text-sm font-medium text-[#005f78] tracking-wide italic flex-1 leading-tight px-2">
            Your trusted partner for all your loan needs.
          </p>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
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

          {/* Hamburger Icon */}
          <button
            className="lg:hidden p-2 text-[#005f78] hover:bg-[#f0fafb] rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>



        {/* Mobile Menu */}
        {isOpen && (
          <nav className="lg:hidden mt-4 pt-4 border-t border-gray-100 flex flex-col gap-2 pb-2">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  pathname === link.href
                    ? 'bg-[#005f78] text-white'
                    : 'text-gray-600 hover:text-[#005f78] hover:bg-[#f0fafb]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter, usePathname } from 'next/navigation'
import { Menu, X, ChevronRight } from 'lucide-react'

export default function Navigation() {
  const [user, setUser] = useState<any>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const router = useRouter()
  const pathname = usePathname()
  const isAdminPage = pathname?.startsWith('/dashboard') || pathname?.startsWith('/admin')

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user || null)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => { setIsOpen(false) }, [pathname])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setIsOpen(false)
    router.push('/')
  }

  const navLinks = [
    { href: '/',          label: 'Home' },
    { href: '/vehicles',  label: 'Stock' },
    { href: '/contact',   label: 'Contact' },
  ]

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href)

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white border-b border-neutral-200 shadow-sm'
          : 'bg-white border-b border-neutral-100'
      }`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <Image
                src="/logo.png"
                alt="KK Motors"
                width={120}
                height={48}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`font-display font-600 text-sm uppercase tracking-widest transition-colors duration-200 ${
                    isActive(href)
                      ? 'text-brand-red'
                      : 'text-neutral-700 hover:text-brand-red'
                  }`}
                >
                  {label}
                </Link>
              ))}
              {user && (
                <Link
                  href="/dashboard"
                  className={`font-display font-600 text-sm uppercase tracking-widest transition-colors duration-200 ${
                    pathname?.startsWith('/dashboard') ? 'text-brand-red' : 'text-neutral-700 hover:text-brand-red'
                  }`}
                >
                  Dashboard
                </Link>
              )}
              {user && isAdminPage && (
                <button
                  onClick={handleSignOut}
                  className="font-display font-600 text-sm uppercase tracking-widest text-neutral-500 hover:text-brand-red transition-colors"
                >
                  Sign Out
                </button>
              )}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:0797050912"
                className="font-display font-700 text-sm text-neutral-700 hover:text-brand-red transition-colors tracking-wide"
              >
                079 705 0912
              </a>
              <Link href="/vehicles" className="btn-primary text-sm py-2.5 px-5">
                View Stock
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(o => !o)}
              className="md:hidden text-neutral-700 hover:text-brand-red transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Mobile header */}
          <div className="flex justify-between items-center px-5 py-4 border-b border-neutral-100">
            <Image
              src="/logo.png"
              alt="KK Motors"
              width={100}
              height={40}
              className="h-8 w-auto object-contain"
            />
            <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-neutral-900 p-1">
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col p-5 gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`py-3 px-3 font-display font-600 uppercase tracking-widest text-sm transition-colors flex items-center justify-between ${
                  isActive(href)
                    ? 'text-brand-red bg-brand-red/5'
                    : 'text-neutral-700 hover:text-brand-red hover:bg-neutral-50'
                }`}
              >
                {label}
                <ChevronRight className="w-4 h-4 opacity-40" />
              </Link>
            ))}
            {user && (
              <Link href="/dashboard" className="py-3 px-3 font-display font-600 uppercase tracking-widest text-sm text-neutral-700 hover:text-brand-red transition-colors flex items-center justify-between">
                Dashboard <ChevronRight className="w-4 h-4 opacity-40" />
              </Link>
            )}
            {user && isAdminPage && (
              <button onClick={handleSignOut} className="py-3 px-3 font-display font-600 uppercase tracking-widest text-sm text-neutral-500 hover:text-brand-red transition-colors text-left mt-2 border-t border-neutral-100 pt-4">
                Sign Out
              </button>
            )}

            <div className="mt-6 pt-4 border-t border-neutral-100 space-y-3">
              <a
                href="tel:0797050912"
                className="flex items-center justify-center gap-2 w-full py-3 border-2 border-neutral-200 font-display font-700 text-sm uppercase tracking-wide text-neutral-700 hover:border-brand-red hover:text-brand-red transition-all"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)' }}
              >
                079 705 0912
              </a>
              <Link href="/vehicles" className="btn-primary w-full justify-center">
                View Stock
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
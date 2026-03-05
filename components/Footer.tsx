import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white text-neutral-900">
      {/* Red top stripe */}
      <div className="h-1 bg-brand-red w-full" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/logo.png"
                alt="KK Motors"
                width={130}
                height={52}
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="text-neutral-500 text-sm leading-relaxed mb-6 max-w-sm font-light">
              We buy and sell vehicles in Witbank. Running, non-running, old or new —
              bring it to us. Cash transactions, fair offers, zero nonsense.
            </p>

            <div className="space-y-3 text-sm text-neutral-500">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-red mt-0.5 flex-shrink-0" />
                <span>Stevebantu Biko No74, Witbank Klepfontein, Witbank</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-red flex-shrink-0" />
                <a href="tel:0797050912" className="hover:text-brand-red transition-colors">079 705 0912</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-red flex-shrink-0" />
                <a href="mailto:info@kk-motors.co.za" className="hover:text-brand-red transition-colors">
                  info@kk-motors.co.za
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-red mt-0.5 flex-shrink-0" />
                <div>
                  <p>Mon – Fri: 8:00 AM – 5:30 PM</p>
                  <p>Sat: 9:00 AM – 3:00 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-700 text-neutral-900 text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-brand-red inline-block" />
              Navigate
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/',           label: 'Home' },
                { href: '/vehicles',   label: 'Browse Stock' },
                { href: '/about',      label: 'About Us' },
                { href: '/contact',    label: 'Contact' },
                { href: '/auth/login', label: 'Staff Login' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-neutral-500 hover:text-brand-red hover:pl-1 transition-all duration-200 font-light flex items-center gap-2"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-brand-red transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* What We Do */}
          <div>
            <h3 className="font-display font-700 text-neutral-900 text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-brand-red inline-block" />
              What We Do
            </h3>
            <ul className="space-y-3 text-sm text-neutral-500 font-light">
              {[
                'Cash Vehicle Sales',
                'We Buy Running Vehicles',
                'We Buy Non-Running Vehicles',
                'Trade-In Assessments',
                'Test Drives Available',
                'Vehicle Sourcing',
              ].map(item => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-brand-red mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-neutral-200 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-400 font-light">
            &copy; {new Date().getFullYear()} KK Motors. All rights reserved. Witbank, Mpumalanga.
          </p>
          <p className="text-xs text-neutral-400 font-light">kk-motors.co.za</p>
        </div>
      </div>
    </footer>
  )
}
import Link from 'next/link'
import { MapPin, ArrowRight, ShieldCheck, Star, Users, Banknote } from 'lucide-react'

export const metadata = {
  title: 'About Us | KK Motors',
  description: 'KK Motors — Witbank vehicle specialists. We buy and sell all vehicles, running or not. Cash deals, honest pricing.',
}

export default function AboutPage() {
  return (
    <div className="pt-16 min-h-screen bg-white">

      {/* Hero */}
      <section className="relative bg-neutral-900 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark opacity-50" />
        <div className="absolute inset-0 bg-red-glow" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
        <div className="relative max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-0.5 bg-brand-red" />
            <span className="section-label">Our Story</span>
          </div>
          <h1 className="font-display font-900 text-6xl md:text-8xl text-white uppercase leading-none mb-6 max-w-3xl">
            Built on<br />
            <span className="text-brand-red">Straight Deals.</span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-xl leading-relaxed font-light">
            KK Motors was built on one principle: fair, honest vehicle transactions.
            Whether you are buying or selling — you deal with people who know vehicles
            and respect your time.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-0.5 bg-brand-red" />
                <span className="section-label">Who We Are</span>
              </div>
              <h2 className="font-display font-900 text-5xl text-neutral-900 uppercase leading-none mb-7">
                Welcome to<br />KK Motors
              </h2>
              <div className="space-y-5 text-neutral-600 leading-relaxed text-sm font-light">
                <p>
                  KK Motors operates out of Witbank and has built a reputation on one
                  thing: honest vehicle transactions. We do not inflate prices, we do not
                  waste your time, and we do not complicate a process that should be simple.
                </p>
                <p>
                  Every vehicle on our floor is hand-picked. We assess mechanical condition,
                  service history and overall value before anything goes up for sale.
                  We only list vehicles we believe offer genuine value.
                </p>
                <p>
                  On the buying side, we make offers on all vehicles — regardless of
                  condition. Running with issues, accident-damaged, or simply sitting unused:
                  if it has wheels, we are interested.
                </p>
                <p>
                  We operate on a cash-only basis. No finance, no complications —
                  just a fair deal and an immediate transaction.
                </p>
              </div>
              <div className="mt-8 border-l-4 border-brand-red pl-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-red mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-display font-700 text-neutral-900 text-sm uppercase tracking-wide mb-0.5">Find Us</p>
                    <p className="text-neutral-500 text-sm">Stevebantu Biko No74, Witbank Klepfontein, Witbank</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats panel */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '100%', label: 'Cash Transactions', sub: 'No finance, ever.' },
                { value: 'All', label: 'Conditions Considered', sub: 'Running or not.' },
                { value: 'Fair', label: 'Offers, Always', sub: 'Market-based pricing.' },
                { value: 'Same Day', label: 'Vehicle Offers', sub: 'No waiting around.' },
              ].map(({ value, label, sub }) => (
                <div key={label} className="border border-neutral-200 p-6 group hover:border-brand-red transition-colors">
                  <div className="font-display font-900 text-4xl text-brand-red leading-none mb-2">{value}</div>
                  <div className="font-display font-700 text-neutral-900 text-sm uppercase tracking-wide mb-1">{label}</div>
                  <div className="text-neutral-400 text-xs font-light">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-0.5 bg-brand-red" />
              <span className="section-label">Non-Negotiable</span>
              <div className="w-10 h-0.5 bg-brand-red" />
            </div>
            <h2 className="font-display font-900 text-5xl md:text-6xl text-neutral-900 uppercase leading-none">
              Three Things We<br />
              Never <span className="text-brand-red">Compromise</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: ShieldCheck,
                number: '01',
                title: 'Inspected Stock',
                body: 'Every vehicle is assessed before listing. We do not sell stock we would not stand behind.',
              },
              {
                Icon: Banknote,
                number: '02',
                title: 'Clear Pricing',
                body: 'The price shown is the price charged. No upselling, no hidden extras, no back-room surprises.',
              },
              {
                Icon: Users,
                number: '03',
                title: 'People First',
                body: 'We take time to understand what you need and match you to the right vehicle at the right price.',
              },
            ].map(({ Icon, number, title, body }) => (
              <div key={number} className="card-hover p-8 group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="flex items-start gap-4 mb-5">
                  <span className="font-display font-900 text-5xl text-neutral-100 leading-none group-hover:text-brand-red/15 transition-colors">{number}</span>
                  <div className="w-10 h-10 bg-brand-red/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icon className="w-5 h-5 text-brand-red" />
                  </div>
                </div>
                <h3 className="font-display font-700 text-lg text-neutral-900 uppercase tracking-wide mb-2">{title}</h3>
                <div className="w-8 h-0.5 bg-brand-red mb-3 group-hover:w-14 transition-all" />
                <p className="text-neutral-500 text-sm leading-relaxed font-light">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark opacity-40" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
        <div className="relative max-w-7xl mx-auto px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-10 h-0.5 bg-brand-red" />
            <span className="section-label">Witbank, Mpumalanga</span>
            <div className="w-10 h-0.5 bg-brand-red" />
          </div>
          <h2 className="font-display font-900 text-5xl md:text-6xl text-white uppercase leading-none mb-4">
            Come In and See Us
          </h2>
          <p className="text-neutral-400 text-lg mb-2 max-w-lg mx-auto font-light">
            Stevebantu Biko No74, Witbank Klepfontein
          </p>
          <p className="text-neutral-500 text-sm mb-10">No appointment necessary during business hours.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/vehicles" className="btn-primary text-base px-8 py-3.5">
              Browse Our Stock
            </Link>
            <Link href="/contact" className="btn-white text-base px-8 py-3.5">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

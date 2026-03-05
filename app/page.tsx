import { supabase } from '@/lib/supabase'
import HeroCarousel from '@/components/HeroCarousel'
import VehicleCard from '@/components/VehicleCard'
import Link from 'next/link'
import { ArrowRight, ShieldCheck, Banknote, Wrench, Phone, TrendingDown, Car } from 'lucide-react'

async function getHeroSlides() {
  const { data, error } = await supabase
    .from('hero_carousel')
    .select('*')
    .eq('active', true)
    .order('order_index', { ascending: true })
  if (error) { console.error(error); return [] }
  return data || []
}

async function getFeaturedVehicles() {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('status', 'available')
    .order('created_at', { ascending: false })
    .limit(6)
  if (error) { console.error(error); return [] }
  return data || []
}

export const revalidate = 60

export default async function HomePage() {
  const [heroSlides, vehicles] = await Promise.all([getHeroSlides(), getFeaturedVehicles()])

  return (
    <div className="pt-16">
      {/* Hero */}
      <HeroCarousel slides={heroSlides} />

      {/* Trust bar */}
      <section className="py-4 bg-brand-red">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-sm text-white">
            {[
              'Cash Sales Only',
              'We Buy Running Vehicles',
              'We Buy Non-Running Vehicles',
              'Fair Prices Guaranteed',
            ].map(item => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1 h-1 bg-white/60 rounded-full" />
                <span className="font-display font-600 uppercase tracking-wide text-xs">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stock Section — shown first */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-0.5 bg-brand-red" />
                <span className="section-label">Available Now</span>
              </div>
              <h2 className="font-display font-900 text-5xl md:text-6xl text-neutral-900 uppercase leading-none">
                Current <span className="text-brand-red">Stock</span>
              </h2>
            </div>
            <Link href="/vehicles" className="btn-outline text-sm flex items-center gap-2">
              All Vehicles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {vehicles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border-2 border-dashed border-neutral-200">
              <Car className="w-10 h-10 text-neutral-300 mx-auto mb-4" />
              <p className="text-neutral-500 mb-4">No vehicles available right now. Check back soon.</p>
              <Link href="/contact" className="btn-outline">Get Notified</Link>
            </div>
          )}
        </div>
      </section>

      {/* We Buy Section */}
      <section className="py-20 bg-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark opacity-50" />
        <div className="absolute inset-0 bg-red-glow" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-0.5 bg-brand-red" />
                <span className="section-label">We Buy Vehicles</span>
              </div>
              <h2 className="font-display font-900 text-5xl md:text-6xl text-white uppercase leading-none mb-6">
                Got a Vehicle<br />
                to <span className="text-brand-red">Sell?</span>
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-8 font-light max-w-lg">
                Selling your vehicle should be simple. KK Motors buys all makes and models —
                regardless of condition. Bring it in, get an offer, leave with cash.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Running Vehicles', desc: 'Any make, any mileage, any year.' },
                  { label: 'Non-Running Vehicles', desc: 'Accident damage, mechanical issues — we buy those too.' },
                  { label: 'All Conditions', desc: 'Perfect or rough, we evaluate everything fairly.' },
                  { label: 'Same-Day Offers', desc: 'No waiting. Visit us and walk away with cash.' },
                ].map(({ label, desc }) => (
                  <div key={label} className="border border-neutral-700 p-4 hover:border-brand-red/50 transition-colors">
                    <div className="w-4 h-0.5 bg-brand-red mb-2" />
                    <p className="font-display font-700 text-white text-sm uppercase tracking-wide mb-1">{label}</p>
                    <p className="text-neutral-500 text-xs font-light leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
                Get an Offer Today
              </Link>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 border border-brand-red/20" style={{
                  transform: 'translate(12px, 12px)'
                }} />
                <div className="border border-neutral-700 p-10 bg-neutral-800/50 relative">
                  <div className="text-center">
                    <div className="font-display font-900 text-8xl text-brand-red leading-none mb-2">100%</div>
                    <div className="font-display font-700 text-white text-xl uppercase tracking-wide mb-4">Cash Transactions</div>
                    <div className="w-16 h-0.5 bg-brand-red mx-auto mb-6" />
                    <p className="text-neutral-400 text-sm font-light leading-relaxed max-w-xs mx-auto">
                      We deal in cash only. No bank delays, no finance complications.
                      What we offer, you receive — immediately.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why KK Motors */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-0.5 bg-brand-red" />
              <span className="section-label">The KK Difference</span>
              <div className="w-10 h-0.5 bg-brand-red" />
            </div>
            <h2 className="font-display font-900 text-5xl md:text-6xl text-neutral-900 uppercase leading-none">
              Why Choose <span className="text-brand-red">KK Motors</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                
                title: 'Every Vehicle Checked',
                body: 'Before a vehicle goes on our floor, it is assessed for condition and value. No surprises after the purchase.',
                num: '01',
              },
              {
               
                title: 'Cash Only, Always',
                body: 'We operate entirely on cash. Simple, transparent and immediate — whether buying or selling.',
                num: '02',
              },
              {
                
                title: 'Honest Pricing',
                body: 'The price on the windscreen is the price. No inflated tags designed to be haggled down.',
                num: '03',
              },
            ].map(({ title, body, num }) => (
              <div key={title} className="card-hover p-8 group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="font-display font-900 text-6xl text-neutral-100 leading-none mb-4 group-hover:text-brand-red/10 transition-colors">
                  {num}
                </div>
                
                <h3 className="font-display font-700 text-lg text-neutral-900 uppercase tracking-wide mb-3">{title}</h3>
                <div className="w-8 h-0.5 bg-brand-red mb-3 group-hover:w-14 transition-all duration-300" />
                <p className="text-neutral-500 text-sm leading-relaxed font-light">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 bg-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark opacity-40" />
        {/* Diagonal accent */}
        <div className="absolute right-0 top-0 bottom-0 w-64 bg-brand-red/10" style={{
          clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)'
        }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-0.5 bg-brand-red" />
                <span className="section-label">Witbank, Mpumalanga</span>
              </div>
              <h2 className="font-display font-900 text-5xl md:text-6xl text-white uppercase leading-none mb-3">
                Come See Us
              </h2>
              <p className="text-neutral-400 text-base font-light mb-2">
                Stevebantu Biko No74, Witbank Klepfontein
              </p>
              <p className="text-neutral-500 text-sm">Mon – Fri 8:00–17:30 &nbsp;|&nbsp; Sat 9:00–15:00</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <Link href="/vehicles" className="btn-primary text-base px-8 py-3.5">
                Browse Stock
              </Link>
              <Link href="/contact" className="btn-white text-base px-8 py-3.5">
                <Phone className="w-4 h-4" /> Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
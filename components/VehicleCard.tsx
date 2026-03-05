import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Gauge, Fuel, Settings, ArrowRight } from 'lucide-react'

interface Vehicle {
  id: string
  make: string
  model: string
  year: number
  price: number
  mileage: number
  transmission: string
  fuel_type: string
  images: string[]
  drivetrain: string
  condition?: string
}

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(price)

  const formatMileage = (mileage: number) =>
    new Intl.NumberFormat('en-ZA').format(mileage) + ' km'

  return (
    <Link href={`/vehicles/${vehicle.id}`} className="group block">
      <div className="card-hover overflow-hidden">
        {/* Image */}
        <div className="relative h-52 overflow-hidden bg-neutral-100">
          {vehicle.images && vehicle.images.length > 0 ? (
            <Image
              src={vehicle.images[0]}
              alt={`${vehicle.make} ${vehicle.model}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-neutral-400 text-sm bg-neutral-100">
              No Image Available
            </div>
          )}

          {/* Red left accent bar */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />

          {/* Price badge */}
          <div className="absolute bottom-3 left-3">
            <span className="bg-brand-red text-white font-display font-800 text-sm px-3 py-1.5 uppercase tracking-wide"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)' }}
            >
              {formatPrice(vehicle.price)}
            </span>
          </div>

          {vehicle.condition && (
            <div className="absolute top-3 right-3">
              <span className="badge-neutral text-xs">{vehicle.condition}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 bg-white">
          <h3 className="font-display font-700 text-xl text-neutral-900 mb-1 group-hover:text-brand-red transition-colors duration-200 uppercase leading-tight">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </h3>

          <div className="w-8 h-0.5 bg-brand-red mb-3 group-hover:w-12 transition-all duration-300" />

          <div className="grid grid-cols-2 gap-2">
            {[
              { Icon: Calendar, label: String(vehicle.year) },
              { Icon: Gauge,    label: formatMileage(vehicle.mileage) },
              { Icon: Settings, label: vehicle.transmission },
              { Icon: Fuel,     label: vehicle.fuel_type },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs text-neutral-500">
                <Icon className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
                <span className="font-medium">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between">
            <span className="text-xs text-neutral-400 font-medium">{vehicle.drivetrain}</span>
            <span className="flex items-center gap-1 text-xs font-display font-700 text-brand-red uppercase tracking-wide group-hover:gap-2 transition-all duration-200">
              View Details <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

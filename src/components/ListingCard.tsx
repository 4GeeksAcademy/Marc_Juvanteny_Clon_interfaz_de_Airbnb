import Link from 'next/link'
import type { Listing } from '@/types'

interface ListingCardProps {
  listing: Listing
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/room/${listing.id}`} className="group block">
      <article>
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={listing.photos[0]}
            alt={listing.title}
            className="h-[200px] w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <button
            type="button"
            className="absolute right-3 top-3 rounded-full bg-white/80 p-2 text-xl leading-none"
            aria-label="Guardar en favoritos"
          >
            ♡
          </button>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-gray-900">{listing.title}</h3>
        <p className="text-sm text-gray-600">{listing.location}</p>
        <p className="mt-1 text-sm text-gray-900">
          <span className="font-semibold">{listing.price}€</span> por noche
        </p>
        <p className="text-sm text-gray-700">
          ⭐ {listing.rating} ({listing.reviewCount})
        </p>
      </article>
    </Link>
  )
}

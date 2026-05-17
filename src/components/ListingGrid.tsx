import ListingCard from '@/components/ListingCard'
import type { Listing } from '@/types'

interface ListingGridProps {
  listings: Listing[]
}

export default function ListingGrid({ listings }: ListingGridProps) {
  if (listings.length === 0) {
    return <p className="px-4 py-10 text-center text-gray-500">No hay alojamientos para los filtros actuales.</p>
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  )
}

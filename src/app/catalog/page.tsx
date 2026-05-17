'use client'

import { useMemo, useState } from 'react'
import ListingGrid from '@/components/ListingGrid'
import MapPlaceholder from '@/components/MapPlaceholder'
import { ALL_LISTINGS } from '@/data/listings'

type SortOrder = 'asc' | 'desc'

export default function CatalogPage() {
  const [order, setOrder] = useState<SortOrder>('asc')

  const sortedListings = useMemo(() => {
    const clone = [...ALL_LISTINGS]
    clone.sort((a, b) => (order === 'asc' ? a.price - b.price : b.price - a.price))
    return clone
  }, [order])

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold">{sortedListings.length} alojamientos disponibles</h1>
        <label className="flex items-center gap-2 text-sm">
          Ordenar por
          <select
            value={order}
            onChange={(e) => setOrder(e.target.value as SortOrder)}
            className="rounded-lg border px-3 py-2"
          >
            <option value="asc">Precio: menor a mayor</option>
            <option value="desc">Precio: mayor a menor</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <ListingGrid listings={sortedListings} />
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <MapPlaceholder />
        </div>
      </div>
    </main>
  )
}

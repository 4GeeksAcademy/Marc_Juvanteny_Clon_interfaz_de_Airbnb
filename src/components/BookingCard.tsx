'use client'

import { useState } from 'react'
import type { Listing } from '@/types'

interface BookingCardProps {
  listing: Listing
}

export default function BookingCard({ listing }: BookingCardProps) {
  const [guests, setGuests] = useState(1)

  function increment() {
    setGuests((prev) => Math.min(prev + 1, listing.maxGuests))
  }

  function decrement() {
    setGuests((prev) => Math.max(prev - 1, 1))
  }

  return (
    <aside className="sticky top-24 rounded-2xl border p-5 shadow-sm">
      <p className="text-2xl font-bold">{listing.price}€ <span className="text-base font-medium">/ noche</span></p>
      <div className="mt-4 flex items-center justify-between rounded-xl border px-3 py-2">
        <span>Huéspedes</span>
        <div className="flex items-center gap-2">
          <button type="button" onClick={decrement} className="rounded-full border px-2 py-1" aria-label="Disminuir">
            -
          </button>
          <span className="w-6 text-center">{guests}</span>
          <button type="button" onClick={increment} className="rounded-full border px-2 py-1" aria-label="Aumentar">
            +
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-500">Máximo {listing.maxGuests} huéspedes</p>
      <button type="button" className="mt-5 w-full rounded-xl bg-[#FF385C] px-4 py-3 font-semibold text-white">
        Reservar
      </button>
    </aside>
  )
}

'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import AmenitiesGrid from '@/components/AmenitiesGrid'
import BookingCard from '@/components/BookingCard'
import HostInfo from '@/components/HostInfo'
import LoadingSpinner from '@/components/LoadingSpinner'
import PhotoGallery from '@/components/PhotoGallery'
import { ALL_LISTINGS } from '@/data/listings'
import type { Listing } from '@/types'

export default function RoomPage() {
  const params = useParams<{ id: string }>()
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = ALL_LISTINGS.find((l) => l.id === params.id) || null
      setListing(found)
      setLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [params.id])

  if (loading) return <LoadingSpinner />
  if (!listing) return <p className="px-4 py-8">Alojamiento no encontrado</p>

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/catalog" className="text-sm font-medium text-[#FF385C]">
        ← Volver al catálogo
      </Link>

      <PhotoGallery photos={listing.photos} />

      <header className="mt-6 space-y-1">
        <h1 className="text-3xl font-bold">{listing.title}</h1>
        <p className="text-gray-700">
          ⭐ {listing.rating} ({listing.reviewCount} reseñas) · {listing.location}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="space-y-6">
          <p className="text-gray-700">{listing.description}</p>
          <HostInfo hostName={listing.hostName} years={listing.hostYears} />
          <AmenitiesGrid amenities={listing.amenities} />
        </section>
        <BookingCard listing={listing} />
      </div>
    </main>
  )
}

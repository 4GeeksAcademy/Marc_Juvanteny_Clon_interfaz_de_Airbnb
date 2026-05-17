'use client'

import { useEffect, useState } from 'react'
import { useMemo } from 'react'
import CategoryFilter from '@/components/CategoryFilter'
import ListingGrid from '@/components/ListingGrid'
import LoadingSpinner from '@/components/LoadingSpinner'
import SearchBar from '@/components/SearchBar'
import { ALL_LISTINGS } from '@/data/listings'
import type { Category, Listing } from '@/types'

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category>('Todos')

  useEffect(() => {
    const timer = setTimeout(() => {
      setListings(ALL_LISTINGS)
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const filtered = useMemo(() => {
    let result = listings
    if (category !== 'Todos') result = result.filter((l) => l.category === category)
    if (search) {
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(search.toLowerCase()) ||
          l.location.toLowerCase().includes(search.toLowerCase())
      )
    }
    return result
  }, [search, category, listings])

  return (
    <main>
      <SearchBar onSearch={setSearch} />
      <CategoryFilter activeCategory={category} onCategoryChange={setCategory} />
      {loading ? <LoadingSpinner /> : <ListingGrid listings={filtered} />}
    </main>
  )
}

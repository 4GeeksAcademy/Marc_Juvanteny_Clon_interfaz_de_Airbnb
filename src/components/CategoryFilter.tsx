'use client'

import { useState } from 'react'
import type { Category } from '@/types'

const CATEGORIES: { name: Category; emoji: string }[] = [
  { name: 'Todos', emoji: '🏠' },
  { name: 'Playa', emoji: '🏖️' },
  { name: 'Mansiones', emoji: '🏛️' },
  { name: 'Cabañas', emoji: '🌲' },
  { name: 'Tendencias', emoji: '🔥' },
  { name: 'Campos', emoji: '🌾' },
  { name: 'Piscinas', emoji: '🏊' },
  { name: 'Castillos', emoji: '🏰' },
  { name: 'Montañas', emoji: '⛰️' },
]

interface CategoryFilterProps {
  activeCategory: Category
  onCategoryChange: (category: Category) => void
}

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  const [selected, setSelected] = useState<Category>(activeCategory)

  function handleSelect(category: Category) {
    setSelected(category)
    onCategoryChange(category)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6">
      <div className="flex gap-6 overflow-x-auto border-b py-4">
        {CATEGORIES.map((category) => {
          const isActive = selected === category.name
          return (
            <button
              key={category.name}
              type="button"
              onClick={() => handleSelect(category.name)}
              className={`flex min-w-16 flex-col items-center pb-2 text-sm ${
                isActive ? 'border-b-2 border-black text-black' : 'text-gray-500'
              }`}
            >
              <span className="text-2xl" aria-hidden="true">
                {category.emoji}
              </span>
              <span>{category.name}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

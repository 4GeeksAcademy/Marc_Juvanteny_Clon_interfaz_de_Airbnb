'use client'

import { useState } from 'react'

interface SearchBarProps {
  onSearch: (text: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [text, setText] = useState('')

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value
    setText(value)
    onSearch(value)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 md:px-6">
      <label className="sr-only" htmlFor="search-input">
        Buscar alojamiento
      </label>
      <input
        id="search-input"
        value={text}
        onChange={handleChange}
        placeholder="¿A dónde quieres ir?"
        className="w-full rounded-full border border-gray-300 px-5 py-3 text-sm shadow-sm outline-none transition focus:border-[#FF385C]"
      />
    </div>
  )
}

'use client'

import { useState } from 'react'

interface PhotoGalleryProps {
  photos: string[]
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  function previous() {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1))
  }

  function next() {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1))
  }

  if (photos.length === 0) {
    return null
  }

  return (
    <section className="mt-4">
      <img
        src={photos[currentIndex]}
        alt={`Foto ${currentIndex + 1}`}
        className="h-[320px] w-full rounded-2xl object-cover md:h-[460px]"
      />
      <div className="mt-3 flex items-center justify-between">
        <button type="button" onClick={previous} className="rounded-full border px-4 py-2 text-sm">
          Anterior
        </button>
        <p className="text-sm text-gray-600">
          foto {currentIndex + 1} de {photos.length}
        </p>
        <button type="button" onClick={next} className="rounded-full border px-4 py-2 text-sm">
          Siguiente
        </button>
      </div>
    </section>
  )
}

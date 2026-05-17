interface AmenitiesGridProps {
  amenities: string[]
}

export default function AmenitiesGrid({ amenities }: AmenitiesGridProps) {
  return (
    <section className="rounded-2xl border p-5">
      <h2 className="text-xl font-semibold">Servicios</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {amenities.map((amenity) => (
          <div key={amenity} className="rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-700">
            ✓ {amenity}
          </div>
        ))}
      </div>
    </section>
  )
}

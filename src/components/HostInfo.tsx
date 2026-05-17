interface HostInfoProps {
  hostName: string
  years: number
}

export default function HostInfo({ hostName, years }: HostInfoProps) {
  return (
    <section className="rounded-2xl border p-5">
      <h2 className="text-xl font-semibold">Anfitrión: {hostName}</h2>
      <p className="mt-2 text-gray-600">Más de {years} años recibiendo huéspedes.</p>
    </section>
  )
}

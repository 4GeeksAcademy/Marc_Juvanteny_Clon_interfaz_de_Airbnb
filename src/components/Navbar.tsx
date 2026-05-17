import Link from 'next/link'

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path fill="currentColor" d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="m15.5 14-.3-.3A6.45 6.45 0 0 0 16.5 10a6.5 6.5 0 1 0-6.5 6.5 6.45 6.45 0 0 0 3.7-1.3l.3.3 4.5 4.5 1.5-1.5-4.5-4.5ZM5.5 10A4.5 4.5 0 1 1 10 14.5 4.5 4.5 0 0 1 5.5 10Z"
      />
    </svg>
  )
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-6">
        <Link href="/" className="text-2xl font-extrabold text-[#FF385C]">
          airbnb
        </Link>

        <button
          type="button"
          className="hidden items-center gap-2 rounded-full border border-gray-200 px-5 py-2 text-sm font-semibold text-gray-700 shadow-sm md:flex"
        >
          <span>Empieza a buscar</span>
          <span className="rounded-full bg-[#FF385C] p-2 text-white">
            <SearchIcon />
          </span>
        </button>

        <div className="flex items-center gap-3">
          <button type="button" className="rounded-full border p-2 md:hidden" aria-label="Buscar">
            <SearchIcon />
          </button>
          <button
            type="button"
            className="hidden items-center gap-2 rounded-full border border-gray-200 px-3 py-2 text-gray-700 md:flex"
            aria-label="Menú de usuario"
          >
            <MenuIcon />
            <span className="inline-block h-7 w-7 rounded-full bg-gray-300" />
          </button>
        </div>
      </div>
    </header>
  )
}

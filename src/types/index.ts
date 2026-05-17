export interface Listing {
  id: string
  title: string
  location: string
  price: number
  rating: number
  reviewCount: number
  category: string
  photos: string[]
  description: string
  amenities: string[]
  hostName: string
  hostYears: number
  maxGuests: number
  lat: number
  lng: number
}

export type Category =
  | 'Todos'
  | 'Playa'
  | 'Mansiones'
  | 'Cabañas'
  | 'Tendencias'
  | 'Campos'
  | 'Piscinas'
  | 'Castillos'
  | 'Montañas'

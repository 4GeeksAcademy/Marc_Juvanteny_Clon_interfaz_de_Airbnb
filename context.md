# Context for Airbnb Clone

## Routes

1. `/` (Home Page):
   - **Purpose**: Displays the main landing page with a search bar, category filters, and a grid of property cards.
   - **Components**:
     - `Navbar`: Contains the search bar and navigation links.
     - `CategoryFilter`: Displays filter options for property categories.
     - `PropertyGrid`: A grid layout displaying property cards.
     - `PropertyCard`: Represents individual property details (image, title, price, rating, etc.).

2. `/catalog` (Catalog Page):
   - **Purpose**: Displays a list of properties with sorting options and a placeholder for a map.
   - **Components**:
     - `Navbar`: Reused from the Home Page.
     - `CategoryFilter`: Reused from the Home Page.
     - `PropertyGrid`: Reused from the Home Page.
     - `PropertyCard`: Reused from the Home Page.
     - `SortOptions`: Dropdown or buttons to sort properties by price (ascending/descending).
     - `MapPlaceholder`: Placeholder for a map component.

3. `/rooms/[id]` (Room Details Page):
   - **Purpose**: Displays detailed information about a specific property.
   - **Components**:
     - `Navbar`: Reused from the Home Page.
     - `Gallery`: Image gallery with next/previous buttons.
     - `HostInfo`: Displays information about the host.
     - `ReservationCard`: Contains booking details and a guest counter.

## Component Specifications

### Navbar
- **Props**: None
- **Description**: Displays the navigation bar with a search bar and navigation links.

### CategoryFilter
- **Props**:
  - `categories`: Array of category objects (e.g., `{ id: string, name: string, icon: ReactNode }`).
  - `selectedCategory`: ID of the currently selected category.
  - `onSelectCategory`: Callback function to handle category selection.
- **Description**: Allows users to filter properties by category.

### PropertyGrid
- **Props**:
  - `properties`: Array of property objects (e.g., `{ id: string, title: string, image: string, price: number, rating: number }`).
  - `isLoading`: Boolean indicating if data is loading.
- **Description**: Displays a grid of `PropertyCard` components.

### PropertyCard
- **Props**:
  - `id`: Unique identifier for the property.
  - `title`: Title of the property.
  - `image`: URL of the property image.
  - `price`: Price of the property.
  - `rating`: Rating of the property.
  - `isRecommended`: Boolean indicating if the property is recommended.
- **Description**: Represents an individual property with details like image, title, price, and rating.

### SortOptions
- **Props**:
  - `onSortChange`: Callback function to handle sorting changes.
  - `currentSort`: Current sorting option (e.g., `"asc"` or `"desc"`).
- **Description**: Provides sorting options for properties.

### MapPlaceholder
- **Props**: None
- **Description**: Placeholder for a map component.

### Gallery
- **Props**:
  - `images`: Array of image URLs.
- **Description**: Displays an image gallery with next/previous buttons.

### HostInfo
- **Props**:
  - `hostName`: Name of the host.
  - `hostImage`: URL of the host's profile picture.
  - `hostRating`: Rating of the host.
- **Description**: Displays information about the host.

### ReservationCard
- **Props**:
  - `pricePerNight`: Price per night for the property.
  - `guestCount`: Number of guests.
  - `onGuestCountChange`: Callback function to handle guest count changes.
- **Description**: Displays booking details and allows users to select the number of guests.
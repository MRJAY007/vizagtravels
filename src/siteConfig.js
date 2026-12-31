// All editable content lives here. Replace placeholders with real details.
export const site = {
  name: 'Vizag Travels',
  phone: '+91 00000 00000', // TODO: real phone number
  whatsapp: '910000000000', // TODO: country code + number, digits only
  email: 'hello@example.com', // TODO
  instagram: 'https://instagram.com/your_handle', // TODO
  address: 'Visakhapatnam, Andhra Pradesh', // TODO: full address / Google Maps link
}

export const waLink = (text = '') =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

// Photo names map to files in src/assets/images (e.g. hero-1.jpg).
export const slides = [
  { photo: 'hero-1', title: 'Welcome to Vizag, the City of Destiny.', text: 'Beaches, hills and a harbour city. Plan your trip with people who live here.' },
  { photo: 'hero-2', title: 'Rooms, meals and a ride, in one price.', text: 'Stay, food, a local guide and travel in our own cars.' },
  { photo: 'hero-3', title: 'Araku, Lambasingi and the hills beyond.', text: 'Coffee hills, mist and cool mornings in the Eastern Ghats.' },
]

export const packages = [
  { id: 'araku-couple', name: 'Araku Couple Escape', price: 9999, unit: 'per couple', route: 'Vizag to Araku Valley', days: '2 days', group: '2 guests', includes: ['Rooms', 'Food', 'Local guide', 'Travel in our car'], photo: 'dest-araku' },
  // Sample packages below: edit or delete.
  { id: 'araku-borra-family', name: 'Araku and Borra Caves, Family', price: 14999, unit: 'for 4 guests', route: 'Vizag, Borra Caves, Araku', days: '2 days', group: '4 guests', includes: ['Rooms', 'Food', 'Local guide', 'Travel in our car'], photo: 'dest-borra', sample: true },
  { id: 'lambasingi-weekend', name: 'Lambasingi Weekend', price: 11999, unit: 'per couple', route: 'Vizag to Lambasingi', days: '2 days', group: '2 guests', includes: ['Rooms', 'Food', 'Travel in our car'], photo: 'dest-lambasingi', sample: true },
  { id: 'vizag-day', name: 'Vizag Beaches and City Day', price: 3999, unit: 'per car', route: 'Beach road, Kailasagiri, Rushikonda', days: '1 day', group: 'Up to 4 guests', includes: ['Car with driver'], photo: 'dest-beaches', sample: true },
]

export const destinations = [
  { name: 'Araku Valley', photo: 'dest-araku' },
  { name: 'Lambasingi', photo: 'dest-lambasingi' },
  { name: 'Borra Caves', photo: 'dest-borra' },
  { name: 'Vizag beaches', photo: 'dest-beaches' },
]

export const services = [
  { name: 'Tour packages', text: 'Fixed-price trips from Vizag with rooms, meals, a local guide and travel in our own cars.' },
  { name: 'Rooms and food', text: 'Stays and meals arranged for your trip and included in the package price.' },
  { name: 'Car with driver', text: 'Our own cars for sightseeing in Vizag and day trips to Araku and Lambasingi.' },
  { name: 'Airport and railway pickup', text: 'Pickup from Visakhapatnam airport and railway station so your trip starts on time.' },
  { name: 'Local guide', text: 'Someone who knows the roads, the viewpoints and the right time to reach each stop.' },
]

export const reasons = [
  { t: 'One price for the trip', d: 'Rooms, meals, guide and travel are inside the package price, so you are not adding up costs along the way.' },
  { t: 'Our own cars', d: 'Trips run in the cars we own and look after, not in vehicles found at the last minute.' },
  { t: 'Plan it on WhatsApp', d: 'Send your dates and group size. We reply with a plan and a price.' },
]

// Sample reviews: replace with real ones from your guests.
export const reviews = [
  { quote: 'Replace this with a real review from a guest who travelled with you.', who: 'Guest name, trip' },
  { quote: 'Add a second real review here, with their permission.', who: 'Guest name, trip' },
]

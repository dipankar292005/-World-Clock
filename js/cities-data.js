// Comprehensive list of cities with their timezones and countries
const citiesData = [
  // North America
  { name: 'New York', country: 'United States', timezone: 'America/New_York', flag: '🇺🇸' },
  { name: 'Los Angeles', country: 'United States', timezone: 'America/Los_Angeles', flag: '🇺🇸' },
  { name: 'Chicago', country: 'United States', timezone: 'America/Chicago', flag: '🇺🇸' },
  { name: 'Denver', country: 'United States', timezone: 'America/Denver', flag: '🇺🇸' },
  { name: 'Toronto', country: 'Canada', timezone: 'America/Toronto', flag: '🇨🇦' },
  { name: 'Vancouver', country: 'Canada', timezone: 'America/Vancouver', flag: '🇨🇦' },
  { name: 'Mexico City', country: 'Mexico', timezone: 'America/Mexico_City', flag: '🇲🇽' },
  { name: 'Anchorage', country: 'United States', timezone: 'America/Anchorage', flag: '🇺🇸' },
  { name: 'Honolulu', country: 'United States', timezone: 'Pacific/Honolulu', flag: '🇺🇸' },

  // South America
  { name: 'São Paulo', country: 'Brazil', timezone: 'America/Sao_Paulo', flag: '🇧🇷' },
  { name: 'Buenos Aires', country: 'Argentina', timezone: 'America/Argentina/Buenos_Aires', flag: '🇦🇷' },
  { name: 'Lima', country: 'Peru', timezone: 'America/Lima', flag: '🇵🇪' },
  { name: 'Bogotá', country: 'Colombia', timezone: 'America/Bogota', flag: '🇨🇴' },
  { name: 'Santiago', country: 'Chile', timezone: 'America/Santiago', flag: '🇨🇱' },

  // Europe
  { name: 'London', country: 'United Kingdom', timezone: 'Europe/London', flag: '🇬🇧' },
  { name: 'Paris', country: 'France', timezone: 'Europe/Paris', flag: '🇫🇷' },
  { name: 'Berlin', country: 'Germany', timezone: 'Europe/Berlin', flag: '🇩🇪' },
  { name: 'Rome', country: 'Italy', timezone: 'Europe/Rome', flag: '🇮🇹' },
  { name: 'Madrid', country: 'Spain', timezone: 'Europe/Madrid', flag: '🇪🇸' },
  { name: 'Amsterdam', country: 'Netherlands', timezone: 'Europe/Amsterdam', flag: '🇳🇱' },
  { name: 'Brussels', country: 'Belgium', timezone: 'Europe/Brussels', flag: '🇧🇪' },
  { name: 'Vienna', country: 'Austria', timezone: 'Europe/Vienna', flag: '🇦🇹' },
  { name: 'Prague', country: 'Czech Republic', timezone: 'Europe/Prague', flag: '🇨🇿' },
  { name: 'Warsaw', country: 'Poland', timezone: 'Europe/Warsaw', flag: '🇵🇱' },
  { name: 'Moscow', country: 'Russia', timezone: 'Europe/Moscow', flag: '🇷🇺' },
  { name: 'Istanbul', country: 'Turkey', timezone: 'Europe/Istanbul', flag: '🇹🇷' },
  { name: 'Athens', country: 'Greece', timezone: 'Europe/Athens', flag: '🇬🇷' },

  // Africa
  { name: 'Cairo', country: 'Egypt', timezone: 'Africa/Cairo', flag: '🇪🇬' },
  { name: 'Johannesburg', country: 'South Africa', timezone: 'Africa/Johannesburg', flag: '🇿🇦' },
  { name: 'Lagos', country: 'Nigeria', timezone: 'Africa/Lagos', flag: '🇳🇬' },
  { name: 'Nairobi', country: 'Kenya', timezone: 'Africa/Nairobi', flag: '🇰🇪' },
  { name: 'Casablanca', country: 'Morocco', timezone: 'Africa/Casablanca', flag: '🇲🇦' },

  // Middle East
  { name: 'Dubai', country: 'UAE', timezone: 'Asia/Dubai', flag: '🇦🇪' },
  { name: 'Tel Aviv', country: 'Israel', timezone: 'Asia/Jerusalem', flag: '🇮🇱' },
  { name: 'Baghdad', country: 'Iraq', timezone: 'Asia/Baghdad', flag: '🇮🇶' },
  { name: 'Tehran', country: 'Iran', timezone: 'Asia/Tehran', flag: '🇮🇷' },
  { name: 'Riyadh', country: 'Saudi Arabia', timezone: 'Asia/Riyadh', flag: '🇸🇦' },

  // Asia
  { name: 'New Delhi', country: 'India', timezone: 'Asia/Kolkata', flag: '🇮🇳' },
  { name: 'Mumbai', country: 'India', timezone: 'Asia/Kolkata', flag: '🇮🇳' },
  { name: 'Bangkok', country: 'Thailand', timezone: 'Asia/Bangkok', flag: '🇹🇭' },
  { name: 'Hong Kong', country: 'Hong Kong', timezone: 'Asia/Hong_Kong', flag: '🇭🇰' },
  { name: 'Shanghai', country: 'China', timezone: 'Asia/Shanghai', flag: '🇨🇳' },
  { name: 'Beijing', country: 'China', timezone: 'Asia/Shanghai', flag: '🇨🇳' },
  { name: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo', flag: '🇯🇵' },
  { name: 'Seoul', country: 'South Korea', timezone: 'Asia/Seoul', flag: '🇰🇷' },
  { name: 'Singapore', country: 'Singapore', timezone: 'Asia/Singapore', flag: '🇸🇬' },
  { name: 'Manila', country: 'Philippines', timezone: 'Asia/Manila', flag: '🇵🇭' },
  { name: 'Jakarta', country: 'Indonesia', timezone: 'Asia/Jakarta', flag: '🇮🇩' },
  { name: 'Kuala Lumpur', country: 'Malaysia', timezone: 'Asia/Kuala_Lumpur', flag: '🇲🇾' },
  { name: 'Karachi', country: 'Pakistan', timezone: 'Asia/Karachi', flag: '🇵🇰' },
  { name: 'Dhaka', country: 'Bangladesh', timezone: 'Asia/Dhaka', flag: '🇧🇩' },

  // Oceania
  { name: 'Sydney', country: 'Australia', timezone: 'Australia/Sydney', flag: '🇦🇺' },
  { name: 'Melbourne', country: 'Australia', timezone: 'Australia/Melbourne', flag: '🇦🇺' },
  { name: 'Auckland', country: 'New Zealand', timezone: 'Pacific/Auckland', flag: '🇳🇿' },
  { name: 'Fiji', country: 'Fiji', timezone: 'Pacific/Fiji', flag: '🇫🇯' },
];

// Search function for cities
function searchCities(query) {
  if (!query || query.trim() === '') return [];
  const lowerQuery = query.toLowerCase();
  return citiesData.filter(city => 
    city.name.toLowerCase().includes(lowerQuery) || 
    city.country.toLowerCase().includes(lowerQuery)
  ).slice(0, 10);
}

// Get city by name
function getCityByName(name) {
  return citiesData.find(city => city.name.toLowerCase() === name.toLowerCase());
}

// Get all city names
function getAllCityNames() {
  return citiesData.map(city => city.name);
}

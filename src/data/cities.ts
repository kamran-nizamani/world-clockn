import { City } from "../types";

export const defaultCities: City[] = [
  { id: "1", name: "London", country: "United Kingdom", timezone: "Europe/London", lat: 51.5074, lng: -0.1278, flag: "🇬🇧" },
  { id: "2", name: "New York", country: "United States", timezone: "America/New_York", lat: 40.7128, lng: -74.0060, flag: "🇺🇸" },
  { id: "3", name: "Tokyo", country: "Japan", timezone: "Asia/Tokyo", lat: 35.6762, lng: 139.6503, flag: "🇯🇵" },
  { id: "4", name: "Sydney", country: "Australia", timezone: "Australia/Sydney", lat: -33.8688, lng: 151.2093, flag: "🇦🇺" },
  { id: "5", name: "Dubai", country: "United Arab Emirates", timezone: "Asia/Dubai", lat: 25.2048, lng: 55.2708, flag: "🇦🇪" },
  { id: "6", name: "Karachi", country: "Pakistan", timezone: "Asia/Karachi", lat: 24.8607, lng: 67.0011, flag: "🇵🇰" },
  { id: "7", name: "Paris", country: "France", timezone: "Europe/Paris", lat: 48.8566, lng: 2.3522, flag: "🇫🇷" },
];

export const allAvailableCities: City[] = [
  { id: "1", name: "London", country: "United Kingdom", timezone: "Europe/London", lat: 51.5074, lng: -0.1278, flag: "🇬🇧", description: "Financial and cultural hub of the United Kingdom and Europe." },
  { id: "2", name: "New York", country: "United States", timezone: "America/New_York", lat: 40.7128, lng: -74.0060, flag: "🇺🇸", description: "The city that never sleeps, home to Wall Street and Broadway." },
  { id: "3", name: "Tokyo", country: "Japan", timezone: "Asia/Tokyo", lat: 35.6762, lng: 139.6503, flag: "🇯🇵", description: "Ultra-modern capital of Japan blending skyscrapers and historic shrines." },
  { id: "4", name: "Sydney", country: "Australia", timezone: "Australia/Sydney", lat: -33.8688, lng: 151.2093, flag: "🇦🇺", description: "Capital of New South Wales, iconic for its Opera House and harbor beaches." },
  { id: "5", name: "Dubai", country: "United Arab Emirates", timezone: "Asia/Dubai", lat: 25.2048, lng: 55.2708, flag: "🇦🇪", description: "The ultra-luxury high-rise oasis of the Middle East." },
  { id: "6", name: "Karachi", country: "Pakistan", timezone: "Asia/Karachi", lat: 24.8607, lng: 67.0011, flag: "🇵🇰", description: "Pakistan's largest city and financial capital situated on the Arabian Sea." },
  { id: "7", name: "Paris", country: "France", timezone: "Europe/Paris", lat: 48.8566, lng: 2.3522, flag: "🇫🇷", description: "The capital of romance, fashion, and haute cuisine." },
  { id: "8", name: "Singapore", country: "Singapore", timezone: "Asia/Singapore", lat: 1.3521, lng: 103.8198, flag: "🇸🇬", description: "A high-tech tropical city-state in Southeast Asia." },
  { id: "9", name: "Mumbai", country: "India", timezone: "Asia/Kolkata", lat: 19.0760, lng: 72.8777, flag: "🇮🇳", description: "Stretching along the Arabian Sea, home of Bollywood cinema." },
  { id: "10", name: "Cairo", country: "Egypt", timezone: "Africa/Cairo", lat: 30.0444, lng: 31.2357, flag: "🇪🇬", description: "Vast metropolis sitting on the ancient Nile and near the Pyramids." },
  { id: "11", name: "Los Angeles", country: "United States", timezone: "America/Los_Angeles", lat: 34.0522, lng: -118.2437, flag: "🇺🇸", description: "Hub of global entertainment, gorgeous coastlines, and tech." },
  { id: "12", name: "San Francisco", country: "United States", timezone: "America/Los_Angeles", lat: 37.7749, lng: -122.4194, flag: "🇺🇸", description: "Silicon Valley adjacent center for global computational innovation." },
  { id: "13", name: "Chicago", country: "United States", timezone: "America/Chicago", lat: 41.8781, lng: -87.6298, flag: "🇺🇸", description: "The Windy City, renowned for bold architecture and jazz." },
  { id: "14", name: "Denver", country: "United States", timezone: "America/Denver", lat: 39.7392, lng: -104.9903, flag: "🇺🇸", description: "The Mile High City right next to the beautiful Rocky Mountains." },
  { id: "15", name: "Phoenix", country: "United States", timezone: "America/Phoenix", lat: 33.4484, lng: -112.0740, flag: "🇺🇸", description: "Desert metropolis renowned for near year-round sunshine." },
  { id: "16", name: "Anchorage", country: "United States", timezone: "America/Anchorage", lat: 61.2181, lng: -149.9003, flag: "🇺🇸", description: "Gateway to the breathtaking Alaskan wilderness and glaciers." },
  { id: "17", name: "Honolulu", country: "United States", timezone: "Pacific/Honolulu", lat: 21.3069, lng: -157.8583, flag: "🇺🇸", description: "Island capital of Hawaii, boasting iconic beaches and scenery." },
  { id: "18", name: "Sao Paulo", country: "Brazil", timezone: "America/Sao_Paulo", lat: -23.5505, lng: -46.6333, flag: "🇧🇷", description: "Brazil's sprawling global financial capital with rich culinary culture." },
  { id: "19", name: "Mexico City", country: "Mexico", timezone: "America/Mexico_City", lat: 19.4326, lng: -99.1332, flag: "🇲🇽", description: "Vibrant high-altitude capital with rich ruins and art." },
  { id: "20", name: "Johannesburg", country: "South Africa", timezone: "Africa/Johannesburg", lat: -26.2041, lng: 28.0473, flag: "🇿🇦", description: "South Africa's largest city, rich in history and mining roots." },
  { id: "21", name: "Seoul", country: "South Korea", timezone: "Asia/Seoul", lat: 37.5665, lng: 126.9780, flag: "🇰🇷", description: "Cradle of K-Culture, high-tech subways, and ancient castles." },
  { id: "22", name: "Auckland", country: "New Zealand", timezone: "Pacific/Auckland", lat: -36.8485, lng: 174.7633, flag: "🇳🇿", description: "New Zealand's coastal city of sails and harbors." },
  { id: "23", name: "Shanghai", country: "China", timezone: "Asia/Shanghai", lat: 31.2304, lng: 121.4737, flag: "🇨🇳", description: "Sleek waterfront Bund, skyscrapers, and mega-port logistics." },
  { id: "24", name: "Beijing", country: "China", timezone: "Asia/Shanghai", lat: 39.9042, lng: 116.4074, flag: "🇨🇳", description: "Historic power capital housing the colossal Forbidden City." },
  { id: "25", name: "Hong Kong", country: "Hong Kong", timezone: "Asia/Hong_Kong", lat: 22.3193, lng: 114.1694, flag: "🇭🇰", description: "Towering dynamic financial gateway between East and West." },
  { id: "26", name: "Bangkok", country: "Thailand", timezone: "Asia/Bangkok", lat: 13.7563, lng: 100.5018, flag: "🇹🇭", description: "Fabulous golden shrines, busy network canals, and street food." },
  { id: "27", name: "Riyadh", country: "Saudi Arabia", timezone: "Asia/Riyadh", lat: 24.7136, lng: 46.6753, flag: "🇸🇦", description: "Dynamic capital driving future economic horizons in Arabia." },
  { id: "28", name: "Moscow", country: "Russia", timezone: "Europe/Moscow", lat: 55.7558, lng: 37.6173, flag: "🇷🇺", description: "Historic power seat with Red Square and the Kremlin." },
  { id: "29", name: "Nairobi", country: "Kenya", timezone: "Africa/Nairobi", lat: -1.2921, lng: 36.8219, flag: "🇰🇪", description: "Technological tech-savannah capital and gateway to safaris." },
  { id: "30", name: "Istanbul", country: "Turkey", timezone: "Europe/Istanbul", lat: 41.0082, lng: 28.9784, flag: "🇹🇷", description: "Enchanting bridge city crossing Europe and Asia over the Bosporus." },
  { id: "31", name: "Berlin", country: "Germany", timezone: "Europe/Berlin", lat: 52.5200, lng: 13.4050, flag: "🇩🇪", description: "Cultural capital famed for avant-garde nightlife and rich history." },
  { id: "32", name: "Rome", country: "Italy", timezone: "Europe/Rome", lat: 41.9028, lng: 12.4964, flag: "🇮🇹", description: "The Cradle of the Roman Empire, timeless art and archeology." },
  { id: "33", name: "Madrid", country: "Spain", timezone: "Europe/Madrid", lat: 40.4168, lng: -3.7038, flag: "🇪🇸", description: "Sun-drenched central capital, Royal Palace, and fine museums." },
  { id: "34", name: "Toronto", country: "Canada", timezone: "America/Toronto", lat: 43.6532, lng: -79.3832, flag: "🇨🇦", description: "Financial and cultural center of English-speaking Canada." },
  { id: "35", name: "Vancouver", country: "Canada", timezone: "America/Vancouver", lat: 49.2827, lng: -123.1207, flag: "🇨🇦", description: "Pacific gem bordered by majestic snowy ranges and forests." },
  { id: "36", name: "Buenos Aires", country: "Argentina", timezone: "America/Argentina/Buenos_Aires", lat: -34.6037, lng: -58.3816, flag: "🇦🇷", description: "Sensual home of tango, rich parrilla grilling, and architecture." },
  { id: "37", name: "Reykjavik", country: "Iceland", timezone: "Atlantic/Reykjavik", lat: 64.1466, lng: -21.9426, flag: "🇮🇸", description: "Subarctic cultural hub powered by volcanic geothermal warmth." },
  { id: "38", name: "Delhi", country: "India", timezone: "Asia/Kolkata", lat: 28.6139, lng: 77.2090, flag: "🇮🇳", description: "Vast historic and legislative capital of India." },
  { id: "39", name: "Jakarta", country: "Indonesia", timezone: "Asia/Jakarta", lat: -6.2088, lng: 106.8456, flag: "🇮🇩", description: "Humming tropical mega-city driving Southeast Asian dynamics." },
  { id: "40", name: "Zürich", country: "Switzerland", timezone: "Europe/Zurich", lat: 47.3769, lng: 8.5417, flag: "🇨🇭", description: "Flawless banking base situated on pristine lakes next to the Alps." },
  { id: "41", name: "Lagos", country: "Nigeria", timezone: "Africa/Lagos", lat: 6.5244, lng: 3.3792, flag: "🇳🇬", description: "West Africa's bustling financial powerhouse and creative heart." },
  { id: "42", name: "Lima", country: "Peru", timezone: "America/Lima", lat: -12.0464, lng: -77.0428, flag: "🇵🇪", description: "Culinary capital of South America with ancient pre-Columbian roots." },
  { id: "43", name: "Santiago", country: "Chile", timezone: "America/Santiago", lat: -33.4489, lng: -70.6693, flag: "🇨🇱", description: "Andean-framed cosmopolitan capital showcasing dynamic economic design." },
  { id: "44", name: "Bogota", country: "Colombia", timezone: "America/Bogota", lat: 4.7110, lng: -74.0721, flag: "🇨🇴", description: "High-altitude Andean center of arts, culture, and rich coffee." },
  { id: "45", name: "Casablanca", country: "Morocco", timezone: "Africa/Casablanca", lat: 33.5731, lng: -7.5898, flag: "🇲🇦", description: "Vibrant coastal economic hub linking African and European trade." },
  { id: "46", name: "Accra", country: "Ghana", timezone: "Africa/Accra", lat: 5.6037, lng: -0.1870, flag: "🇬🇭", description: "Coastal capital celebrated for peace, gold, and lively culture." },
  { id: "47", name: "Addis Ababa", country: "Ethiopia", timezone: "Africa/Addis_Ababa", lat: 9.0300, lng: 38.7400, flag: "🇪🇹", description: "Diplomatic capital of Africa with historic independent heritage." },
  { id: "48", name: "Dakar", country: "Senegal", timezone: "Africa/Dakar", lat: 14.7167, lng: -17.4677, flag: "🇸🇳", description: "Vibrant, music-filled westernmost tip of continental Africa." },
  { id: "49", name: "Ho Chi Minh City", country: "Vietnam", timezone: "Asia/Ho_Chi_Minh", lat: 10.8231, lng: 106.6297, flag: "🇻🇳", description: "Bustling metropolis in South Vietnam with sleek rivers and towers." },
  { id: "50", name: "Manila", country: "Philippines", timezone: "Asia/Manila", lat: 14.5995, lng: 120.9842, flag: "🇵🇭", description: "Dynamic bayside capital famous for rich Spanish-Filipino heritage." },
  { id: "51", name: "Port Vila", country: "Vanuatu", timezone: "Pacific/Efate", lat: -17.7333, lng: 168.3271, flag: "🇻🇺", description: "Melanesian harbor town surrounded by pristine coral bays." },
  { id: "52", name: "Suva", country: "Fiji", timezone: "Pacific/Fiji", lat: -18.1416, lng: 178.4419, flag: "🇫🇯", description: "Hub of the South Pacific, famed for rain forests and warm hospitality." },
  { id: "53", name: "Wellington", country: "New Zealand", timezone: "Pacific/Auckland", lat: -41.2865, lng: 174.7762, flag: "🇳🇿", description: "Windy, artsy culinary capital of New Zealand on the harbor edge." },
  { id: "54", name: "Oslo", country: "Norway", timezone: "Europe/Oslo", lat: 59.9139, lng: 10.7522, flag: "🇳🇴", description: "Sleek Scandinavian fjord city leading in green living and design." },
  { id: "55", name: "Stockholm", country: "Sweden", timezone: "Europe/Stockholm", lat: 59.3293, lng: 18.0686, flag: "🇸🇪", description: "Gorgeous city built across 14 islands linked by clean canals." },
  { id: "56", name: "Helsinki", country: "Finland", timezone: "Europe/Helsinki", lat: 60.1699, lng: 24.9384, flag: "🇫🇮", description: "Design capital on the Baltic Sea, home of architectural marvels." },
  { id: "57", name: "Copenhagen", country: "Denmark", timezone: "Europe/Copenhagen", lat: 55.6761, lng: 12.5683, flag: "🇩🇰", description: "Happiest bicycle capital, rich in historic castles and canals." },
  { id: "58", name: "Dublin", country: "Ireland", timezone: "Europe/Dublin", lat: 53.3498, lng: -6.2603, flag: "🇮🇪", description: "Artsy literary city on the River Liffey, home to historic libraries." },
  { id: "59", name: "Amsterdam", country: "Netherlands", timezone: "Europe/Amsterdam", lat: 52.3676, lng: 4.9041, flag: "🇳🇱", description: "Canal-woven cycle capital with pristine historic gables." },
  { id: "60", name: "Brussels", country: "Belgium", timezone: "Europe/Brussels", lat: 50.8503, lng: 4.3517, flag: "🇧🇪", description: "The administrative heart of the EU, delicious chocolate, and grand plazas." },
  { id: "61", name: "Vienna", country: "Austria", timezone: "Europe/Vienna", lat: 48.2082, lng: 16.3738, flag: "🇦🇹", description: "The Classical Imperial city of Mozart, Beethoven, and grand cafes." },
  { id: "62", name: "Athens", country: "Greece", timezone: "Europe/Athens", lat: 37.9838, lng: 23.7275, flag: "🇬🇷", description: "Dawn of Western philosophy, crowned by the ancient Acropolis." },
  { id: "63", name: "Warsaw", country: "Poland", timezone: "Europe/Warsaw", lat: 52.2297, lng: 21.0122, flag: "🇵🇱", description: "Resilient capital showing a wonderful mix of historic and sleek towers." },
  { id: "64", name: "Kyiv", country: "Ukraine", timezone: "Europe/Kyiv", lat: 50.4501, lng: 30.5234, flag: "🇺🇦", description: "Golden-domed historical metropolis perched overlooking the Dnipro River." },
  { id: "65", name: "Lisbon", country: "Portugal", timezone: "Europe/Lisbon", lat: 38.7223, lng: -9.1393, flag: "🇵🇹", description: "Sun-drenched coastal capital built across steep ceramic-tiled hills." },
  { id: "66", name: "Montreal", country: "Canada", timezone: "America/Toronto", lat: 45.5017, lng: -73.5673, flag: "🇨🇦", description: "Vibrant French-speaking cultural capital overflowing with historic streets." },
  { id: "67", name: "Miami", country: "United States", timezone: "America/New_York", lat: 25.7617, lng: -80.1918, flag: "🇺🇸", description: "Vibrant gateway to Latin America, famed for South Beach art deco." },
  { id: "68", name: "Seattle", country: "United States", timezone: "America/Los_Angeles", lat: 47.6062, lng: -122.3321, flag: "🇺🇸", description: "Pacific Northwest tech center surrounded by evergreen forests." },
  { id: "69", name: "Astana", country: "Kazakhstan", timezone: "Asia/Almaty", lat: 51.1605, lng: 71.4704, flag: "🇰🇿", description: "Sleek futuristic steppes capital with unique modern architecture." },
  { id: "70", name: "Tashkent", country: "Uzbekistan", timezone: "Asia/Tashkent", lat: 41.2995, lng: 69.2401, flag: "🇺🇿", description: "Central Asian Silk Road center blending historic mosques and parks." },
  { id: "71", name: "Islamabad", country: "Pakistan", timezone: "Asia/Karachi", lat: 33.6844, lng: 73.0479, flag: "🇵🇰", description: "Lush, meticulously planned capital at the foothills of the Margalla Hills." },
  { id: "72", name: "Tehran", country: "Iran", timezone: "Asia/Tehran", lat: 35.6892, lng: 51.3890, flag: "🇮🇷", description: "Bustling capital backed by the majestic snow-capped Alborz range." },
  { id: "73", name: "Jerusalem", country: "Israel", timezone: "Asia/Jerusalem", lat: 31.7683, lng: 35.2137, flag: "🇮🇱", description: "Ancient sacred city of deep spiritual significance and stone alleys." },
  { id: "74", name: "Dhaka", country: "Bangladesh", timezone: "Asia/Dhaka", lat: 23.8103, lng: 90.4125, flag: "🇧🇩", description: "Energetic powerhouse of Bengal with historic riverside bazaars." },
  { id: "75", name: "Kathmandu", country: "Nepal", timezone: "Asia/Kathmandu", lat: 27.7172, lng: 85.3240, flag: "🇳🇵", description: "Ancient stupa-filled valley center situated near the roof of the world." },
  { id: "76", name: "Colombo", country: "Sri Lanka", timezone: "Asia/Colombo", lat: 6.9271, lng: 79.8612, flag: "🇱🇰", description: "Tropical ocean port city mixing colonial structures and modern towers." },
  { id: "77", name: "Kuala Lumpur", country: "Malaysia", timezone: "Asia/Kuala_Lumpur", lat: 3.1390, lng: 101.6869, flag: "🇲🇾", description: "Home of the iconic Petronas Twin Towers and rich street food." },
  { id: "78", name: "Taipei", country: "Taiwan", timezone: "Asia/Taipei", lat: 25.0330, lng: 121.5654, flag: "🇹🇼", description: "Home of Taipei 101, vibrant night markets, and high-tech industry." },
  { id: "79", name: "Doha", country: "Qatar", timezone: "Asia/Qatar", lat: 25.2854, lng: 51.5310, flag: "🇶🇦", description: "Sleek desert capital showcasing magnificent modern museums." },
  { id: "80", name: "Kingston", country: "Jamaica", timezone: "America/Jamaica", lat: 17.9712, lng: -76.7928, flag: "🇯🇲", description: "Heart of reggae and vibrant Caribbean mountain-edge culture." },
  { id: "81", name: "San Jose", country: "Costa Rica", timezone: "America/Costa_Rica", lat: 9.9281, lng: -84.0907, flag: "🇨🇷", description: "Eco-tourism hub surrounded by majestic cloud forests and volcanoes." },
  { id: "82", name: "Panama City", country: "Panama", timezone: "America/Panama", lat: 8.9819, lng: -79.5193, flag: "🇵🇦", description: "Cosmopolitan transit central, home of the legendary shipping canal." },
  { id: "83", name: "Caracas", country: "Venezuela", timezone: "America/Caracas", lat: 10.4806, lng: -66.9036, flag: "🇻🇪", description: "Valley metropolis framed by the grand Mount Avila national park." },
  { id: "84", name: "Quito", country: "Ecuador", timezone: "America/Guayaquil", lat: -0.1807, lng: -78.4678, flag: "🇪🇨", description: "Historic high-altitude capital situated precisely on the Equator." },
  { id: "85", name: "La Paz", country: "Bolivia", timezone: "America/La_Paz", lat: -16.4897, lng: -68.1193, flag: "🇧🇴", description: "Breathtakingly highest altitude administrative seat in the world." },
  { id: "86", name: "Montevideo", country: "Uruguay", timezone: "America/Montevideo", lat: -34.9011, lng: -56.1645, flag: "🇺🇾", description: "Laidback coastal city celebrated for sandy beaches and mate culture." },
  { id: "87", name: "Asuncion", country: "Paraguay", timezone: "America/Asuncion", lat: -25.2637, lng: -57.5759, flag: "🇵🇾", description: "One of the oldest cities in South America, lining the Paraguay river." },
  { id: "88", name: "Prague", country: "Czech Republic", timezone: "Europe/Prague", lat: 50.0755, lng: 14.4378, flag: "🇨🇿", description: "City of a hundred spires, historical capital of Bohemia." },
  { id: "89", name: "Budapest", country: "Hungary", timezone: "Europe/Budapest", lat: 47.4979, lng: 19.0402, flag: "🇭🇺", description: "Historic spa city split by the beautiful Danube River." },
  { id: "90", name: "Bucharest", country: "Romania", timezone: "Europe/Bucharest", lat: 44.4268, lng: 26.1025, flag: "🇷🇴", description: "Known commonly as the Little Paris, rich Eastern European culture." },
  { id: "91", name: "Belgrade", country: "Serbia", timezone: "Europe/Belgrade", lat: 44.7866, lng: 20.4489, flag: "🇷🇸", description: "Historic confluence of Sava and Danube, welcoming cafes." },
  { id: "92", name: "Sofia", country: "Bulgaria", timezone: "Europe/Sofia", lat: 42.6977, lng: 23.3219, flag: "🇧🇬", description: "Laidback capital surrounded by Balkan mountains." },
  { id: "93", name: "Zagreb", country: "Croatia", timezone: "Europe/Zagreb", lat: 45.8150, lng: 15.9819, flag: "🇭🇷", description: "Charming Austro-Hungarian style streetscapes and vibrant plazas." },
  { id: "94", name: "Valletta", country: "Malta", timezone: "Europe/Malta", lat: 35.8989, lng: 14.5146, flag: "🇲🇹", description: "Sun-drenched fortified historic city in the heart of the Mediterranean." },
  { id: "95", name: "Nicosia", country: "Cyprus", timezone: "Asia/Nicosia", lat: 35.1856, lng: 33.3823, flag: "🇨🇾", description: "Fascinating island capital weaving Greek and Turkish heritage." },
  { id: "96", name: "Baku", country: "Azerbaijan", timezone: "Asia/Baku", lat: 40.4093, lng: 49.8671, flag: "🇦🇿", description: "Windy petroleum city on the Caspian Sea, iconic flame towers." },
  { id: "97", name: "Tbilisi", country: "Georgia", timezone: "Asia/Tbilisi", lat: 41.7151, lng: 44.8271, flag: "🇬🇪", description: "Sulfur baths, dramatic cliff vistas, and ancient wine heritage." },
  { id: "98", name: "Yerevan", country: "Armenia", timezone: "Asia/Yerevan", lat: 40.1792, lng: 44.4991, flag: "🇦🇲", description: "Rose-colored volcanic stone city overlooked by Mount Ararat." },
  { id: "99", name: "Amman", country: "Jordan", timezone: "Asia/Amman", lat: 31.9454, lng: 35.9284, flag: "🇯🇴", description: "Hillside ancient ruins side by side with modern culinary spots." },
  { id: "100", name: "Beirut", country: "Lebanon", timezone: "Asia/Beirut", lat: 33.8938, lng: 35.5018, flag: "🇱🇧", description: "Bustling, resilient Mediterranean cultural and fashion heart." },
  { id: "101", name: "Baghdad", country: "Iraq", timezone: "Asia/Baghdad", lat: 33.3152, lng: 44.3661, flag: "🇮🇶", description: "Sits on the historic Tigris River, ancient center of scholarship." },
  { id: "102", name: "Kabul", country: "Afghanistan", timezone: "Asia/Kabul", lat: 34.5553, lng: 69.2075, flag: "🇦🇫", description: "High-altitude valley capital with deep mountain traditions." },
  { id: "103", name: "Ulaanbaatar", country: "Mongolia", timezone: "Asia/Ulaanbaatar", lat: 47.8864, lng: 106.9057, flag: "🇲🇳", description: "The coldest capital city, deep nomadic steppes heritage." },
  { id: "104", name: "Pyongyang", country: "North Korea", timezone: "Asia/Pyongyang", lat: 39.0392, lng: 125.7625, flag: "🇰🇵", description: "Capital of North Korea, marked by monumental administrative squares." },
  { id: "105", name: "Yangon", country: "Myanmar", timezone: "Asia/Yangon", lat: 16.8661, lng: 96.1951, flag: "🇲🇲", description: "Glimmering Shwedagon Pagoda, lush parks, and lakes." },
  { id: "106", name: "Phnom Penh", country: "Cambodia", timezone: "Asia/Phnom_Penh", lat: 11.5564, lng: 104.9282, flag: "🇰🇭", description: "French colonial mansions on the Mekong River banks." },
  { id: "107", name: "Vientiane", country: "Laos", timezone: "Asia/Vientiane", lat: 17.9757, lng: 102.6331, flag: "🇱🇦", description: "Laidback Buddhist capital tracing the peaceful Mekong river curve." },
  { id: "108", name: "Bandar Seri Begawan", country: "Brunei", timezone: "Asia/Brunei", lat: 4.8903, lng: 114.9404, flag: "🇧🇳", description: "Opulent gilded water villages and grand mosques." },
  { id: "109", name: "Port Moresby", country: "Papua New Guinea", timezone: "Pacific/Port_Moresby", lat: -9.4438, lng: 147.1803, flag: "🇵🇬", description: "Tropical bay capital of the diverse island nation." },
  { id: "110", name: "Antananarivo", country: "Madagascar", timezone: "Indian/Antananarivo", lat: -18.8792, lng: 47.5079, flag: "🇲🇬", description: "Highland capital famed for unique biodiversity and lemurs." },
  { id: "111", name: "Port Louis", country: "Mauritius", timezone: "Indian/Mauritius", lat: -20.1609, lng: 57.5012, flag: "🇲🇺", description: "Charming ocean hub famous for clean beaches and sugar trade." },
  { id: "112", name: "Algiers", country: "Algeria", timezone: "Africa/Algiers", lat: 36.7538, lng: 3.0588, flag: "🇩🇿", description: "White-washed seaside hills overlooking the Mediterranean." },
  { id: "113", name: "Tunis", country: "Tunisia", timezone: "Africa/Tunis", lat: 36.8065, lng: 10.1815, flag: "🇹🇳", description: "Blends ancestral ruins of Carthage and grand French avenues." },
  { id: "114", name: "Tripoli", country: "Libya", timezone: "Africa/Tripoli", lat: 32.8872, lng: 13.1913, flag: "🇱🇾", description: "Historic Mediterranean gateway, the Mermaid of the Sea." },
  { id: "115", name: "Khartoum", country: "Sudan", timezone: "Africa/Khartoum", lat: 15.5007, lng: 32.5599, flag: "🇸🇩", description: "Where the Blue Nile meets the White Nile in stunning silence." },
  { id: "116", name: "Kampala", country: "Uganda", timezone: "Africa/Kampala", lat: 0.3476, lng: 32.5825, flag: "🇺🇬", description: "Green hills next to Lake Victoria, bustling trade hubs." },
  { id: "117", name: "Dar es Salaam", country: "Tanzania", timezone: "Africa/Dar_es_Salaam", lat: -6.7924, lng: 39.2083, flag: "🇹🇿", description: "Swahili coastal seaport with lively fish markets." },
  { id: "118", name: "Luanda", country: "Angola", timezone: "Africa/Luanda", lat: -8.8368, lng: 13.2343, flag: "🇦🇴", description: "Vibrant Atlantic port city driving economic resources." },
  { id: "119", name: "Maputo", country: "Mozambique", timezone: "Africa/Maputo", lat: -25.9692, lng: 32.5732, flag: "🇲🇿", description: "Known for historic acacia trees and Portuguese-style architecture." },
  { id: "120", name: "Windhoek", country: "Namibia", timezone: "Africa/Windhoek", lat: -22.5609, lng: 17.0658, flag: "🇳🇦", description: "Clean highland capital bordering beautiful coastal deserts." },
  { id: "121", name: "Gaborone", country: "Botswana", timezone: "Africa/Gaborone", lat: -24.6282, lng: 25.9231, flag: "🇧🇼", description: "Peaceful hub near the extensive Kalahari Game Reserves." },
  { id: "122", name: "Harare", country: "Zimbabwe", timezone: "Africa/Harare", lat: -17.8252, lng: 31.0530, flag: "🇿🇼", description: "Jacaranda-lined streets, thriving arts, and temperate weather." },
  { id: "123", name: "Lusaka", country: "Zambia", timezone: "Africa/Lusaka", lat: -15.4167, lng: 28.2833, flag: "🇿🇲", description: "Modernizing central African crossroads driving growth." },
  { id: "124", name: "Abidjan", country: "Ivory Coast", timezone: "Africa/Abidjan", lat: 5.3600, lng: -4.0083, flag: "🇨🇮", description: "Sprawling lagoon metropolis, the Paris of West Africa." },
  { id: "125", name: "Nouakchott", country: "Mauritania", timezone: "Africa/Nouakchott", lat: 18.0735, lng: -15.9582, flag: "🇲🇷", description: "Sands of the Sahara meet the rolling Atlantic surf." },
  { id: "126", name: "Praia", country: "Cape Verde", timezone: "Atlantic/Cape_Verde", lat: 14.9330, lng: -23.5133, flag: "🇨🇻", description: "Arid volcanic island capital with rich Creole rhythms." },
  { id: "127", name: "Nuuk", country: "Greenland", timezone: "America/Nuuk", lat: 64.1743, lng: -51.7373, flag: "🇬🇱", description: "The tiny colorful capital bordering vast subzero fjords." },
  { id: "128", name: "Nassau", country: "Bahamas", timezone: "America/Nassau", lat: 25.0479, lng: -77.3554, flag: "🇧🇸", description: "Colorfully styled colonial structures and tropical resort keys." },
  { id: "129", name: "Bridgetown", country: "Barbados", timezone: "America/Barbados", lat: 13.1132, lng: -59.5988, flag: "🇧🇧", description: "Pristine Caribbean sugar sands and historic garrison." },
  { id: "130", name: "Havana", country: "Cuba", timezone: "America/Havana", lat: 23.1136, lng: -82.3666, flag: "🇨🇺", description: "Vintage Spanish palaces, pastel auto-classics, and salsa." },
  { id: "131", name: "Santo Domingo", country: "Dominican Republic", timezone: "America/Santo_Domingo", lat: 18.4861, lng: -69.9312, flag: "🇩🇴", description: "The oldest European settlement in the Americas." },
  { id: "132", name: "Port-au-Prince", country: "Haiti", timezone: "America/Port-au-Prince", lat: 18.5392, lng: -72.3350, flag: "🇭🇹", description: "Sits on a splendid natural Caribbean harbor." },
  { id: "133", name: "Tegucigalpa", country: "Honduras", timezone: "America/Tegucigalpa", lat: 14.0723, lng: -87.1921, flag: "🇭🇳", description: "Colonial pine-forested valley center under mountain slopes." },
  { id: "134", name: "Guatemala City", country: "Guatemala", timezone: "America/Guatemala", lat: 14.6349, lng: -90.5069, flag: "🇬🇹", description: "Mountainous capital of the ancient Maya civilization." },
  { id: "135", name: "San Salvador", country: "El Salvador", timezone: "America/El_Salvador", lat: 13.6929, lng: -89.2182, flag: "🇸🇻", description: "Vibrant volcanic capital driving digital future horizons." },
  { id: "136", name: "Managua", country: "Nicaragua", timezone: "America/Managua", lat: 12.1150, lng: -86.2362, flag: "🇳🇮", description: "Sprawls on the shores of the massive Lake Managua." },
  { id: "137", name: "Port of Spain", country: "Trinidad and Tobago", timezone: "America/Port_of_Spain", lat: 10.6549, lng: -61.5019, flag: "🇹🇹", description: "Famous for massive world-class carnivals and steelpan music." },
  { id: "138", name: "George Town", country: "Cayman Islands", timezone: "America/Cayman", lat: 19.2869, lng: -81.3674, flag: "🇰🇾", description: "Beautiful marine reef diving and premier financial banking." },
  { id: "139", name: "Hamilton", country: "Bermuda", timezone: "Atlantic/Bermuda", lat: 32.2949, lng: -64.7830, flag: "🇧🇲", description: "Charming pink sandy beaches and pastel houses." },
  { id: "140", name: "San Juan", country: "Puerto Rico", timezone: "America/Puerto_Rico", lat: 18.4655, lng: -66.1180, flag: "🇵🇷", description: "Fabulous historical fortresses and blue cobblestones." },
  { id: "141", name: "Georgetown", country: "Guyana", timezone: "America/Guyana", lat: 6.8013, lng: -58.1551, flag: "🇬🇾", description: "Wooden Victorian architecture and pristine tropical rainforests." },
  { id: "142", name: "Paramaribo", country: "Suriname", timezone: "America/Paramaribo", lat: 5.8520, lng: -55.2038, flag: "🇸🇷", description: "Fascinating Dutch-Creole wooden city on the river." },
  { id: "143", name: "Manaus", country: "Brazil", timezone: "America/Manaus", lat: -3.1190, lng: -60.0217, flag: "🇧🇷", description: "Amazon forest metropolis featuring a world-famous Opera house." },
  { id: "144", name: "Galapagos", country: "Ecuador", timezone: "Pacific/Galapagos", lat: -0.9027, lng: -90.9576, flag: "🇪🇨", description: "Pristine Darwinian volcanic wildlife islands out in the Pacific." },
  { id: "145", name: "Easter Island", country: "Chile", timezone: "Pacific/Easter", lat: -27.1127, lng: -109.3497, flag: "🇨🇱", description: "Isolated volcanic island famed for giant Moai stone guardians." },
  { id: "146", name: "Stanley", country: "Falkland Islands", timezone: "Atlantic/Stanley", lat: -51.6912, lng: -57.8528, flag: "🇫🇰", description: "Subantarctic sheep ranching and rich penguin reserves." },
];

export function getLocalOffsetDiff(tzName: string): { hours: number; minutes: number; sign: string; text: string } {
  try {
    const d = new Date();
    // Get local time info
    const localStr = d.toLocaleString("en-US", { timeZoneName: "short" });
    
    // Get target time info
    const targetFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: tzName,
      hour: "numeric",
      hour12: false,
      minute: "2-digit"
    });
    
    // We can compute direct offset by difference in timestamps
    const utcTime = d.getTime() + (d.getTimezoneOffset() * 60000);
    
    // Create formatter that lets us calculate the local-to-target time difference in minutes
    // Actually, a simpler way is checking native offset:
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: tzName,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false
    });
    const parts = formatter.formatToParts(d);
    
    const py = parseInt(parts.find(p => p.type === 'year')!.value);
    const pm = parseInt(parts.find(p => p.type === 'month')!.value) - 1;
    const pd = parseInt(parts.find(p => p.type === 'day')!.value);
    const ph = parseInt(parts.find(p => p.type === 'hour')!.value);
    const pMin = parseInt(parts.find(p => p.type === 'minute')!.value);
    const pSec = parseInt(parts.find(p => p.type === 'second')!.value);
    
    const tzDate = Date.UTC(py, pm, pd, ph === 24 ? 0 : ph, pMin, pSec);
    const localDate = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds());
    
    // difference in milliseconds from browser local time
    const diffMs = tzDate - localDate;
    const totalDiffMinutes = Math.round(diffMs / 60000);
    const hours = Math.floor(Math.abs(totalDiffMinutes) / 60);
    const minutes = Math.abs(totalDiffMinutes) % 60;
    const sign = totalDiffMinutes >= 0 ? "+" : "-";
    
    const text = `${sign}${hours}h${minutes > 0 ? ` ${minutes}m` : ""}`;
    return { hours, minutes, sign, text };
  } catch (e) {
    return { hours: 0, minutes: 0, sign: "+", text: "+0h" };
  }
}

export function getUTCOffset(tzName: string): { totalMinutes: number; formatted: string } {
  try {
    const d = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: tzName,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false
    });
    const parts = formatter.formatToParts(d);
    
    const py = parseInt(parts.find(p => p.type === 'year')!.value);
    const pm = parseInt(parts.find(p => p.type === 'month')!.value) - 1;
    const pd = parseInt(parts.find(p => p.type === 'day')!.value);
    const ph = parseInt(parts.find(p => p.type === 'hour')!.value);
    const pMin = parseInt(parts.find(p => p.type === 'minute')!.value);
    
    const tzDate = Date.UTC(py, pm, pd, ph === 24 ? 0 : ph, pMin);
    const utcDate = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes());
    
    const diffMs = tzDate - utcDate;
    const totalMinutes = Math.round(diffMs / 60000);
    
    const hours = Math.floor(Math.abs(totalMinutes) / 60);
    const minutes = Math.abs(totalMinutes) % 60;
    const sign = totalMinutes >= 0 ? "+" : "-";
    
    const formatted = `UTC${sign}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    return { totalMinutes, formatted };
  } catch (e) {
    return { totalMinutes: 0, formatted: "UTC+00:00" };
  }
}

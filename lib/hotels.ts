// Hotels listed on /noida-hotels ("We Serve > Noida Hotels" in the header).
//
// A selection of well-known hotels in the areas Brikon covers, NOT a client list.
// Set `served: true` only on a hotel Brikon has really worked at: it then gets a "Served by Brikon" badge.
import type { FacilityGroup } from "@/lib/facilities";

export const HOTELS_PATH = "/noida-hotels";

export const HOTEL_GROUPS: FacilityGroup[] = [
  {
    id: "noida",
    title: "Leading hotels in Noida",
    text: "Upscale hotels from Sector 18 to the Sector 62 IT belt and the Noida Expressway.",
    items: [
      { name: "Radisson Blu MBD Hotel", img: "hotel-exterior", type: "5-star hotel", address: "L-2, Pocket J, Sector 18, Noida", rooms: 127 },
      { name: "Radisson Hotel Noida", img: "hotel-pool", type: "5-star hotel", address: "Plot 2, C Block, Kamal Marg, Sector 55, Noida", rooms: 88 },
      { name: "Sandal Suites by Lemon Tree Hotels", img: "hotel-suite", type: "All-suite hotel", address: "Assotech Business Cresterra, Plot 22, Sector 135, Noida", rooms: 195 },
      { name: "Fortune Sector 27", img: "hotel-restaurant", type: "Upscale hotel", address: "Block I, Plot 1A, Sector 27, Noida", rooms: 42 },
      { name: "Mosaic Original", img: "hotel-lounge", type: "4-star hotel", address: "C-1, Sector 18, Noida" },
      { name: "Regenta Central Noida", img: "hotel-banquet", type: "4-star hotel", address: "Dadri Main Road, Baraula, Sector 49, Noida", rooms: 80 },
      { name: "Park Ascent", img: "hotel-room", type: "4-star hotel", address: "Plot 126, Noida-Khoda Road, Sector 62, Noida", rooms: 72 },
      { name: "Savoy Suites", img: "hotel-suite", type: "All-suite hotel", address: "A-79A, Metro Station Road, Sector 16, Noida", rooms: 44 },
      { name: "IRA by Orchid", img: "hotel-city", type: "4-star hotel", address: "Plot 133, Khora Road, Sector 62, Noida", rooms: 34 },
    ],
  },
  {
    id: "business",
    title: "Business hotels in Noida",
    text: "Branded hotels close to the metro, offices and tech parks.",
    items: [
      { name: "Ginger Noida, City Center", img: "hotel-room", type: "Business hotel", address: "Plot 45/1A, Block H, Sector 63, Noida", rooms: 96 },
      { name: "Ginger Noida, Sector 63", img: "hotel-lounge", type: "Business hotel", address: "Plot 46/1A, Block H, Sector 63, Noida", rooms: 83 },
      { name: "Ginger Noida, Sector 133", img: "hotel-city", type: "Business hotel", address: "Plot C1-D1, Sector 133, Noida", rooms: 111 },
      { name: "Lemon Tree Hotel", img: "hotel-restaurant", type: "Business hotel", address: "Plot B-40B, Block B, Sector 1, Noida" },
      { name: "Bloom Hotel, Sector 62", img: "hotel-city", type: "Business hotel", address: "C-30/4, C Block, Sector 62, Noida" },
      { name: "Clarks Inn Cytrus", img: "hotel-room", type: "Business hotel", address: "31-M, Main Road, Mamura, Sector 66, Noida" },
    ],
  },
  {
    id: "greater-noida",
    title: "Greater Noida hotels",
    text: "Resorts and convention hotels around Pari Chowk, the Expo Mart and Gaur City.",
    items: [
      { name: "Jaypee Greens Golf & Spa Resort", img: "hotel-resort", type: "Golf resort", address: "G Block, Surajpur Kasna Road, Greater Noida", rooms: 170 },
      { name: "Crowne Plaza Greater Noida", img: "hotel-exterior", type: "5-star hotel", address: "Surajpur, Greater Noida" },
      { name: "Radisson Blu Hotel Greater Noida", img: "hotel-banquet", type: "5-star hotel", address: "Surajpur Site 4, Greater Noida" },
      { name: "The Gaurs Sarovar Premiere", img: "hotel-pool", type: "Upscale hotel", address: "Gaur City, Greater Noida West" },
      { name: "ExpoInn Suites & Convention", img: "hotel-lounge", type: "Convention hotel", address: "India Expo Mart, Greater Noida" },
      { name: "Pride Premier", img: "hotel-suite", type: "Upscale hotel", address: "Knowledge Park 3, Greater Noida" },
    ],
  },
  {
    id: "nearby",
    title: "Just across the Noida border",
    text: "Large hotels in East Delhi and Kaushambi, minutes from Noida.",
    items: [
      { name: "The Leela Ambience Convention Hotel", img: "hotel-banquet", type: "Luxury convention hotel", address: "East Delhi" },
      { name: "Crowne Plaza Mayur Vihar", img: "hotel-exterior", type: "5-star hotel", address: "13B, Mayur Vihar, New Delhi" },
      { name: "Radisson Blu Kaushambi", img: "hotel-restaurant", type: "5-star hotel", address: "Kaushambi, Ghaziabad" },
    ],
  },
];

// Housing societies listed on /noida-societies ("We Serve > Noida Societies" in the header).
//
// A selection of well-known, already occupied societies in the areas Brikon covers, NOT a client list.
// Set `served: true` only on a society Brikon has really worked in: it then gets a "Served by Brikon" badge.
import type { FacilityGroup } from "@/lib/facilities";

export const SOCIETIES_PATH = "/noida-societies";

export const SOCIETY_GROUPS: FacilityGroup[] = [
  {
    id: "central-noida",
    title: "Central Noida societies",
    text: "Established societies around Sectors 21 to 61.",
    items: [
      { name: "ATS Greens", img: "society-garden", type: "Apartment society", address: "Sector 50, Noida" },
      { name: "Mahagun Maestro", img: "society-towers", type: "Apartment society", address: "Sector 50, Noida" },
      { name: "Purvanchal Silver Estate", img: "society-living", type: "Apartment society", address: "Sector 50, Noida" },
      { name: "Kendriya Vihar", img: "society-lowrise", type: "Cooperative housing", address: "Sector 51, Noida" },
      { name: "Prateek Fedora", img: "society-facade", type: "Apartment society", address: "Sector 61, Noida" },
      { name: "Jal Vayu Vihar", img: "society-gate", type: "Defence housing", address: "Sectors 21 and 25, Noida" },
    ],
  },
  {
    id: "sectors-75-121",
    title: "Sectors 75 to 79 and 121",
    text: "High-rise societies along the Aqua Line metro and nearby sectors.",
    items: [
      { name: "Mahagun Moderne", img: "society-clubhouse", type: "High-rise society", address: "Sector 78, Noida" },
      { name: "The Hyde Park", img: "society-dusk", type: "High-rise society", address: "Sector 78, Noida" },
      { name: "JM Orchid", img: "society-lobby", type: "High-rise society", address: "Sector 76, Noida" },
      { name: "ABA Ivy County", img: "society-facade", type: "High-rise society", address: "Sector 75, Noida" },
      { name: "Gaur Sportswood", img: "society-garden", type: "High-rise society", address: "Sector 79, Noida" },
      { name: "ABA Cleo County", img: "society-towers", type: "High-rise society", address: "Sector 121, Noida" },
    ],
  },
  {
    id: "expressway",
    title: "Noida Expressway societies",
    text: "Premium societies from Sector 93A to Sector 150.",
    items: [
      { name: "ATS Greens Village", img: "society-garden", type: "Apartment society", address: "Sector 93A, Noida" },
      { name: "Eldeco Utopia", img: "society-gate", type: "Apartment society", address: "Sector 93A, Noida" },
      { name: "Grand Omaxe", img: "society-dusk", type: "High-rise society", address: "Sector 93B, Noida" },
      { name: "Lotus Boulevard", img: "society-towers", type: "High-rise society", address: "Sector 100, Noida" },
      { name: "Parx Laureate", img: "society-living", type: "Luxury society", address: "Sector 108, Noida" },
      { name: "Paras Tierea", img: "society-facade", type: "High-rise society", address: "Sector 137, Noida" },
      { name: "Gulshan Vivante", img: "society-lobby", type: "High-rise society", address: "Sector 137, Noida" },
      { name: "ATS Pristine", img: "society-dusk", type: "Luxury society", address: "Sector 150, Noida" },
      { name: "Tata Eureka Park", img: "society-clubhouse", type: "High-rise society", address: "Sector 150, Noida" },
    ],
  },
  {
    id: "greater-noida",
    title: "Greater Noida societies",
    text: "Large societies in Greater Noida and Noida Extension.",
    items: [
      { name: "Gaur City 2, 14th Avenue", img: "society-towers", type: "High-rise society", address: "Greater Noida West" },
      { name: "Ace Aspire", img: "society-clubhouse", type: "High-rise society", address: "Greater Noida West" },
      { name: "ABA Cherry County", img: "society-facade", type: "High-rise society", address: "Greater Noida West" },
      { name: "Purvanchal Royal City", img: "society-dusk", type: "Apartment society", address: "Sector Chi 5, Greater Noida" },
      { name: "ATS Greens Paradiso", img: "society-garden", type: "Apartment society", address: "Sector Chi 4, Greater Noida" },
      { name: "Omaxe NRI Residency", img: "society-gate", type: "Apartment society", address: "Sector Omega 2, Greater Noida" },
    ],
  },
];

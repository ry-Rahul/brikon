// Office buildings listed on /noida-corporate-offices ("We Serve > Noida Corporate Offices" in the header).
//
// A selection of well-known buildings in the areas Brikon covers, NOT a client list.
// Set `served: true` only on a building Brikon has really worked at: it then gets a "Served by Brikon" badge.
import type { FacilityGroup } from "@/lib/facilities";

export const OFFICES_PATH = "/noida-corporate-offices";

export const OFFICE_GROUPS: FacilityGroup[] = [
  {
    id: "central-noida",
    title: "Central Noida & Film City",
    text: "Corporate towers near the DND Flyway, Sector 18 and Film City.",
    items: [
      { name: "Max Towers", img: "office-tower", type: "Corporate tower", address: "Plot C-001/A/1, Sector 16B, Noida", size: "3.58 lakh sq ft" },
      { name: "World Trade Tower", img: "office-lobby", type: "Corporate tower", address: "Plot C-1, DND Road, Sector 16, Noida" },
      { name: "KP Towers", img: "office-floor", type: "Corporate tower", address: "Plot C-001/B, Sector 16B, Noida", size: "6 lakh sq ft" },
      { name: "Berger Tower", img: "office-boardroom", type: "Corporate tower", address: "Plot C-001/A2, Sector 16B, Noida", size: "4.69 lakh sq ft" },
      { name: "Wave One", img: "office-towers-dusk", type: "Offices & retail", address: "Plot L-2A, Pocket G, Sector 18, Noida", size: "20 lakh sq ft" },
      { name: "Express Trade Tower 1", img: "office-atrium", type: "Corporate park", address: "Plot 15 & 16, Film City, Sector 16A, Noida", size: "2.86 lakh sq ft" },
    ],
  },
  {
    id: "expressway",
    title: "Noida Expressway",
    text: "Business parks and IT campuses from Sector 98 to Sector 144.",
    items: [
      { name: "Skymark One", img: "office-towers-dusk", type: "Corporate tower", address: "Plot H-10, Sector 98, Noida", size: "9.1 lakh sq ft" },
      { name: "Windsor IT Park", img: "office-floor", type: "IT park", address: "Plot A-1, Sector 125, Noida", size: "2.72 lakh sq ft" },
      { name: "Max Square", img: "office-tower", type: "Corporate park", address: "Plot C3-C, Sector 129, Noida", size: "6.8 lakh sq ft" },
      { name: "Express Trade Tower 2", img: "office-lobby", type: "IT & corporate park", address: "Plot B-36, Sector 132, Noida", size: "7 lakh sq ft" },
      { name: "Candor TechSpace N2", img: "office-campus", type: "IT park", address: "Plot 20 & 21, Sector 135, Noida", size: "39 lakh sq ft" },
      { name: "Assotech Business Cresterra", img: "office-atrium", type: "IT business park", address: "Plot 22, Sector 135, Noida", size: "20 lakh sq ft" },
      { name: "Advant Navis Business Park", img: "office-towers-dusk", type: "IT business park", address: "Plot 7, Sector 142, Noida" },
      { name: "DLF TechPark Noida", img: "office-tower", type: "IT campus", address: "Plot 1, Sector 143A, Noida", size: "12 lakh sq ft" },
      { name: "Embassy Oxygen Business Park", img: "office-campus", type: "IT park", address: "Plot 7, Sector 144, Noida", size: "33 lakh sq ft" },
    ],
  },
  {
    id: "sector-62",
    title: "Sector 62 IT hub",
    text: "Large IT parks close to Electronic City metro and NH-24.",
    items: [
      { name: "Candor TechSpace N1", img: "office-campus", type: "IT park", address: "Sector 62, Noida", size: "20 lakh sq ft" },
      { name: "Embassy Galaxy Business Park", img: "office-floor", type: "IT park", address: "Plot A-44 & 45, Sector 62, Noida", size: "14 lakh sq ft" },
      { name: "Logix Cyber Park", img: "office-lobby", type: "IT park", address: "Plot C-28 & 29, Sector 62, Noida", size: "12 lakh sq ft" },
      { name: "Green Boulevard", img: "office-atrium", type: "IT park", address: "Plot B-9/A, Sector 62, Noida", size: "9.52 lakh sq ft" },
      { name: "Stellar IT Park", img: "office-boardroom", type: "IT park", address: "Plot C-25, Sector 62, Noida", size: "4.12 lakh sq ft" },
      { name: "The Corenthum", img: "office-tower", type: "IT complex", address: "Plot A-41, Sector 62, Noida" },
    ],
  },
  {
    id: "headquarters",
    title: "Company campuses & headquarters",
    text: "Offices built for a single company, public-sector body or media group.",
    items: [
      { name: "HCLTech Campus", img: "office-campus", type: "IT headquarters", address: "Plot 3A, Sector 126, Noida" },
      { name: "Adobe India", img: "office-boardroom", type: "Technology campus", address: "Plot 5, Block A, Sector 132, Noida" },
      { name: "Infosys Noida Campus", img: "office-floor", type: "IT campus", address: "Block B, Sector 132, Noida" },
      { name: "GAIL Jubilee Tower", img: "office-headquarters", type: "Public-sector office", address: "Plot B-35 & 36, Sector 1, Noida" },
      { name: "India Today Mediaplex", img: "office-studio", type: "Media headquarters", address: "Plot FC-8, Film City, Sector 16A, Noida" },
      { name: "NTPC Engineering Office Complex", img: "office-headquarters", type: "Public-sector office", address: "Plot A-8A, Sector 24, Noida" },
    ],
  },
];

// Hospitals listed on /noida-hospitals ("We Serve > Noida Hospitals" in the header).
//
// A selection of well-known hospitals in the areas Brikon covers, NOT a client list.
// Set `served: true` only on a hospital Brikon has really worked at: it then gets a "Served by Brikon" badge.
// No phone numbers here on purpose: this is not a page to find medical help from.
import type { FacilityGroup } from "@/lib/facilities";

export const HOSPITALS_PATH = "/noida-hospitals";

export const HOSPITAL_GROUPS: FacilityGroup[] = [
  {
    id: "private",
    title: "Major private hospitals in Noida",
    text: "Large multi-speciality hospitals across the city and the Noida Expressway.",
    items: [
      { name: "Max Super Speciality Hospital", img: "hospital-building", type: "Super-speciality hospital", address: "Sector 128, Noida (formerly Jaypee Hospital)", beds: "500+" },
      { name: "Fortis Hospital", img: "hospital-reception", type: "Super-speciality hospital", address: "B-22, Sector 62, Noida", beds: "400+" },
      { name: "Medanta Hospital", img: "hospital-theatre", type: "Super-speciality hospital", address: "Block F, Sector 50, Noida", beds: "300" },
      { name: "Felix Hospital", img: "hospital-corridor", type: "Multi-speciality hospital", address: "NH-1, Sector 137, Noida Expressway", beds: "400+" },
      { name: "Metro Hospitals & Heart Institute", img: "hospital-room", type: "Heart & multi-speciality", address: "L-94, Sector 11 and X-1, Sector 12, Noida", beds: "394 across both sites" },
      { name: "Kailash Hospital & Heart Institute", img: "hospital-ward", type: "Heart & multi-speciality", address: "H-33, Sector 27, Noida", beds: "325+" },
      { name: "Kailash Hospital & Neuro Institute", img: "hospital-theatre", type: "Neuro & multi-speciality", address: "NH-1, Sector 71, Noida", beds: "300" },
      { name: "Yatharth Super Speciality Hospital", img: "hospital-building", type: "Super-speciality hospital", address: "NH-01, Sector 110, Noida" },
      { name: "Apollo Hospitals", img: "hospital-reception", type: "Multi-speciality hospital", address: "E-2, Sector 26, Noida" },
    ],
  },
  {
    id: "government",
    title: "Government hospitals",
    text: "The main public hospitals serving Noida.",
    items: [
      { name: "District Combined Hospital", img: "hospital-government", type: "District hospital", address: "Sector 39, Noida", beds: "240+" },
      { name: "Post Graduate Institute of Child Health", img: "hospital-children", type: "Children's teaching hospital", address: "A Block, Sector 30, Noida", beds: "240" },
      { name: "ESIC Model Hospital & Medical College", img: "hospital-ward", type: "ESIC hospital", address: "A-3, Tulsi Marg, Sector 24, Noida", beds: "350" },
    ],
  },
  {
    id: "speciality",
    title: "Maternity & eye hospitals",
    text: "Well-known speciality hospitals in the city.",
    items: [
      { name: "Cloudnine Hospital", img: "hospital-room", type: "Maternity & children", address: "C-9, Hoshiarpur, Sector 51, Noida" },
      { name: "Motherhood Hospital", img: "hospital-children", type: "Maternity & children", address: "B-206A, Sector 48, Noida" },
      { name: "ICARE Eye Hospital", img: "hospital-eye", type: "Eye hospital", address: "E-3A, Sector 26, Noida" },
    ],
  },
  {
    id: "greater-noida",
    title: "Greater Noida hospitals",
    text: "Teaching and multi-speciality hospitals in Greater Noida and Noida Extension.",
    items: [
      { name: "Government Institute of Medical Sciences", img: "hospital-government", type: "Government teaching hospital", address: "Greater Noida" },
      { name: "Sharda Hospital", img: "hospital-corridor", type: "Medical college hospital", address: "Plot 32 & 34, Knowledge Park III, Greater Noida" },
      { name: "Yatharth Hospital, Greater Noida", img: "hospital-building", type: "Super-speciality hospital", address: "Sector Omega 1, Greater Noida", beds: "400" },
      { name: "Kailash Hospital, Greater Noida", img: "hospital-reception", type: "Multi-speciality hospital", address: "Plot 23, Knowledge Park I, Greater Noida", beds: "250" },
      { name: "Fortis Hospital, Greater Noida", img: "hospital-theatre", type: "Multi-speciality hospital", address: "Site IV, Surajpur Industrial Area, Greater Noida" },
      { name: "Yatharth Hospital, Noida Extension", img: "hospital-ward", type: "Super-speciality hospital", address: "HO-01, Sector 1, Greater Noida West" },
    ],
  },
];

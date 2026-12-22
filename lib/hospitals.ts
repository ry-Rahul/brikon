// Hospitals listed on /noida-hospitals ("We Serve > Hospitals" in the header), each with its own page at
// /noida-hospitals/<slug>.
//
// A selection of well-known hospitals in the areas Brikon covers, NOT a client list.
// Set `served: true` only on a hospital Brikon has really worked at: it then gets a "Served by Brikon" badge.
// No phone numbers here on purpose: this is not a page to find medical help from.
// Facts come from the hospitals' own sites and news reports (checked Dec 2026); see PlaceInfo.
import { withPages } from "@/lib/facilities";

export const HOSPITALS_PATH = "/noida-hospitals";

export const HOSPITAL_GROUPS = withPages(HOSPITALS_PATH, [
  {
    id: "private",
    title: "Major private hospitals in Noida",
    text: "Large multi-speciality hospitals across the city and the Noida Expressway.",
    items: [
      {
        name: "Max Super Speciality Hospital",
        img: "hospital-building",
        type: "Super-speciality hospital",
        address: "Sector 128, Noida (formerly Jaypee Hospital)",
        beds: "500+",
        about:
          "This was Jaypee Hospital until Max Healthcare took a controlling stake in Jaypee Healthcare in 2024 and renamed it. It is one of Noida's largest hospitals, with about 500 beds and plans to grow to around 1,200.",
        facts: [["Run by", "Max Healthcare"], ["Earlier name", "Jaypee Hospital"]],
      },
      {
        name: "Fortis Hospital",
        img: "hospital-reception",
        type: "Super-speciality hospital",
        address: "B-22, Sector 62, Noida",
        beds: "400+",
        about:
          "Fortis Noida has served the city since 2004. It has grown to 400+ beds, with about 18 operating theatres and more than 140 ICU beds, and is well known for heart care and transplants.",
        facts: [["Run by", "Fortis Healthcare"], ["Opened", "2004"]],
      },
      {
        name: "Medanta Hospital",
        img: "hospital-theatre",
        type: "Super-speciality hospital",
        address: "Block F, Sector 50, Noida",
        beds: "300, planned 550",
        about:
          "Medanta's Noida hospital started work in September 2025 and was formally opened that November. It opened with about 300 beds, more than 100 of them for critical care, and will grow to 550 beds. It has direct metro access.",
        facts: [["Run by", "Medanta (Global Health)"], ["Opened", "2025"], ["Close to", "Sector 50 metro station"]],
      },
      {
        name: "Felix Hospital",
        img: "hospital-corridor",
        type: "Multi-speciality hospital",
        address: "NH-1, Sector 137, Noida Expressway",
        beds: "200 to 400",
        about:
          "Felix Hospital was founded in 2015 by Dr Rashmi Gupta and serves the fast-growing Noida Expressway sectors. It is NABH accredited and has been expanding its bed count.",
        facts: [["Opened", "2015"], ["Accreditation", "NABH and NABL"]],
      },
      {
        name: "Metro Hospitals & Heart Institute",
        img: "hospital-room",
        type: "Heart & multi-speciality",
        address: "L-94, Sector 11 and X-1, Sector 12, Noida",
        beds: "394 across both sites",
        about:
          "Metro Hospitals was founded in Noida in 1997 by Dr Purshotam Lal, a pioneer of interventional cardiology in India. It started as a heart hospital and added a multi-speciality hospital next door in 1998.",
        facts: [["Founded by", "Dr Purshotam Lal"], ["Opened", "1997"]],
      },
      {
        name: "Kailash Hospital & Heart Institute",
        img: "hospital-ward",
        type: "Heart & multi-speciality",
        address: "H-33, Sector 27, Noida",
        beds: "325+",
        about:
          "This is the flagship of the Kailash Group of Hospitals, which began as a small Noida clinic in 1986, founded by Dr Mahesh Sharma. The Sector 27 hospital has about 325 beds.",
        facts: [["Group", "Kailash Healthcare (founded 1986)"]],
      },
      {
        name: "Kailash Hospital & Neuro Institute",
        img: "hospital-theatre",
        type: "Neuro & multi-speciality",
        address: "NH-1, Sector 71, Noida",
        beds: "300",
        about:
          "Kailash Group's Sector 71 hospital focuses on brain and spine care alongside general specialities, and has about 300 beds.",
        facts: [["Group", "Kailash Healthcare"]],
      },
      {
        name: "Yatharth Super Speciality Hospital",
        img: "hospital-building",
        type: "Super-speciality hospital",
        address: "NH-01, Sector 110, Noida",
        beds: "About 300",
        about:
          "Yatharth's Sector 110 hospital was its first, started by Dr Kapil Tyagi in 2010. It has about 300 beds, including around 60 critical-care beds, and has been NABH accredited since 2017.",
        facts: [["Group", "Yatharth Hospitals"], ["Opened", "Around 2010"]],
      },
      {
        name: "Apollo Hospitals",
        img: "hospital-reception",
        type: "Multi-speciality hospital",
        address: "E-2, Sector 26, Noida",
        about:
          "Apollo's Noida hospital in Sector 26 brings the Apollo group's multi-speciality care to central Noida, close to Sector 18.",
        facts: [["Group", "Apollo Hospitals"]],
      },
    ],
  },
  {
    id: "government",
    title: "Government hospitals",
    text: "The main public hospitals serving Noida.",
    items: [
      {
        name: "District Combined Hospital",
        img: "hospital-government",
        type: "District hospital",
        address: "Sector 39, Noida",
        beds: "240+",
        about:
          "The District Combined Hospital in Sector 39 is Gautam Buddh Nagar's main government district hospital, with about 240 beds. Its campus also housed a large COVID-19 facility in 2020.",
        facts: [["Run by", "Uttar Pradesh government"]],
      },
      {
        name: "Post Graduate Institute of Child Health",
        img: "hospital-children",
        type: "Children's teaching hospital",
        address: "A Block, Sector 30, Noida",
        beds: "240",
        about:
          "PGICH, earlier the Super Speciality Paediatric Hospital and Post Graduate Teaching Institute, is the district's first government hospital for children. Its OPD opened in 2013, and it now also trains doctors in children's specialities.",
        facts: [["Run by", "Uttar Pradesh government"], ["OPD opened", "2013"]],
      },
      {
        name: "ESIC Model Hospital & Medical College",
        img: "hospital-ward",
        type: "ESIC hospital",
        address: "A-3, Tulsi Marg, Sector 24, Noida",
        beds: "350",
        about:
          "The ESIC Model Hospital in Sector 24 treats workers insured under the Employees' State Insurance scheme and their families. It has about 350 beds and also runs a medical college.",
        facts: [["Run by", "Employees' State Insurance Corporation"]],
      },
    ],
  },
  {
    id: "speciality",
    title: "Maternity & eye hospitals",
    text: "Well-known speciality hospitals in the city.",
    items: [
      {
        name: "Cloudnine Hospital",
        img: "hospital-room",
        type: "Maternity & children",
        address: "C-9, Hoshiarpur, Sector 51, Noida",
        about:
          "Cloudnine opened in Sector 51 in September 2018 as Noida's first hospital dedicated to women and children. It is part of the Cloudnine chain of maternity and children's hospitals.",
        facts: [["Group", "Cloudnine"], ["Opened", "2018"]],
      },
      {
        name: "Motherhood Hospital",
        img: "hospital-children",
        type: "Maternity & children",
        address: "B-206A, Sector 48, Noida",
        about:
          "Motherhood's Noida hospital, near Tulip Mall in Sector 48, offers pregnancy, birth and children's care as part of the Motherhood chain.",
        facts: [["Group", "Motherhood Hospitals"]],
      },
      {
        name: "ICARE Eye Hospital",
        img: "hospital-eye",
        type: "Eye hospital",
        address: "E-3A, Sector 26, Noida",
        beds: "100",
        about:
          "ICARE, set up in 1993, is one of Delhi NCR's oldest and largest eye hospitals. It is NABH accredited, run by the Ishwar Charitable Trust, and has trained eye doctors since 2003.",
        facts: [["Opened", "1993"], ["Accreditation", "NABH"]],
      },
    ],
  },
  {
    id: "greater-noida",
    title: "Greater Noida hospitals",
    text: "Teaching and multi-speciality hospitals in Greater Noida and Noida Extension.",
    items: [
      {
        name: "Government Institute of Medical Sciences",
        img: "hospital-government",
        type: "Government teaching hospital",
        address: "Kasna, Greater Noida",
        beds: "About 500",
        about:
          "GIMS was set up by the Uttar Pradesh government in February 2016 as an autonomous medical institute. Its hospital has about 500 beds, and it has taught MBBS since 2019.",
        facts: [["Run by", "Uttar Pradesh government"], ["Founded", "2016"]],
      },
      {
        name: "Sharda Hospital",
        img: "hospital-corridor",
        type: "Medical college hospital",
        address: "Plot 32 & 34, Knowledge Park III, Greater Noida",
        beds: "900+",
        about:
          "Sharda Hospital is the teaching hospital of Sharda University's School of Medical Sciences and Research, open since the mid-2000s. It is one of the biggest hospitals in the area, with 900+ beds.",
        facts: [["Run by", "Sharda University"]],
      },
      {
        name: "Yatharth Hospital, Greater Noida",
        img: "hospital-building",
        type: "Super-speciality hospital",
        address: "Plot 32, Sector Omega 1, Greater Noida",
        beds: "400",
        about:
          "Yatharth's Greater Noida hospital has about 400 beds, including over 100 critical-care beds and nine operating theatres.",
        facts: [["Group", "Yatharth Hospitals"]],
      },
      {
        name: "Kailash Hospital, Greater Noida",
        img: "hospital-reception",
        type: "Multi-speciality hospital",
        address: "Plot 23, Knowledge Park I, Greater Noida",
        beds: "250",
        about: "The Kailash Group's Greater Noida hospital in Knowledge Park I has about 250 beds and serves Greater Noida's sectors and villages.",
        facts: [["Group", "Kailash Healthcare"]],
      },
      {
        name: "Fortis Hospital, Greater Noida",
        img: "hospital-theatre",
        type: "Multi-speciality hospital",
        address: "Site IV, Surajpur Industrial Area, Greater Noida",
        beds: "250",
        about:
          "Fortis launched this hospital in October 2022 as a 200-bed multi-speciality hospital, and has since grown it to about 250 beds. Fortis took it on a long-term lease in 2025.",
        facts: [["Run by", "Fortis Healthcare"], ["Opened", "2022"]],
      },
      {
        name: "Yatharth Hospital, Noida Extension",
        img: "hospital-ward",
        type: "Super-speciality hospital",
        address: "HO-01, Sector 1, Greater Noida West",
        beds: "450",
        about:
          "Yatharth's Noida Extension hospital has about 450 beds, 125 of them for critical care. It says it was the first hospital in Uttar Pradesh to earn JCI accreditation.",
        facts: [["Group", "Yatharth Hospitals"], ["Accreditation", "JCI"]],
      },
    ],
  },
]);

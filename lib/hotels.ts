// Hotels listed on /noida-hotels ("We Serve > Hotels" in the header), each with its own page at /noida-hotels/<slug>.
//
// A selection of well-known hotels in the areas Brikon covers, NOT a client list.
// Set `served: true` only on a hotel Brikon has really worked at: it then gets a "Served by Brikon" badge.
// Facts come from the hotels' own sites, news reports and booking listings (checked Dec 2026); see PlaceInfo.
import { withPages } from "@/lib/facilities";

export const HOTELS_PATH = "/noida-hotels";

export const HOTEL_GROUPS = withPages(HOTELS_PATH, [
  {
    id: "noida",
    title: "Leading hotels in Noida",
    text: "Upscale hotels from Sector 18 to the Sector 62 IT belt and the Noida Expressway.",
    items: [
      {
        name: "Radisson Blu MBD Hotel",
        img: "hotel-exterior",
        type: "5-star hotel",
        address: "L-2, Pocket J, Sector 18, Noida",
        rooms: 127,
        about:
          "Radisson Blu MBD is one of Noida's longest-running five-star hotels, about 500 m from the Sector 18 metro station. It has an all-day brasserie, a pool, a spa and banquet halls that host weddings, with meeting space for up to about 1,000 guests.",
        facts: [["Brand", "Radisson Blu"], ["Opened", "Around 2003, renovated 2017"], ["Close to", "Sector 18 metro station"]],
      },
      {
        name: "Radisson Hotel Noida",
        img: "hotel-pool",
        type: "5-star hotel",
        address: "Plot 2, C Block, Kamal Marg, Sector 55, Noida",
        rooms: 88,
        about:
          "Radisson Noida in Sector 55 opened in 2008 as Park Plaza Noida and was later relaunched under the Radisson name. It has about 88 rooms, from Deluxe rooms to Executive Suites.",
        facts: [["Brand", "Radisson"], ["Opened", "2008 (as Park Plaza)"]],
      },
      {
        name: "Sandal Suites by Lemon Tree Hotels",
        img: "hotel-suite",
        type: "All-suite hotel",
        address: "Assotech Business Cresterra, Plot 22, Sector 135, Noida",
        rooms: 195,
        about:
          "Sandal Suites opened in June 2017 inside the Assotech Business Cresterra office complex on the Noida Expressway. It was Noida's first upscale serviced-suites hotel and Lemon Tree's first property in the city, with 195 suites built for longer stays.",
        facts: [["Operator", "Lemon Tree Hotels"], ["Opened", "2017"], ["Close to", "Noida Expressway IT parks"]],
      },
      {
        name: "Fortune Sector 27",
        img: "hotel-restaurant",
        type: "Upscale hotel",
        address: "Block I, Plot 1A, Sector 27, Noida",
        rooms: 42,
        about:
          "Fortune Sector 27, earlier called Fortune Inn Grazia, is a member of ITC Hotels' Fortune brand. It is a compact upscale hotel with a rooftop pool, a gym, a sauna and two restaurants, close to Sector 18 and Atta Market.",
        facts: [["Brand", "Fortune (ITC Hotels group)"], ["Close to", "Sector 18 and Atta Market"]],
      },
      {
        name: "Mosaic Original",
        img: "hotel-lounge",
        type: "4-star hotel",
        address: "C-1, Sector 18, Noida",
        rooms: 48,
        about:
          "Mosaic is a boutique hotel of about 48 rooms over eight floors in the heart of Sector 18, Noida's main shopping district. It has its own restaurants and lounge bar, an outdoor pool and a 24-hour gym.",
        facts: [["Close to", "Sector 18 market and metro"]],
      },
      {
        name: "Regenta Central Noida",
        img: "hotel-banquet",
        type: "4-star hotel",
        address: "Dadri Main Road, Baraula, Sector 49, Noida",
        rooms: 80,
        about:
          "Regenta Central Noida is a Royal Orchid Hotels property in Sector 49 with about 80 rooms and suites. It is popular for small weddings and parties, with three indoor banquet halls and an open terrace.",
        facts: [["Operator", "Royal Orchid Hotels"]],
      },
      {
        name: "Park Ascent",
        img: "hotel-room",
        type: "4-star hotel",
        address: "Plot 126, Noida-Khoda Road, Sector 62, Noida",
        rooms: 72,
        about:
          "Park Ascent is a business hotel on Noida-Khoda Road in Sector 62, opposite IIM Lucknow's Noida campus. It has a restaurant called Culinary Court, a coffee shop and a rooftop terrace, and serves the Sector 62 IT and institutional belt.",
        facts: [["Close to", "Sector 62 IT parks and IIM Lucknow's Noida campus"]],
      },
      {
        name: "Savoy Suites",
        img: "hotel-suite",
        type: "All-suite hotel",
        address: "A-79A, Metro Station Road, Sector 16, Noida",
        rooms: 44,
        about:
          "Savoy Suites began in 2002 as some of the first branded serviced apartments in the area. Its 44 suites come with kitchenettes, and the hotel has an indoor pool and a gym, near Film City and Atta Market.",
        facts: [["Opened", "2002"], ["Close to", "Sector 16 metro station and Film City"]],
      },
      {
        name: "IRA by Orchid",
        img: "hotel-city",
        type: "4-star hotel",
        address: "Plot 133, Khora Road, Sector 62, Noida",
        rooms: 34,
        about:
          "IRA by Orchid is one of the newer hotels in Sector 62, opened by Kamat Hotels in 2024. It has Deluxe, Executive and Premium rooms, a restaurant, a bar and a banquet hall.",
        facts: [["Operator", "Kamat Hotels (Orchid Hotels)"], ["Opened", "2024"]],
      },
    ],
  },
  {
    id: "business",
    title: "Business hotels in Noida",
    text: "Branded hotels close to the metro, offices and tech parks.",
    items: [
      {
        name: "Ginger Noida, City Center",
        img: "hotel-room",
        type: "Business hotel",
        address: "Plot 45/1A, Block H, Sector 63, Noida",
        rooms: 96,
        about:
          "This was the Ginger brand's first hotel in Noida, opened in July 2013 in Sector 63. Ginger is run by Roots Corporation, part of the Tata group's IHCL, and the hotel now has about 96 rooms.",
        facts: [["Brand", "Ginger (IHCL, Tata group)"], ["Opened", "2013"]],
      },
      {
        name: "Ginger Noida, Sector 63",
        img: "hotel-lounge",
        type: "Business hotel",
        address: "Plot 46/1A, Block H, Sector 63, Noida",
        rooms: 83,
        about:
          "A second Ginger hotel next door in Block H, Sector 63, Noida's main industrial and IT area. It has simple, modern rooms for business travellers.",
        facts: [["Brand", "Ginger (IHCL, Tata group)"]],
      },
      {
        name: "Ginger Noida, Sector 133",
        img: "hotel-city",
        type: "Business hotel",
        address: "Plot C1-D1, Sector 133, Noida",
        rooms: 111,
        about:
          "IHCL opened this 111-room Ginger in October 2023 inside the Paras One33 complex near the Noida Expressway. It has Luxe and D-Luxe rooms, suites, a Qmin diner and a meeting room.",
        facts: [["Brand", "Ginger (IHCL, Tata group)"], ["Opened", "2023"]],
      },
      {
        name: "Lemon Tree Hotel",
        img: "hotel-restaurant",
        type: "Business hotel",
        address: "Plot B-40B, Block B, Sector 1, Noida",
        rooms: 40,
        about:
          "Lemon Tree Hotel, Noida opened in September 2024 in Sector 1, close to the DND and Sector 15 metro. It has about 40 rooms and suites, and is Lemon Tree's seventh hotel in Uttar Pradesh.",
        facts: [["Brand", "Lemon Tree Hotels"], ["Opened", "2024"]],
      },
      {
        name: "Bloom Hotel, Sector 62",
        img: "hotel-city",
        type: "Business hotel",
        address: "C-30/4, C Block, Sector 62, Noida",
        rooms: 65,
        about:
          "Bloom Hotel in Sector 62 opened around 2022 and has about 65 compact, modern rooms for people visiting the nearby IT parks.",
        facts: [["Brand", "Bloom Hotels"], ["Opened", "Around 2022"]],
      },
      {
        name: "Clarks Inn Cytrus",
        img: "hotel-room",
        type: "Business hotel",
        address: "31-M, Main Road, Mamura, Sector 66, Noida",
        about:
          "Clarks Inn Cytrus is a boutique business hotel on Mamura Main Road in Sector 66, opposite EXL in Sector 64. It has meeting and banquet rooms and a business centre.",
        facts: [["Brand", "Clarks Inn"], ["Close to", "Sectors 62 to 64 offices"]],
      },
    ],
  },
  {
    id: "greater-noida",
    title: "Greater Noida hotels",
    text: "Resorts and convention hotels around Pari Chowk, the Expo Mart and Gaur City.",
    items: [
      {
        name: "Jaypee Greens Golf & Spa Resort",
        img: "hotel-resort",
        type: "Golf resort",
        address: "G Block, Surajpur Kasna Road, Greater Noida",
        rooms: 170,
        about:
          "This five-star resort overlooks India's only Greg Norman-designed golf course, an 18-hole championship course. It has 170 rooms including 18 suites, several restaurants, the Tamaya Spa and large banquet lawns.",
        facts: [["Rooms", "152 deluxe rooms and 18 suites"], ["Opened", "Around 2011"], ["Known for", "18-hole Greg Norman golf course"]],
      },
      {
        name: "Crowne Plaza Greater Noida",
        img: "hotel-exterior",
        type: "5-star hotel",
        address: "Surajpur, Greater Noida",
        rooms: 398,
        about:
          "Crowne Plaza Greater Noida is one of the biggest hotels in the area, with about 398 rooms, apartments and suites. It is next to the Jaypee Greens golf course and is a popular venue for weddings and conferences.",
        facts: [["Brand", "Crowne Plaza (IHG)"]],
      },
      {
        name: "Radisson Blu Hotel Greater Noida",
        img: "hotel-banquet",
        type: "5-star hotel",
        address: "Surajpur Site 4, Greater Noida",
        rooms: 175,
        about:
          "Radisson Blu Greater Noida is a five-star hotel in the Surajpur–Kasna area with about 175 rooms and suites. It opened around 2010 and is often used for weddings and corporate events.",
        facts: [["Brand", "Radisson Blu"], ["Opened", "Around 2010"]],
      },
      {
        name: "The Gaurs Sarovar Premiere",
        img: "hotel-pool",
        type: "Upscale hotel",
        address: "Gaur City, Greater Noida West",
        about:
          "This is Gaurs Group's first hotel, run by Sarovar Hotels inside the Gaur City township. It was announced in 2020 as The Gaurs Sarovar Portico, opened around 2021, and is now a Sarovar Premiere.",
        facts: [["Operator", "Sarovar Hotels"], ["Opened", "Around 2021"]],
      },
      {
        name: "ExpoInn Suites & Convention",
        img: "hotel-lounge",
        type: "Convention hotel",
        address: "India Expo Mart, Greater Noida",
        about:
          "ExpoInn opened in 2023 a short walk from the India Expo Centre and Mart. With well over 100 rooms, it serves exhibitors and trade-show visitors, and has an indoor pool, a spa and three restaurants.",
        facts: [["Opened", "2023"], ["Close to", "India Expo Centre and Knowledge Park II metro"]],
      },
      {
        name: "Pride Premier",
        img: "hotel-suite",
        type: "Upscale hotel",
        address: "Knowledge Park 3, Greater Noida",
        rooms: 76,
        about:
          "Pride Premier is the Pride Hotels group's second hotel in the NCR, with about 76 rooms from Premier rooms to two-bedroom family suites. It is in Greater Noida's education and institutional belt.",
        facts: [["Brand", "Pride Hotels"]],
      },
    ],
  },
  {
    id: "nearby",
    title: "Just across the Noida border",
    text: "Large hotels in East Delhi and Kaushambi, minutes from Noida.",
    items: [
      {
        name: "The Leela Ambience Convention Hotel",
        img: "hotel-banquet",
        type: "Luxury convention hotel",
        address: "1 CBD, Maharaja Surajmal Marg, Shahdara, East Delhi",
        rooms: 480,
        about:
          "The Leela Ambience Convention Hotel is a large luxury hotel in East Delhi's CBD, near the Yamuna Sports Complex. Its 480 rooms and suites, and big convention spaces, make it one of the main event venues for East Delhi and Noida.",
        facts: [["Brand", "The Leela"]],
      },
      {
        name: "Crowne Plaza Mayur Vihar",
        img: "hotel-exterior",
        type: "5-star hotel",
        address: "13B, Mayur Vihar, New Delhi",
        rooms: 160,
        about:
          "Crowne Plaza New Delhi Mayur Vihar Noida opened in December 2013 at the Mayur Vihar District Centre, just across the border from Noida. It has about 160 rooms and an all-day restaurant, Infiniti.",
        facts: [["Brand", "Crowne Plaza (IHG)"], ["Opened", "2013"]],
      },
      {
        name: "Radisson Blu Kaushambi",
        img: "hotel-restaurant",
        type: "5-star hotel",
        address: "H-3, Modipon Vihar, Sector 14, Kaushambi, Ghaziabad",
        rooms: 147,
        about:
          "Radisson Blu Kaushambi Delhi NCR opened in 2012 and was renovated in 2021. It has about 147 rooms and suites, next to the main road linking Delhi, Noida and Ghaziabad.",
        facts: [["Brand", "Radisson Blu"], ["Opened", "2012, renovated 2021"]],
      },
    ],
  },
]);

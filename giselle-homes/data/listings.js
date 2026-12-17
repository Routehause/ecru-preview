/* =====================================================================
   GISELLE HOMES — PROPERTY LISTINGS
   This one file controls every property shown on the website.

   TO ADD A PROPERTY
     1. Copy one whole block below, from its opening { to its closing },
        and paste it where you want it to appear (top of the list = first).
     2. Change the text. Keep the quote marks and commas.
     3. Upload its photos to  assets/img/listings/  and write the file
        names in "images". JPG, PNG or WEBP all work.
     4. Save. The home page, the Properties page and the property's own
        page all update by themselves.

   TO REMOVE A PROPERTY
     Delete its whole block, from { to }, (including the comma after it).

   FIELDS
     id        short name used in the page address. Lowercase, hyphens, no spaces. Must be unique.
     status    "sale", "rent" or "shortlet"
     type      "residential", "commercial", "land" or "hospitality"
     area      neighbourhood shown on the card, e.g. "Ikoyi"
     region    used by the location filter: "Ikoyi", "Victoria Island", "Lekki", "Abuja" or "London"
     price     exactly as it should be shown
     priceNote small text under the price (optional)
     featured  true = shown on the home page (first five featured are used)
     staged    true = shows the "virtually staged" note on the photos
     images    list of photo file names; the first one is the main photo. Use [] for none.
     video     optional short film shown over the first photo; the file lives in assets/video/
     phone     number for this property's Call / WhatsApp buttons (optional)
   ===================================================================== */
window.GH_LISTINGS = [
  {
    id: "banana-island-waterfront-villa",
    title: "Waterfront six-bedroom villa, Ayora Stratongate Quays",
    status: "sale", type: "residential", area: "Banana Island, Ikoyi", region: "Ikoyi",
    price: "$5 Million", priceNote: "Asking price",
    beds: 6, featured: true, staged: true,
    summary: "Luxury waterfront six-bedroom detached villa on Banana Island, with a private lift and a large private swimming pool.",
    description: [
      "Experience an exceptional level of waterfront living in one of Lagos' most prestigious addresses, Banana Island, Ikoyi.",
      "This exclusive trophy asset offers the perfect blend of privacy, sophistication, and modern luxury. A rare investment opportunity for discerning buyers seeking timeless luxury, prestige, and long-term value.",
      "Serious buyers only. Inspection and property documents available upon request."
    ],
    features: ["6 spacious en-suite bedrooms", "Fully fitted kitchen", "Fitted wardrobes", "Private lift", "Two en-suite Boys' Quarters", "Large private swimming pool", "Access to premium clubhouse and fully equipped gym"],
    facts: [["Location", "Banana Island, Ikoyi, Lagos"], ["Type", "Waterfront detached villa"], ["Bedrooms", "6, all en-suite"]],
    images: ["banana-island-1.webp", "banana-island-2.webp", "banana-island-3.webp", "banana-island-4.webp"],
    phone: "+2348037116499"
  },
  {
    id: "bourdillon-six-bedroom-detached",
    title: "Six-bedroom detached home off Bourdillon Road",
    status: "sale", type: "residential", area: "Bourdillon, Ikoyi", region: "Ikoyi",
    price: "₦5 Billion", priceNote: "Per unit",
    beds: 6, featured: true, staged: true,
    summary: "An exquisite six-bedroom detached home off Bourdillon Road, Ikoyi, designed for luxury, privacy, and sophistication.",
    description: [
      "Own an exquisite 6-bedroom detached home off Bourdillon Road, Ikoyi, designed for luxury, privacy, and sophistication.",
      "Only 8 exclusive homes available. Contact Giselle Homes to book a private inspection and secure your luxury home."
    ],
    features: ["Private swimming pool", "Boys' Quarters (BQ)", "Rooftop terrace", "400 sqm land size"],
    facts: [["Location", "Off Bourdillon Road, Ikoyi, Lagos"], ["Land size", "400 sqm"], ["Title", "Registered Deed of Assignment"], ["Availability", "8 homes"]],
    images: ["bourdillon-1.webp", "bourdillon-2.webp"],
    phone: "+2348037116499"
  },
  {
    id: "parkview-estate-homes",
    title: "Premium homes in Parkview Estate",
    status: "sale", type: "residential", area: "Parkview Estate, Ikoyi", region: "Ikoyi",
    price: "₦1.7B – ₦2B", priceNote: "Four options",
    beds: "4–5", featured: true,
    summary: "A collection of four- and five-bedroom homes in Parkview Estate, Ikoyi, with a pool, gym, cinema and rooftop lounge.",
    description: [
      "Your dream home awaits in one of Lagos' most prestigious residential neighbourhoods. Discover a collection of beautifully designed homes in Parkview Estate, Ikoyi, offering exceptional comfort, modern features, and premium lifestyle amenities."
    ],
    options: [
      ["4-Bedroom Semi-Detached", "₦1.7 Billion", "All bedrooms en-suite · 2 Maid's BQ"],
      ["4-Bedroom Fully Detached", "₦1.8 Billion", "All bedrooms en-suite · Modern kitchen · 2-Bedroom BQ"],
      ["4-Bedroom Fully Detached, two kitchens", "₦1.9 Billion", "All bedrooms en-suite · 2 kitchens · 2-Bedroom BQ"],
      ["5-Bedroom Fully Detached", "₦2 Billion", "All bedrooms en-suite · Modern kitchen · Spacious study · 2-Bedroom BQ"]
    ],
    features: ["Swimming pool", "Gym and fitness centre", "Cinema", "Rooftop sit-out lounge", "EV charging station", "Biodigester", "24/7 security and CCTV in public areas"],
    facts: [["Location", "Parkview Estate, Ikoyi, Lagos"]],
    images: ["parkview-sale-1.webp"],
    phone: "+2348037116499"
  },
  {
    id: "parkview-detached-duplex-rent",
    title: "Four-bedroom detached duplex with pool",
    status: "rent", type: "residential", area: "Parkview Estate, Ikoyi", region: "Ikoyi",
    price: "₦70M – ₦80M", priceNote: "Per annum",
    beds: 4, featured: true,
    summary: "Four-bedroom detached duplex with a two-bedroom Boys' Quarters and swimming pool in Parkview Estate, Ikoyi.",
    description: [
      "4 Bedroom Detached Duplex with a 2-Bedroom Boys' Quarters (BQ) and Swimming Pool available for rent in Parkview Estate, Ikoyi, Lagos."
    ],
    options: [
      ["With double kitchen", "₦80M per annum", ""],
      ["With single kitchen", "₦70M per annum", ""]
    ],
    features: ["All rooms en-suite", "Master suite with balcony & open view", "Open kitchen + kitchenette", "Gas piping for cooking & water heating", "2-Bedroom Boys' Quarters (BQ)", "Swimming pool", "Rooftop lounge", "Media / cinema room", "Library & study room", "Clubhouse", "Sit-out area", "Serene & secure environment"],
    facts: [["Location", "Parkview Estate, Ikoyi, Lagos"], ["Service charge", "₦3.8M (covers everything excluding PHCN, which is pay as you go)"], ["Legal", "10% of rent"], ["Caution", "₦1,000,000"], ["Agency", "10% of rent"]],
    images: ["parkview-rent-1.webp"],
    phone: "+2348037116499"
  },
  {
    id: "mendoza-residence-madison-garden",
    title: "Mendoza Residence, five-bedroom detached duplex",
    status: "sale", type: "residential", area: "Madison Garden Estate, Lekki", region: "Lekki",
    price: "₦550,000,000", priceNote: "Off-plan · completion July 2027",
    beds: 5, featured: true, staged: true, stagedNote: "Architect's visualisation. Final finishes may vary.",
    summary: "An off-plan five-bedroom detached luxury duplex within Madison Garden Estate, Chevron Drive.",
    description: [
      "Where luxury becomes a lifestyle. An extraordinary 5-bedroom detached luxury duplex crafted for those who appreciate exceptional architecture, privacy, space, and sophistication.",
      "Set within the prestigious Madison Garden Estate, Chevron Drive, Mendoza Residence offers an elevated lifestyle with meticulously selected finishes and contemporary amenities.",
      "Limited off-plan opportunity. Serious buyers only."
    ],
    features: ["5 en-suite bedrooms", "1 room BQ", "Private swimming pool", "Grand family lounge", "Designer fitted kitchen + balcony", "Walk-in closet", "Dedicated laundry room", "Elegant guest toilet", "Statement pop-ceiling finishes", "Premium sanitary wares", "Expansive private compound", "Secure, serene & exclusive estate"],
    facts: [["Location", "Madison Garden Estate, Chevron Drive, Lagos"], ["Status", "Off-plan"], ["Completion", "July 2027"], ["Payment", "35% initial deposit, balance spread over 6–8 months"]],
    images: ["mendoza-1.webp"],
    video: "mendoza.mp4",
    phone: "+2348037116499"
  },
  {
    id: "pinnock-beach-six-bedroom",
    title: "Six-bedroom detached home, Pinnock Beach Estate",
    status: "sale", type: "residential", area: "Pinnock Beach Estate, Lekki", region: "Lekki",
    price: "₦1.8 Billion", priceNote: "",
    beds: 6, featured: true, staged: true, stagedNote: "Architect's visualisation. Final finishes may vary.",
    summary: "A brand-new six-bedroom detached home on 670 sqm in Pinnock Beach Estate, Jakande, Lekki.",
    description: [
      "Experience elegance, space, and comfort in this brand-new 6-bedroom detached masterpiece, located in the prestigious Pinnock Beach Estate, Lekki.",
      "Designed for those who appreciate premium living, this exceptional home offers generous living spaces, modern finishes, and ample room for family and entertainment."
    ],
    features: ["6 spacious bedrooms", "Fully equipped kitchen with pantry", "Ante-room with visitors' toilet", "Expansive master suite with private terrace", "Sitting on 670 sqm of prime land", "Parking space for up to 15 vehicles"],
    facts: [["Location", "Pinnock Beach Estate, Jakande, Lekki, Lagos"], ["Land size", "670 sqm"], ["Title", "Registered Deed of Assignment"]],
    images: ["pinnock-1.webp"],
    video: "pinnock.mp4",
    phone: "+2348037116499"
  },
  {
    id: "victoria-island-four-bedroom-maisonette",
    title: "Furnished four-bedroom maisonette",
    status: "sale", type: "residential", area: "Victoria Island", region: "Victoria Island",
    price: "₦800 Million", priceNote: "Asking price",
    beds: 4,
    summary: "A fully furnished four-bedroom maisonette in the heart of Victoria Island, with a swimming pool and gym.",
    description: [
      "Own a beautifully furnished luxury home in the heart of Victoria Island. Designed for comfort, privacy, and contemporary elegance, this property offers premium living in one of Lagos' most prestigious locations.",
      "A rare opportunity to own an exceptional home in a prime Lagos location. Inspections strictly by appointment."
    ],
    features: ["Fully furnished 4-bedroom maisonette", "Swimming pool", "Fully equipped gym", "Room BQ", "Ample parking space"],
    facts: [["Location", "Victoria Island, Lagos"]],
    images: ["vi-maisonette-1.webp"],
    phone: "+2348037116499"
  },
  {
    id: "osborne-three-bedroom-apartment",
    title: "Three-bedroom apartment, Osborne Phase 2 Estate",
    status: "rent", type: "residential", area: "Osborne Phase 2, Ikoyi", region: "Ikoyi",
    price: "₦25M", priceNote: "Per annum, fully furnished",
    beds: 3,
    summary: "Fully furnished three-bedroom apartments for rent in Osborne Phase 2 Estate, Ikoyi. Can equally go unfurnished.",
    description: [
      "3-bedroom apartments available for rent in Osborne Phase 2 Estate, Ikoyi, Lagos. Fully furnished at ₦25M per annum. It can equally go unfurnished."
    ],
    features: [],
    facts: [["Location", "Osborne Phase 2 Estate, Ikoyi, Lagos"], ["Estate service charge", "₦25,000 per month"], ["Caution deposit", "10% of total rent paid"], ["Legal fee", "10% of total rent paid"], ["Agency fees", "10% of total rent paid"]],
    images: ["osborne-1.webp"],
    phone: "+2348037116499"
  },
  {
    id: "victoria-island-serviced-one-bedroom",
    title: "Fully furnished & serviced one-bedroom apartment",
    status: "rent", type: "residential", area: "Victoria Island", region: "Victoria Island",
    price: "₦15 Million", priceNote: "Per annum, all-inclusive",
    beds: 1,
    summary: "A move-in-ready, fully furnished and serviced one-bedroom apartment in the heart of Victoria Island.",
    description: [
      "Looking for a home that combines luxury, convenience, and peace of mind? This fully furnished and serviced 1-bedroom apartment in the heart of Victoria Island offers everything you need for a premium living experience.",
      "Designed for professionals and individuals who value comfort and convenience, this move-in-ready apartment gives you a seamless lifestyle in one of Lagos' most sought-after locations."
    ],
    features: ["24/7 power supply", "High-speed internet", "CCTV security", "Plumbing maintenance", "Cleaning of common areas"],
    facts: [["Location", "Victoria Island (VI), Lagos"], ["Rent", "₦15 Million per annum (all-inclusive)"]],
    images: ["vi-serviced-1.webp"],
    phone: "+2348160272244"
  },
  {
    id: "lekki-phase-1-terrace-duplex",
    title: "Four-bedroom terrace duplex with BQ",
    status: "rent", type: "residential", area: "Lekki Phase 1", region: "Lekki",
    price: "₦30,000,000", priceNote: "Per annum",
    beds: 4,
    summary: "A spacious four-bedroom terrace duplex with a Boys' Quarters in the heart of Lekki Phase 1.",
    description: [
      "Looking for a spacious and comfortable home in a prime Lagos location? This beautiful 4-bedroom terrace duplex with a Boys' Quarters (BQ) offers the space and convenience you need in the heart of Lekki Phase 1."
    ],
    features: ["4-bedroom terrace duplex", "Boys' Quarters (BQ)"],
    facts: [["Location", "Lekki Phase 1, Lagos"], ["Annual rent", "₦30,000,000"], ["Agency fee", "10%"], ["Legal fee", "10%"], ["Caution fee", "₦5,000,000"]],
    images: ["lekki-terrace-1.webp"],
    phone: "+2348037116499"
  },
  {
    id: "madison-garden-estate",
    title: "Madison Garden Estate, prime residential land",
    status: "sale", type: "land", area: "Chevron Drive, Lekki", region: "Lekki",
    price: "₦510 Million", priceNote: "648 sqm plot",
    staged: true, stagedNote: "Visualisations show the planned estate. Final layout may vary.",
    summary: "Prime residential land in a gated estate on Chevron Drive, Lekki. Fully dry land, ready for immediate construction.",
    description: [
      "Prime residential land for sale in a gated estate. Invest in Madison Garden Estate, where luxury meets convenience.",
      "Located at Chevron Drive, a rapidly growing and highly sought-after area in Lekki, sharing a fence with the prestigious North Point Estate. Multiple plots available."
    ],
    features: ["Fully dry land, ready for immediate construction", "Swimming pool", "Event centres", "Children's playground & crèche", "Padded court", "Gated community with top-notch security", "Excellent road network and modern amenities", "Beautifully landscaped, serene environment"],
    facts: [["Location", "Chevron Drive, Lekki, Lagos"], ["Type", "Prime residential land"], ["Size", "648 sqm"], ["Title", "Registered Deed of Assignment"], ["Status", "Multiple plots available"]],
    link: ["Visit madisongardenestate.com", "https://madisongardenestate.com"],
    images: ["madison-1.webp", "madison-2.webp", "madison-3.webp", "madison-4.webp"],
    phone: "+2348069683185"
  },
  {
    id: "jd-court-victoria-island",
    title: "JD Court, two- and three-bedroom apartments",
    status: "sale", type: "residential", area: "Victoria Island", region: "Victoria Island",
    price: "From ₦450 Million", priceNote: "Off-plan",
    beds: "2–3", staged: true, stagedNote: "Architect's visualisation. Final finishes may vary.",
    summary: "Magnificently crafted two- and three-bedroom luxury apartments in the heart of Victoria Island.",
    description: [
      "Magnificently crafted 2 & 3 bedroom luxury apartments in the heart of Victoria Island, Lagos.",
      "JD Court is an off-plan development which offers a unique blend of modern sophistication and comfortable living. Each unit is thoughtfully designed with spacious, en-suite bedrooms, creating a perfect retreat within the city."
    ],
    options: [["2 Bedroom", "NGN 450 million", ""], ["3 Bedroom", "NGN 550 million", ""]],
    features: ["Elevator", "Fully fitted kitchen equipped with the latest modern appliances", "Primary suite with fully fitted washrooms and spacious balconies", "Exquisite light fixtures", "Swimming pool", "Top-notch security", "24/7 electricity"],
    facts: [["Location", "Victoria Island, Lagos"], ["Title", "Registered Deed of Assignment"], ["Completion date", "Sept 2026"]],
    images: ["jd-court-1.webp"],
    phone: "+2348091764222"
  },
  {
    id: "victoria-island-off-plan-apartments",
    title: "Off-plan two- and three-bedroom apartments",
    status: "sale", type: "residential", area: "Victoria Island", region: "Victoria Island",
    price: "From ₦400 Million", priceNote: "Off-plan",
    beds: "2–3", staged: true, stagedNote: "Architect's visualisation. Final finishes may vary.",
    summary: "An exceptional off-plan project of two- and three-bedroom luxury apartments in Victoria Island.",
    description: [
      "Magnificently crafted 2 & 3 bedroom luxury apartments in the heart of Victoria Island, Lagos.",
      "This off-plan development offers a unique blend of modern sophistication and comfortable living. Each unit is thoughtfully designed with spacious, en-suite bedrooms, creating a perfect retreat within the city."
    ],
    options: [["2 Bedroom", "NGN 400 million", ""], ["3 Bedroom", "NGN 550 million", ""]],
    features: ["Elevator", "Fully fitted kitchen equipped with the latest modern appliances", "Primary suite with fully fitted washrooms & spacious balconies", "Exquisite light fixtures", "Massive swimming pool", "Fully equipped gym", "Top-notch security", "24/7 electricity"],
    facts: [["Location", "Victoria Island, Lagos"], ["Title", "Registered Deed of Assignment"]],
    images: ["vi-offplan-1.webp"],
    phone: "+2348180004395"
  },
  {
    id: "oniru-mixed-use-land",
    title: "Mixed-use land, Water Corporation Road",
    status: "sale", type: "land", area: "Oniru, Victoria Island", region: "Victoria Island",
    price: "₦2,300,000", priceNote: "Per sqm",
    summary: "2,500 sqm of land on Water Corporation Road, Oniru, for mixed-use development.",
    description: [
      "Looking for a prime location for your next real estate development? This is an opportunity to secure 2,500 sqm of land on Water Corporation Road, Oniru, Victoria Island Extension, Lagos.",
      "Position your next development in a sought-after Lagos location with potential for residential, commercial, or other suitable mixed-use projects, subject to planning approval. Serious, ready buyers only."
    ],
    features: [],
    facts: [["Location", "Water Corporation Road, Oniru, Lagos"], ["Land size", "2,500 sqm"], ["Use", "Mixed-use development"], ["Title", "Certificate of Occupancy (C of O)"], ["Price", "₦2,300,000 per sqm"]],
    images: [],
    phone: "+2348037116499"
  },
  {
    id: "commercial-property-six-floors",
    title: "Commercial property on six floors",
    status: "sale", type: "commercial", area: "Off Adeola Odeku, Victoria Island", region: "Victoria Island",
    price: "₦9 Billion", priceNote: "",
    summary: "An exquisite commercial property on six floors with five elevators, off Adeola Odeku, Victoria Island.",
    description: [
      "An exquisite commercial property on 6 (six) floors, 5000 lettable space, equipped with 5 (five) modern elevators for seamless vertical mobility, dedicated transformer for reliable power supply, waste and water treatment plants, centralised cooling system for optimal comfort, and a spacious basement parking facility.",
      "Ideal for businesses seeking a high-end, fully integrated infrastructure, this property is designed to meet the demands of contemporary commercial operations."
    ],
    features: ["6 floors", "5 modern elevators", "Dedicated transformer", "Waste and water treatment plants", "Centralised cooling system", "Basement parking"],
    facts: [["Location", "Off Adeola Odeku, Victoria Island, Lagos"], ["Size", "2,100 sqm"], ["Title", "Registered Deed of Assignment"]],
    images: [],
    phone: "+2348091764222"
  },
  {
    id: "strategic-commercial-property-ajose-adeogun",
    title: "Strategic commercial property, Ajose Adeogun",
    status: "sale", type: "commercial", area: "Ajose Adeogun, Victoria Island", region: "Victoria Island",
    price: "₦9 Billion", priceNote: "",
    summary: "Strategic commercial property sitting on 1,018 square metres directly on Ajose Adeogun, Victoria Island.",
    description: [
      "Strategic commercial property sitting on 1,018 square metres directly on Ajose Adeogun, Victoria Island."
    ],
    features: [],
    facts: [["Location", "Ajose Adeogun, Victoria Island, Lagos"], ["Size", "1,018 sqm"], ["Title", "C of O"]],
    images: [],
    phone: "+2348091764222"
  },
  {
    id: "lekki-functional-hotel",
    title: "Newly renovated 82-room hotel",
    status: "sale", type: "hospitality", area: "Off Admiralty Way, Lekki Phase 1", region: "Lekki",
    price: "₦10 Billion", priceNote: "Going concern",
    summary: "A fully functional, fully furnished 82 rooms & suites hotel off Admiralty Way, Lekki Phase 1.",
    description: [
      "Fully functional 82 rooms & suites hotel, fully furnished and fully operational. The hotel is a going concern and operating at full capacity, most times over-subscribed."
    ],
    features: ["82 rooms & suites", "3 conference halls", "Swimming pool", "Dedicated transformer", "2 standby high-capacity generators", "Water borehole treatment plant", "Massive parking space"],
    facts: [["Location", "Off Admiralty Way, Lekki 1, Lagos"], ["Land size", "3,667 sqm"], ["Title", "C of O"]],
    images: ["lekki-hotel-1.webp"],
    phone: "+2348180004395"
  },
  {
    id: "admiralty-way-commercial-property",
    title: "Commercial property directly on Admiralty Way",
    status: "sale", type: "commercial", area: "Admiralty Way, Lekki Phase 1", region: "Lekki",
    price: "₦3.5 Billion", priceNote: "Uncompleted",
    staged: true, stagedNote: "Architect's visualisation of the completed building.",
    summary: "An uncompleted commercial property on five floors with a penthouse floor, directly on Admiralty Way.",
    description: [
      "An uncompleted commercial property directly on Admiralty Way, Lekki Phase One, with open-plan spaces and a penthouse floor, on 5 floors, on a land area measuring 1,270 sqm."
    ],
    features: ["5 floors", "Open-plan spaces", "Penthouse floor"],
    facts: [["Location", "Admiralty Way, Lekki Phase 1, Lagos"], ["Land area", "1,270 sqm"], ["Title", "C of O"]],
    images: ["admiralty-1.webp"],
    phone: "+2348069683185"
  },
  {
    id: "maitama-apartment-block",
    title: "Block of 17 apartments, Maitama",
    status: "rent", type: "residential", area: "Maitama, Abuja", region: "Abuja",
    price: "₦380M", priceNote: "Per year, all units",
    summary: "A block of 17 one-, two- and three-bedroom apartments for lease in Maitama, Abuja.",
    description: [
      "For lease: a block of 17 units of 1, 2 and 3 bedroom apartments in Maitama, Abuja."
    ],
    options: [["1 Bedroom", "4 units", ""], ["2 Bedroom", "10 units", "Flats and duplexes"], ["3 Bedroom", "3 units", "Flats"]],
    features: ["Spa", "Gym", "Pool", "Restaurant", "Management office", "Laundry room", "Reception lobby"],
    facts: [["Location", "Maitama, Abuja"], ["Rental price", "₦380M per year (all units)"]],
    images: [],
    phone: "+2348091764222"
  },
  {
    id: "london-short-let-maisonette",
    title: "Two-bedroom maisonette, Elstree & Borehamwood",
    status: "shortlet", type: "residential", area: "Elstree & Borehamwood, London", region: "London",
    price: "£1,200", priceNote: "Per week",
    beds: 2,
    summary: "A beautifully presented two-bedroom maisonette with a private garden, 25 minutes by train to London.",
    description: [
      "Experience comfort and convenience in this beautifully presented 2-bedroom maisonette located in Elstree & Borehamwood, just 25 minutes by train to London.",
      "Perfect for a summer stay, offering the ideal blend of tranquility and easy access to London. A perfect home for families, professionals, or investors seeking a well-connected property with generous indoor and outdoor living space."
    ],
    features: ["Spacious 2 bedrooms", "Private garden", "Bright conservatory", "Dedicated parking", "Only 2 minutes' walk to the High Street", "Close to a variety of shops, cafés & restaurants"],
    facts: [["Location", "Elstree & Borehamwood"], ["Price", "£1,200 per week"]],
    images: ["london-1.webp", "london-3.webp", "london-2.webp", "london-4.webp"],
    phone: "+2348023102481"
  }
];

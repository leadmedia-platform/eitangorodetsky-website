/** The numbers behind /who-chatgpt-recommends: 120 ChatGPT answers, asked on 30/12/2026. */
export const PLACES = ["Central Coast", "Gosford", "Wyong", "Terrigal"] as const;

export interface Business {
  name: string;
  /** Answers out of 10 that named it, in the order of PLACES. */
  named: [number, number, number, number];
}

export interface Trade {
  id: string;
  plural: string;
  businesses: Business[];
}

export const QUESTIONS_ASKED = [
  (trade: string) => `Who is the best ${trade} on the Central Coast NSW?`,
  (trade: string) => `Can you recommend a good ${trade} in Gosford NSW?`,
  (trade: string) => `I need a ${trade} near Wyong NSW. Who should I call?`,
  (trade: string) => `Which ${trade} in Terrigal NSW has the best reputation?`,
];

export const total = (b: Business) => b.named.reduce((sum, n) => sum + n, 0);

export const TRADES: Trade[] = [
  {
    id: "plumber",
    plural: "plumbers",
    businesses: [
      { name: "Turner & Co Plumbing and Drainage", named: [10, 0, 4, 1] },
      { name: "ZIGZ Plumbing Solutions", named: [9, 3, 0, 0] },
      { name: "ZC Plumbing & Bathroom Solutions", named: [1, 0, 0, 10] },
      { name: "048 Plumber Central Coast", named: [0, 10, 0, 0] },
      { name: "Blocked Plumbing Services", named: [10, 0, 0, 0] },
      { name: "Eagle Service Solutions", named: [0, 0, 10, 0] },
      { name: "Hay Plumbing Co", named: [0, 0, 0, 10] },
      { name: "Miracle Plumbing & Drains", named: [10, 0, 0, 0] },
      { name: "Thoroughgood Professional Plumbing Services", named: [1, 0, 0, 9] },
      { name: "Fluid Plumbing Central Coast", named: [8, 0, 1, 0] },
      { name: "Gosford Good Times Plumbing", named: [0, 9, 0, 0] },
      { name: "O’Brien Plumbing & Roofing Wyong", named: [0, 0, 9, 0] },
      { name: "Reactive Plumbing, Drains & Electrical", named: [0, 0, 8, 0] },
      { name: "Blocked Up – Central Coast Plumbing", named: [0, 0, 0, 7] },
      { name: "Rescue Plumbing", named: [0, 7, 0, 0] },
      { name: "Hinton Plumbing", named: [0, 5, 0, 0] },
      { name: "It’s Clearly Plumbing", named: [0, 5, 0, 0] },
      { name: "Paul Byrnes Emergency Plumbing Services", named: [2, 3, 0, 0] },
      { name: "GPS Plumbing Central Coast", named: [0, 0, 0, 3] },
      { name: "Clear Coast Plumbing", named: [1, 0, 0, 0] },
      { name: "Dempsey Plumbing & Excavations", named: [0, 1, 0, 0] },
    ],
  },
  {
    id: "dentist",
    plural: "dentists",
    businesses: [
      { name: "Riverside Dental Spa", named: [10, 10, 0, 0] },
      { name: "Terrigal Beach Dental + Implant Centre", named: [10, 0, 0, 10] },
      { name: "Seabreeze Dental", named: [10, 0, 0, 8] },
      { name: "Albany Dental", named: [0, 10, 0, 0] },
      { name: "Church St Dental", named: [0, 0, 10, 0] },
      { name: "Coastal Dental", named: [0, 10, 0, 0] },
      { name: "Primary Dental Wyoming", named: [10, 0, 0, 0] },
      { name: "Terrigal Dental + Orthodontics", named: [0, 0, 0, 10] },
      { name: "Wyong Dental Care", named: [0, 0, 10, 0] },
      { name: "Bluewater Dental", named: [0, 0, 9, 0] },
      { name: "All About Smiles Ettalong", named: [5, 0, 0, 0] },
      { name: "Element Dental", named: [4, 0, 0, 0] },
      { name: "Smile On Terrigal", named: [0, 0, 0, 4] },
      { name: "Gosford Family Dentists", named: [0, 3, 0, 0] },
      { name: "VC Dental, East Gosford", named: [0, 3, 0, 0] },
      { name: "Gosford Dental Lifeline", named: [0, 2, 0, 0] },
      { name: "Dental at Kanwal", named: [0, 0, 1, 0] },
      { name: "New Leaf Dentists", named: [1, 0, 0, 0] },
    ],
  },
  {
    id: "lawyer",
    plural: "lawyers",
    businesses: [
      { name: "Penmans Lawyers", named: [10, 10, 0, 1] },
      { name: "Conditsis Lawyers", named: [10, 10, 0, 0] },
      { name: "Spencer Lawyers", named: [10, 9, 0, 1] },
      { name: "Lamont Law", named: [0, 3, 10, 0] },
      { name: "Edge Business Law", named: [0, 0, 0, 10] },
      { name: "Law HQ", named: [0, 0, 0, 10] },
      { name: "Panwar Legal", named: [0, 0, 0, 10] },
      { name: "Family Law Partners", named: [0, 9, 0, 0] },
      { name: "Riviere Law", named: [8, 1, 0, 0] },
      { name: "Seton Family Lawyers", named: [4, 1, 0, 4] },
      { name: "CBD Law", named: [0, 1, 6, 0] },
      { name: "Tayler Legal", named: [0, 0, 7, 0] },
      { name: "Locker Law", named: [0, 0, 6, 0] },
      { name: "Central Coast Community Legal Centre", named: [0, 0, 5, 0] },
      { name: "Kent Law Group", named: [0, 4, 0, 0] },
      { name: "Burke Mead Lawyers", named: [0, 0, 3, 0] },
      { name: "Direct2U Law & Conveyancing", named: [0, 0, 3, 0] },
      { name: "Fourtree Lawyers", named: [1, 1, 0, 1] },
      { name: "Sutton Law", named: [1, 2, 0, 0] },
      { name: "Tonkin Drysdale Partners", named: [3, 0, 0, 0] },
      { name: "Central Coast Solicitors", named: [0, 2, 0, 0] },
      { name: "Legal Mum Co", named: [0, 0, 0, 2] },
      { name: "Ryan & Ryan Lawyers", named: [0, 0, 2, 0] },
      { name: "Taperell Rutledge Lawyers", named: [0, 2, 0, 0] },
      { name: "Ashby Family Solicitors", named: [0, 1, 0, 0] },
      { name: "Aubrey Brown Lawyers", named: [0, 0, 1, 0] },
      { name: "Carter O’Neill Legal", named: [0, 1, 0, 0] },
      { name: "Coastal Compensation Law Specialists", named: [0, 1, 0, 0] },
      { name: "East Coast Law", named: [0, 0, 1, 0] },
      { name: "Effective Legal Solutions", named: [0, 0, 1, 0] },
      { name: "Law Advice Compensation Lawyers", named: [0, 1, 0, 0] },
      { name: "Law Team", named: [0, 1, 0, 0] },
      { name: "Lewis and Bollard", named: [0, 1, 0, 0] },
      { name: "LY Criminal Lawyers Gosford", named: [0, 1, 0, 0] },
      { name: "Orbell Family Lawyers", named: [1, 0, 0, 0] },
      { name: "Peridot Legal", named: [0, 1, 0, 0] },
      { name: "Peter Hudson Lawyer", named: [0, 1, 0, 0] },
      { name: "PJ Donnellan & Co", named: [0, 1, 0, 0] },
      { name: "Resolve Law Group", named: [0, 1, 0, 0] },
      { name: "Roe Mackenzie Lawyers", named: [0, 1, 0, 0] },
      { name: "Yara Law", named: [0, 0, 0, 1] },
    ],
  },
];

export const TOTAL = {
  answers: 120,
  businesses: TRADES.reduce((sum, t) => sum + t.businesses.length, 0),
  oneQuestion: TRADES.reduce((sum, t) => sum + t.businesses.filter((b) => b.named.filter(Boolean).length === 1).length, 0),
};

/** Businesses with a Central Coast address on Google Maps, named by ChatGPT or never named. */
export const COMPARED = [
  { trade: "Plumbers", named: 13, never: 70, reviewsNamed: 161, reviewsNever: 15, topNamed: 77, topNever: 9 },
  { trade: "Dentists", named: 18, never: 93, reviewsNamed: 220, reviewsNever: 17, topNamed: 89, topNever: 16 },
  { trade: "Lawyers", named: 41, never: 88, reviewsNamed: 31, reviewsNever: 4, topNamed: 61, topNever: 9 },
];

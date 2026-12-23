import type {
  DocumentRecord,
  InventoryUnit,
  LeadRecord,
  SiteVisitRecord,
  WhatsAppLogRecord,
} from "@/lib/types";

export const COMPANY_INFO = {
  legalName: "Eternal Realty India Private Limited",
  shortName: "Eternal Realty",
  flagship: "Prayag Elysium",
  city: "Bhavnagar",
  state: "Gujarat",
  country: "India",
  phoneDisplay: "+91 98797 00900",
  phoneTel: "+919879700900",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919879700900",
  address:
    "Shop No. 4-5-6-7, Prayag Elysium, Besides ISKCON Temple, Bhavnagar–Sidsar Road, Near Leela Circle, Bhavnagar, Gujarat 364002.",
  addressShort: "Besides ISKCON Temple, Bhavnagar–Sidsar Road, Near Leela Circle",
  timezone: "Asia/Kolkata",
  reraNote:
    "RERA Registered Project — Official registration number to be published once supplied by Eternal Realty India Private Limited.",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=ISKCON+Temple+Bhavnagar+Sidsar+Road+Leela+Circle+Gujarat+364002",
  assetDisclaimer:
    "Illustrative concept visuals shown pending upload of official Prayag Elysium photography and sanctioned drawings.",
};

export const PRAYAG_CONFIGURATIONS: InventoryUnit[] = [
  {
    id: "cfg-1bhk",
    code: "PE-1BHK",
    name: "1 BHK Apartment",
    category: "Residential",
    configuration: "1 BHK",
    areaLabel: "Shared on enquiry",
    floorLabel: "Shared on enquiry",
    priceLabel: "Authorized Cost Sheet on Request",
    status: "Enquire",
    description:
      "Residential 1 BHK configuration at Prayag Elysium. Verified floor plans, carpet area, unit availability, and official pricing are shared directly by the sales office.",
    enquiryHighlights: [
      "Request official floor plan",
      "Check current unit availability",
      "Receive authorized cost sheet",
    ],
    image: "/images/interior-living.jpg",
  },
  {
    id: "cfg-2bhk",
    code: "PE-2BHK",
    name: "2 BHK Apartment",
    category: "Residential",
    configuration: "2 BHK",
    areaLabel: "Shared on enquiry",
    floorLabel: "Shared on enquiry",
    priceLabel: "Authorized Cost Sheet on Request",
    status: "Enquire",
    description:
      "Residential 2 BHK configuration at Prayag Elysium. Verified dimensions, orientation, floor availability, and payment schedule are provided on request.",
    enquiryHighlights: [
      "Request official floor plan",
      "Check current unit availability",
      "Receive authorized cost sheet",
    ],
    image: "/images/lobby-detail.jpg",
  },
  {
    id: "cfg-3bhk",
    code: "PE-3BHK",
    name: "3 BHK Apartment",
    category: "Residential",
    configuration: "3 BHK",
    areaLabel: "Shared on enquiry",
    floorLabel: "Shared on enquiry",
    priceLabel: "Authorized Cost Sheet on Request",
    status: "Enquire",
    description:
      "Residential 3 BHK configuration at Prayag Elysium for families seeking larger living quarters. All exact specifications are confirmed directly from sanctioned project documents.",
    enquiryHighlights: [
      "Request official floor plan",
      "Check current unit availability",
      "Receive authorized cost sheet",
    ],
    image: "/images/hero-elysium.jpg",
  },
  {
    id: "cfg-shop",
    code: "PE-SHOP",
    name: "Commercial Shops",
    category: "Commercial",
    configuration: "Commercial Shop",
    areaLabel: "Shared on enquiry",
    floorLabel: "Shared on enquiry",
    priceLabel: "Authorized Cost Sheet on Request",
    status: "Enquire",
    description:
      "Commercial shop offering at Prayag Elysium along the Bhavnagar–Sidsar Road corridor near ISKCON Temple and Leela Circle. Contact the sales office for verified frontage details and availability.",
    enquiryHighlights: [
      "Request shop layout sheet",
      "Check frontage availability",
      "Receive authorized commercial cost sheet",
    ],
    image: "/images/commercial-retail.jpg",
  },
];

export const VERIFIED_LANDMARKS = [
  {
    name: "ISKCON Temple",
    relation: "Immediately adjacent to Prayag Elysium",
  },
  {
    name: "Bhavnagar–Sidsar Road",
    relation: "Direct corridor frontage",
  },
  {
    name: "Leela Circle",
    relation: "Nearby arterial landmark",
  },
];

export const CONCEPT_GALLERY = [
  {
    id: "gal-1",
    title: "Architectural Elevation Study",
    category: "Exterior",
    caption: "Proportion, balcony depth, and street-level facade rhythm.",
    image: "/images/hero-elysium.jpg",
  },
  {
    id: "gal-2",
    title: "Residential Living Atmosphere",
    category: "Interior",
    caption: "Daylight balance, stone flooring, and calm wall surfaces.",
    image: "/images/interior-living.jpg",
  },
  {
    id: "gal-3",
    title: "Commercial Frontage Study",
    category: "Commercial",
    caption: "Ground-level glazed retail bays facing the pedestrian promenade.",
    image: "/images/commercial-retail.jpg",
  },
  {
    id: "gal-4",
    title: "Arrival Lobby Study",
    category: "Interior",
    caption: "Stone textures and warm recessed lighting at the entrance threshold.",
    image: "/images/lobby-detail.jpg",
  },
  {
    id: "gal-5",
    title: "Evening Courtyard Study",
    category: "Atmosphere",
    caption: "Shaded outdoor seating and low-glare twilight lighting.",
    image: "/images/amenities-courtyard.jpg",
  },
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  {
    id: "doc-brochure",
    title: "Prayag Elysium — Official Brochure",
    kind: "Brochure",
    configuration: "All Configurations",
    status: "Pending Upload",
    updatedAt: "2026-12-21T10:00:00.000Z",
  },
  {
    id: "doc-cost-1bhk",
    title: "Authorized Cost Sheet — 1 BHK",
    kind: "Cost Sheet",
    configuration: "1 BHK",
    status: "Pending Upload",
    updatedAt: "2026-12-21T10:00:00.000Z",
  },
  {
    id: "doc-cost-2bhk",
    title: "Authorized Cost Sheet — 2 BHK",
    kind: "Cost Sheet",
    configuration: "2 BHK",
    status: "Pending Upload",
    updatedAt: "2026-12-21T10:00:00.000Z",
  },
  {
    id: "doc-cost-3bhk",
    title: "Authorized Cost Sheet — 3 BHK",
    kind: "Cost Sheet",
    configuration: "3 BHK",
    status: "Pending Upload",
    updatedAt: "2026-12-21T10:00:00.000Z",
  },
  {
    id: "doc-cost-shop",
    title: "Authorized Cost Sheet — Commercial Shops",
    kind: "Cost Sheet",
    configuration: "Commercial Shop",
    status: "Pending Upload",
    updatedAt: "2026-12-21T10:00:00.000Z",
  },
  {
    id: "doc-rera",
    title: "RERA Registration Document",
    kind: "RERA",
    configuration: "Project Compliance",
    status: "Pending Upload",
    updatedAt: "2026-12-21T10:00:00.000Z",
  },
];

// Explicitly marked demo records for local CRM testing only.
export const INITIAL_DEMO_LEADS: LeadRecord[] = [
  {
    id: "demo-lead-1",
    fullName: "Sample Residential Prospect",
    mobile: "9879700901",
    interestedProperty: "Prayag Elysium",
    configuration: "2 BHK",
    budgetRange: "Discuss with advisor",
    purchasePurpose: "Self-use",
    timeline: "Within 3 months",
    source: "Site Visit Request",
    status: "Visit Requested",
    priority: "High",
    score: 60,
    scoreReasons: [
      "Site visit request (+35)",
      "Budget provided (+15)",
      "Configuration selected (+10)",
    ],
    notes: "DEMO RECORD — Replace with real database leads in production.",
    possibleDuplicate: false,
    consentWhatsApp: true,
    consentTerms: true,
    consentRecordedAt: "2026-12-21T08:00:00.000Z",
    assignedRep: "Sales Desk A",
    isDemo: true,
    activities: [
      {
        id: "demo-act-1",
        type: "ENQUIRY",
        description: "Demo site visit request created for 2 BHK.",
        actor: "Demo Seed",
        createdAt: "2026-12-21T08:00:00.000Z",
      },
    ],
    createdAt: "2026-12-21T08:00:00.000Z",
    updatedAt: "2026-12-21T08:00:00.000Z",
  },
  {
    id: "demo-lead-2",
    fullName: "Sample Commercial Prospect",
    mobile: "9879700902",
    interestedProperty: "Prayag Elysium",
    configuration: "Commercial Shop",
    purchasePurpose: "Business use",
    timeline: "Within 6 months",
    source: "Cost Sheet Request",
    status: "New",
    priority: "Medium",
    score: 35,
    scoreReasons: ["Cost sheet request (+25)", "Configuration selected (+10)"],
    notes: "DEMO RECORD — Replace with real database leads in production.",
    possibleDuplicate: false,
    consentWhatsApp: false,
    consentTerms: true,
    consentRecordedAt: "2026-12-21T09:15:00.000Z",
    assignedRep: "Sales Desk B",
    isDemo: true,
    activities: [
      {
        id: "demo-act-2",
        type: "ENQUIRY",
        description: "Demo cost sheet request created for Commercial Shop.",
        actor: "Demo Seed",
        createdAt: "2026-12-21T09:15:00.000Z",
      },
    ],
    createdAt: "2026-12-21T09:15:00.000Z",
    updatedAt: "2026-12-21T09:15:00.000Z",
  },
];

export const INITIAL_DEMO_VISITS: SiteVisitRecord[] = [
  {
    id: "demo-visit-1",
    leadId: "demo-lead-1",
    fullName: "Sample Residential Prospect",
    mobile: "9879700901",
    configuration: "2 BHK",
    requestedDate: "2026-12-24",
    timeSlot: "11:30 AM – 12:30 PM IST",
    status: "Requested",
    assignedRep: "Sales Desk A",
    outcomeNotes: "DEMO RECORD — Awaiting admin confirmation.",
    isDemo: true,
    createdAt: "2026-12-21T08:00:00.000Z",
    updatedAt: "2026-12-21T08:00:00.000Z",
  },
];

export const INITIAL_DEMO_WHATSAPP_LOGS: WhatsAppLogRecord[] = [
  {
    id: "demo-wa-1",
    leadId: "demo-lead-1",
    mobile: "9879700901",
    template: "site_visit_requested",
    summary: "DEMO LOG — No real WhatsApp message sent (API credentials not configured).",
    status: "Logged (Demo)",
    createdAt: "2026-12-21T08:01:00.000Z",
  },
];

export const PROJECT_FAQS = [
  {
    q: "What configurations are offered at Prayag Elysium?",
    a: "Prayag Elysium offers 1 BHK, 2 BHK, and 3 BHK residential apartments alongside commercial shops.",
  },
  {
    q: "Where is Prayag Elysium located?",
    a: "Shop No. 4-5-6-7, Prayag Elysium, Besides ISKCON Temple, Bhavnagar–Sidsar Road, Near Leela Circle, Bhavnagar, Gujarat 364002.",
  },
  {
    q: "Is Prayag Elysium RERA registered?",
    a: "Yes, the project is described as RERA registered. Please contact the sales office directly to verify the official registration number and documentation.",
  },
  {
    q: "How can I get the brochure, floor plans, or cost sheet?",
    a: "Submit a brochure or cost sheet request through the website, or message +91 98797 00900 on WhatsApp. Verified pricing is shared directly through authorized cost sheets.",
  },
  {
    q: "How does site visit booking work?",
    a: "Submitting a site visit form creates a Request. Our sales desk will contact you to confirm an available date and time slot before your visit.",
  },
];

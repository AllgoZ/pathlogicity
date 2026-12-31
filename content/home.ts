/**
 * Seed content — every fact below comes from the client concept note
 * (reference/Concept Note for Path Logicity.pdf) or the client's live site
 * (pathlogicity.com, re-crawled 2026-10-15). Anything not supplied is
 * null / placeholder and renders as a labelled slot. Do not add facts here
 * without a client source. Client round 17 sources: prompts/clientv6.md, the two
 * warehouse specification sheets and the brochure (the airport travel time).
 */
import type {
  Benefit,
  ConstraLink,
  Destination,
  Amenity,
  BlogPost,
  GalleryItem,
  HeroScene,
  Initiative,
  Leasing,
  LegalPage,
  MediaAsset,
  MetricData,
  Milestone,
  NavChild,
  NavItem,
  NewsItem,
  Partner,
  ScaleNode,
  SiteSettings,
  Vertical,
  Zone,
} from "@/lib/content/types";

/** The client's specification sheets (client round 17), renamed for download. */
const warehouseSheet = (n: "07" | "17") => ({ label: `Warehouse ${n} Specification Sheet`, url: `/downloads/Path-Logicity-Warehouse-${n}-Specification-Sheet.pdf` });

/** Contact + socials as published on pathlogicity.com (Contact section / footer). */
export const settings: SiteSettings = {
  leasingName: null,
  phone: "+91 98998 80388",
  phoneAlt: "+91 94832 09132",
  whatsapp: null,
  email: "mmlp.blr@pathltd.com",
  brochureUrl: "/downloads/Path-Logicity-Brochure.pdf",
  datasheets: [warehouseSheet("07"), warehouseSheet("17")],
  coordinates: null,
  headOffice: ["76, Mall Road, Mhow, Dr. Ambedkar Nagar", "Indore (M.P.) – 453441, India"],
  // client round 15
  siteAddress: ["Path Logicity — Bengaluru MMLP", "Obalapura / Dobbaspet, adjacent to STRR (NH-648)", "Nelamangala Taluk, Bengaluru Rural, Karnataka – 562111"],
  siteMapUrl: "https://maps.app.goo.gl/oiazpnV54kB3SiqY6",
  socials: [
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/path-logicity/" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/pathlogicity/" },
    { label: "X", icon: "x", href: null },
  ],
};

/** Authority / partner logos, as shown on pathlogicity.com, plus the IGBC mark (igbc.in). */
export const partners: Partner[] = [
  { id: "nhlml", name: "National Highways Logistics Management Limited (NHLML)", role: "NHAI · Ministry of Road Transport & Highways", logo: "/client/partners/nhlml.webp", width: 611, height: 640 },
  // Client round 7: the authorities are National Highways Logistics Management Limited and Bengaluru MMLP Private
  // Limited (RVNL and KIADB removed). No logo or role has been supplied for Bengaluru MMLP yet, so it shows as a name chip.
  { id: "bmpl", name: "Bengaluru MMLP Private Limited", role: "" },
  { id: "igbc", name: "Indian Green Building Council (IGBC)", role: "Green building rating", logo: "/client/partners/igbc.png", width: 420, height: 666 },
];

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Logicity Advantage",
    href: "/logicity-advantage",
    children: [
      { label: "Project at a Glance", href: "/logicity-advantage#at-a-glance", note: "~400 acres, in numbers" },
      { label: "Amenities", href: "/logicity-advantage#amenities", note: "Everything your business needs, and more" },
      { label: "Solutions", href: "/logicity-advantage#solutions", note: "Road · Rail · Air · Ports" },
      { label: "PM Gati Shakti", href: "/logicity-advantage#pm-gati-shakti", note: "Connecting India's logistics future" },
      { label: "Business Value", href: "/logicity-advantage#business-value", note: "Infrastructure that delivers value" },
    ],
  },
  {
    label: "Sustainability",
    href: "/sustainability",
    children: [
      { label: "ESG", href: "/sustainability#esg", note: "IGBC Platinum Pre-Certification" },
      { label: "Business Value", href: "/sustainability#business-value", note: "Infrastructure that delivers value" },
    ],
  },
  { label: "Site Tour", href: "/site-tour" },
  { label: "Blogs", href: "/blogs" },
  // client round 15: "PATH Group" again (it was "About"), with News after it
  { label: "PATH Group", href: "/path-group" },
  { label: "News", href: "/news" },
];

export const hero = {
  headline: ["India's", "Largest", "*Multimodal*", "Logistics Hub"],
  copy: "India’s largest integrated Multimodal Logistics Park Ecosystem on NH-648 (STRR) at Dobbaspet, Bengaluru to move enterprise supply chains faster.",
  location: { primary: "Dobbaspet", secondary: "Bengaluru", roads: ["NH 648", "NH 48", "STRR"] },
  video: {
    slot: "Project Video",
    spec: "Drone aerial of site · 1920×1080 + 4:5 mobile · MP4/WebM · 12–20s loop · ≤6 MB",
    src: null,
    // Client round 9 (reference/images/hero2.png): an aerial photograph of a large warehouse at sunset, resized to 2560 px
    // wide (public/client/hero-v4.webp). The round-8 photograph (hero-v3.webp) is kept in public/client/ but unused.
    poster: "/client/hero-v4.webp",
    alt: "Aerial photograph of a large warehouse with a landscaped forecourt and a roundabout at sunset",
  } satisfies MediaAsset,
  /**
   * The pictures the hero cycles through (round 12: a quiet crossfade, no route board). Road and rail are the client's renders;
   * the client has no airport or port photograph, so Air and ports is one composite (main.webp), labelled as illustrative.
   */
  scenes: [
    { id: "hub", label: "The hub", image: "/client/hero-v4.webp", alt: "Aerial photograph of a large warehouse with a landscaped forecourt and a roundabout at sunset", tag: "Illustrative image", focus: ["50% 50%", "42% 50%"] },
    { id: "road", label: "Road", image: "/client/road-gate.webp", alt: "Render of the Path Logicity entry gate with trucks and cars driving in", tag: "Render", focus: ["50% 50%", "50% 50%"] },
    { id: "rail", label: "Rail", image: "/client/image-1729245560924.webp", alt: "Render of the container yard with a train, rail sidings and gantry cranes", tag: "Render", focus: ["50% 50%", "36% 50%"] },
    { id: "air", label: "Air and ports", image: "/client/main.webp", alt: "An aircraft taking off above a container ship and a truck at a port", tag: "Illustrative image", focus: ["50% 50%", "58% 50%"] },
  ] satisfies HeroScene[],
};

export const scale = {
  metric: { prefix: "~", value: 400, unit: "Acres", label: "" } satisfies MetricData,
  result: ["Integrated", "Logistics", "Ecosystem"],
  nodes: [
    { id: "location", icon: "crosshair", label: "Strategic Location", text: "Dobbaspet, Bengaluru · Direct NH-648 (STRR) frontage", image: "/client/location-dobbaspet.webp", imageNote: "Google Earth" },
    { id: "connectivity", icon: "network", label: "Multimodal Connectivity", text: "Road · 6 Rail Sidings · Airport · Twin Ports", image: "/client/connectivity-ports.webp", imageNote: "Illustrative" },
    { id: "ecosystem", icon: "warehouse", label: "Integrated Ecosystem", text: "Grade-A Warehousing · ICD · Cold Chain · Commercial", image: "/client/ecosystem-park.webp", imageNote: "Illustrative" },
    { id: "legacy", icon: "legacy", label: "Legacy", text: "Three decades of PATH Group infrastructure execution", image: "/client/legacy-path.webp", imageFit: "contain" },
  ] satisfies ScaleNode[],
};

export const zones: Zone[] = [
  {
    id: "warehousing",
    index: "01",
    name: "Warehousing",
    short: "Grade-A space engineered for scale.",
    text: "~5.2 Mn sq. ft. of high-bay warehousing across Built-to-Suit (BTS), multi-user, and temperature-controlled cold storage models—built for FMCG, automotive, pharma, and e-commerce fulfillment.",
    specs: [
      { label: "Warehousing area", value: "~5.2 Mn sq. ft." },
      { label: "Models", value: "Built-to-Suit, multi-user, cold storage" },
      { label: "Built for", value: "FMCG, automotive, pharma, e-commerce" },
    ],
    // From the client's two specification sheets (29.05.2025). Only what both sheets state is listed as common to them.
    // Neither sheet gives power backup, ESFR sprinklers or a dock-to-area ratio, so none is claimed.
    buildings: {
      title: "Warehouse 07 and 17 specifications",
      specs: [
        { label: "Clear height at eave", value: "12 m" },
        { label: "Floor load", value: "10 T/sq. m" },
        { label: "Floor flatness", value: "FM2 industrial concrete" },
        { label: "Docking", value: "Single-side, with dock levellers" },
        { label: "Fire safety", value: "Hydrant / sprinkler and fire detection systems" },
        { label: "Power", value: "3-phase 300 kVA supply, solar panel provision" },
      ],
      units: [
        { name: "Warehouse 07", area: "11,454 sq. m", docks: 12, sheet: warehouseSheet("07") },
        { name: "Warehouse 17", area: "23,848.70 sq. m", docks: 25, sheet: warehouseSheet("17") },
      ],
    },
    media: { slot: "Warehousing", spec: "Site photograph · 3:2", src: "/client/warehouse-7-wide.webp", alt: "Warehouse 7, with yellow, green and blue wall panels, ringed by an access road and trees", credit: "Warehouse 7" },
  },
  {
    id: "rail",
    index: "02",
    name: "Rail Terminal",
    short: "Direct tracks into the heart of the park.",
    text: "A ~40-acre internal rail terminal featuring 6 dedicated sidings linked to the Bengaluru–Hubballi–Mumbai trunk line (3.5 km from Dodbele Station), enabling seamless road-to-rail freight shift.",
    specs: [
      { label: "Terminal area", value: "~40 acres" },
      { label: "Rail sidings", value: "6" },
      { label: "Trunk line", value: "Bengaluru–Hubballi–Mumbai" },
      { label: "Dodbele Station", value: "3.5 km" },
    ],
    media: { slot: "Rail Terminal", spec: "Site photograph · 3:2", src: "/client/rail-icd.webp", alt: "Illustrative picture of a rail terminal: a freight train beside stacked containers and warehouses", credit: "Illustrative" },
  },
  {
    id: "icd",
    index: "03",
    name: "Dry Port / ICD",
    short: "Port-level customs clearance, inland.",
    text: "~0.78 Mn sq. ft. of customs-bonded warehousing and an on-site Inland Container Depot (ICD) with EXIM clearance desks—eliminating port-gate delays and container demurrage.",
    specs: [
      { label: "Customs-bonded warehousing", value: "~0.78 Mn sq. ft." },
      { label: "On site", value: "Inland Container Depot, EXIM clearance desks" },
    ],
    media: { slot: "Dry Port / ICD", spec: "Site photograph · 3:2", src: "/client/image-1729245560924.webp", alt: "Inland Container Depot at Path Logicity" },
  },
  {
    id: "commercial",
    index: "04",
    name: "Commercial",
    short: "Where business meets operations.",
    text: "~1.76 Mn sq. ft. of Grade-A office spaces, retail outlets, and administrative hubs so tenants can house corporate teams, customs brokers, and logistics planners on the same campus.",
    specs: [
      { label: "Commercial space", value: "~1.76 Mn sq. ft." },
      { label: "Uses", value: "Grade-A offices, retail, administrative hubs" },
    ],
    media: { slot: "Commercial", spec: "Render or photograph · 3:2", src: "/client/zone-commercial.webp", alt: "Illustrative photograph of a modern glass office building", credit: "Illustrative" },
  },
  {
    id: "yards",
    index: "05",
    name: "Yards",
    short: "Heavy-duty open storage, organized.",
    text: "Dedicated, paved open yards engineered for containers, automobiles, steel, iron, cement, and oversized industrial cargo with streamlined loading access.",
    media: { slot: "Yards", spec: "Site photograph · 3:2", src: "/client/zone-yards-v3.webp", alt: "Illustrative aerial view of a paved open yard with stacked pipes and pallets beside a warehouse", credit: "Illustrative" },
  },
  {
    id: "roads",
    index: "06",
    name: "Roads",
    short: "The internal network that keeps the hub moving.",
    text: "Wide, heavy-duty internal road corridors with direct frontage on NH-648 (STRR) and seamless access to NH-48—engineered for zero-bottleneck, 24/7 commercial fleet movement.",
    media: { slot: "Roads", spec: "Drone photograph · 3:2", src: "/client/road-gate.webp", alt: "Render of the Path Logicity entry gate and approach road" },
  },
  {
    id: "green",
    index: "07",
    name: "Green Infrastructure",
    short: "Sustainability built into the blueprint.",
    text: "GRIHA-compliant green buffers, rooftop solar-ready structures, rainwater harvesting systems, and integrated waste management designed to support tenant ESG and Scope 3 targets.",
    media: { slot: "Green Infrastructure", spec: "Site photograph · 3:2", src: "/client/ecosystem-park.webp", alt: "Illustrative aerial render of a logistics park with solar roofs and green belts", credit: "Illustrative" },
  },
];

const progressMedia = (n: string, src: string | null, alt: string, credit: string | null): MediaAsset => ({
  slot: "Constra site capture",
  spec: `Milestone ${n} · Constra timelapse (MP4) or progress photo · 16:9`,
  src,
  alt,
  credit,
});

/**
 * Milestones from pathlogicity.com. Media: the client's own imagery where it
 * matches the milestone. CONSTRA collaterals (timelapse / progress photos) are
 * awaited from the client — drop them in public/constra/ and point `src` at
 * them (MP4/WebM plays inline). The in-progress milestone uses representative
 * stock until then and is labelled as such — never presented as the actual site.
 */
export const milestones: Milestone[] = [
  {
    id: "m1",
    status: "completed",
    title: "Master Plan & Statutory Approvals",
    text: "In-principle master plan approval secured under MoRTH’s LEEP & PM Gati Shakti PPP framework.",
    date: null,
    media: progressMedia("01", "/client/warehouse-7.webp", "Warehouse 7, with yellow, green and blue wall panels, ringed by an access road and trees", "Warehouse 7"),
  },
  {
    id: "m2",
    status: "completed",
    title: "Land Development & Core Grading",
    text: "Site preparation, boundary demarcation, and primary internal road corridors established across ~400 acres.",
    date: null,
    media: progressMedia("02", "/client/image-1729245560924.webp", "Render of the container yard with gantry cranes", "Project render"),
  },
  {
    id: "m3",
    status: "in-progress",
    title: "Phase 1 Warehousing & Rail Terminal",
    text: "Construction of initial Grade-A warehousing blocks, utility backbone, and rail siding integration.",
    date: null,
    media: progressMedia("03", "/client/warehouse-17-progress.webp", "Aerial view of Warehouse 17 at Path Logicity, with the access road and surrounding earthworks", "Site photograph · Warehouse 17"),
  },
  {
    id: "m4",
    status: "upcoming",
    title: "Phase 1 Operations & ICD Commissioning",
    text: "Handover of Phase 1 Built-to-Suit / multi-user facilities and commencement of multimodal EXIM operations.",
    date: null,
    media: progressMedia("04", "/client/image-1720613648983.webp", "Aerial render of Path Logicity with the rail terminal and warehousing", "Project render"),
  },
];
export const statusLastUpdated: string | null = null;

export const pathGroup = {
  /** client round 15 */
  intro: "Delivering technically superior, commercially viable infrastructure that creates lasting value for clients, partners, and communities.",
  /** the group's own logo, from pathltd.com (to be confirmed by the client) */
  logo: { src: "/client/path-group/path-logo.png", width: 885, height: 81, alt: "PATH — Prakash Asphaltings and Toll Highways (India) Ltd." },
  headline: { from: "From Building Infrastructure", to: ["To Connecting", "India's *Supply Chains*"] },
  /** The four figures the client gave in round 5: 31 years · 18 states · 6,500 lane km · approximately 6,000 workforce. */
  metrics: [
    { value: 31, unit: "Years", label: "of infrastructure" },
    { value: 18, unit: "States", label: "presence across India" },
    { value: 6500, unit: "Lane KMs", label: "of highways" },
    { prefix: "~", value: 6000, unit: "Workforce", label: "approximately, across the group" },
  ] satisfies MetricData[],
  story:
    "With more than three decades of experience in building India's infrastructure, PATH has evolved from developing critical infrastructure to creating integrated logistics ecosystems for the future.",
  sectors: ["Infrastructure", "Highways", "Logistics"],
  /** "About PATH" — summarised from pathltd.com (About us → Overview, Mission & Vision). */
  about: {
    paragraphs: [
      "Prakash Asphaltings & Toll Highways (India) Limited — PATH — is a diversified infrastructure group based in Mhow, Indore. Starting out as a regional road contractor in the mid-1990s, it has grown into a business that spans highways, tolling, wayside amenities, logistics parks, engineering and defence technology.",
      "Its core work is building and maintaining highways, bridges and toll corridors, delivered through EPC, BOT, HAM and OMT models with in-house teams for design, construction and operations.",
      "Today the group also builds the places that highways lead to: amenity centres along the country's expressways, and Path Logicity, a multimodal logistics park at Dobbaspet, Bengaluru.",
    ],
    mission: "To provide opportunities for growth and enrichment to employees, business partners and local communities, with honesty, fairness and integrity in everything we do.",
    vision: "To be a rapidly growing business organisation that understands both the technical and commercial sides of civil construction, and delivers full satisfaction to customers and employees.",
    /** "Track record" strip — the project counts listed on pathltd.com. Confirm with the client before launch. */
    record: [
      { value: 45, unit: "Toll Plazas", label: "" },
      { value: 30, unit: "Wayside Amenities", label: "" },
      { value: 26, unit: "EPC Projects", label: "" },
      { value: 11, unit: "BOT Projects", label: "" },
      { value: 7, unit: "OMT Projects", label: "" },
      { value: 6, unit: "HAM Projects", label: "" },
      { value: 7, unit: "Rail Over Bridges", label: "" },
      { value: 3, unit: "Multi-storey Parking Facilities", label: "" },
    ] satisfies MetricData[],
    source: { label: "Read the full overview on pathltd.com", href: "https://www.pathltd.com/about-us/overview/" },
  },
  /** A highway photograph (client round 5: "preferably a road or highway image"), supplied by the user on 2026-12-31. Where it was taken is not confirmed, so it stays labelled "Illustrative". */
  photo: {
    slot: "PATH Group Photography",
    spec: "Project photograph · 21:9 · ≥2560px wide",
    src: "/client/path-group/highway-banner.webp",
    alt: "Illustrative aerial view of a divided highway with side carriageways, running through farmland",
    credit: "Illustrative",
  } satisfies MediaAsset,
  /** PATH Legacy — the group's verticals (pathltd.com → Verticals). Replaces the old four-step timeline. */
  verticals: [
    {
      id: "highways",
      brand: "PATH",
      title: "Highway Construction",
      text: "Engineering and design through full EPC delivery, including BOT, HAM and OMT contracts on national corridors.",
      image: { slot: "Highway Construction", spec: "Project photograph · 4:3", src: "/client/path-group/highway-construction.webp", alt: "Aerial view of a highway flyover and junction built by PATH, with farmland on either side" },
      href: "https://www.pathltd.com/verticals/highway-construction/",
    },
    {
      id: "toll",
      brand: "PATH",
      title: "Toll Operations",
      text: "Toll collection and toll management on national highways.",
      image: { slot: "Toll Operations", spec: "Project photograph · 4:5", src: "/client/path-group/toll-plaza.webp", alt: "A PATH toll plaza with FASTag lanes on a national highway" },
      href: "https://www.pathltd.com/verticals/toll-operation/",
    },
    {
      id: "wayside",
      brand: "PATH Recharge",
      title: "Wayside Amenities",
      text: "Highway amenity centres with fuel, EV charging, food courts, washrooms and rest zones, on the Delhi–Mumbai and Eastern Peripheral expressways and more.",
      image: { slot: "Wayside Amenities", spec: "Project photograph · 4:5", src: "/client/path-group/wayside-amenities.webp", alt: "Welcome signage at a PATH Recharge wayside amenity on a national highway" },
      href: "https://www.pathltd.com/verticals/path-recharge/",
    },
    {
      id: "logicity",
      brand: "Path Logicity",
      title: "Logistics Parks",
      text: "A multimodal logistics park at Dobbaspet, Bengaluru: road, rail, warehousing, commercial and an inland container depot in one ecosystem.",
      image: { slot: "Logistics Parks", spec: "Render · 4:5", src: "/client/image-1720613648983.webp", alt: "Aerial render of Path Logicity with the rail terminal and warehousing" },
      href: null,
    },
    {
      id: "engineering",
      brand: "PATH Engineering",
      title: "Road Engineering",
      text: "GFRP rebars, metal crash barriers and road-marking systems for safer highways.",
      image: { slot: "Road Engineering", spec: "Project photograph · 4:5", src: "/client/path-group/engineering.webp", alt: "A curved, lit city flyover at night with vehicles on both carriageways" },
      href: "https://www.pathltd.com/verticals/path-engineering/",
    },
    {
      id: "drones",
      brand: "VU Dynamics",
      title: "Drone Manufacturing",
      text: "Indigenous unmanned aerial systems for defence and industry, with an R&D lab at Mhow and roots in IIT Kanpur.",
      image: { slot: "Drone Manufacturing", spec: "Brand artwork · 4:5", src: "/client/path-group/vu-dynamics.webp", alt: "VU Dynamics, a PATH company, against a blue sky" },
      href: "https://www.pathltd.com/verticals/defence/",
    },
    {
      id: "sports",
      brand: "Majhi Mumbai",
      title: "Sports",
      text: "PATH's franchise in the Indian Street Premier League, the tennis-ball T10 cricket league. Champions in Season 2.",
      image: { slot: "Sports", spec: "Brand artwork · 4:5", src: "/client/path-group/majhi-mumbai.webp", alt: "The Majhi Mumbai team logo over a floodlit cricket stadium" },
      href: "https://www.pathltd.com/verticals/majhi-mumbai/",
    },
    {
      id: "it",
      brand: "PATH",
      title: "IT Solutions",
      text: "Technology and system-integration solutions for infrastructure operations.",
      image: { slot: "IT Solutions", spec: "Illustration · 4:5", src: "/client/path-group/it-solutions.webp", alt: "A hand drawing on a transparent screen of data charts" },
      href: "https://www.pathltd.com/verticals/it-solutions/",
    },
  ] satisfies Vertical[],
};

/**
 * Leased and available space, linked to Constra (client round 5). Every figure is null until the client
 * supplies it or the Constra feed is connected; until then the block shows an enquiry fallback.
 */
export const leasing: Leasing = {
  // client round 15: the three leasing models, by name
  models: ["Built-to-Suit (BTS)", "Multi-User Warehousing", "Customs-Bonded / Cold Storage"],
  totalSqFt: null,
  leasedSqFt: null,
  availableSqFt: null,
  units: [],
  updatedAt: null,
};

/** Constra: the project link and the collaterals we point to. `href: null` until the client supplies the URLs. */
export const constra: { url: string | null; links: ConstraLink[] } = {
  url: "https://constra.bandhoo.com/",
  links: [
    { id: "availability", label: "Leased & available space", text: "Live availability by building and block.", href: null },
    { id: "progress", label: "Site progress", text: "Construction progress captures and timelapses.", href: null },
    { id: "drone", label: "Drone captures", text: "Aerial captures of the park, by date.", href: null },
    { id: "reports", label: "Progress reports", text: "Dated progress reports and updates.", href: null },
  ],
};

/** Project at a glance — exact client facts. `zone` links a callout to the plan. */
export const glance: (MetricData & { id: string; zone: string })[] = [
  { id: "acres", zone: "site", prefix: "~", value: 400, unit: "Acres", label: "of integrated logistics infrastructure" },
  { id: "warehousing", zone: "warehousing", prefix: "~", value: 5.2, decimals: 1, unit: "Mn sq. ft.", label: "Total warehousing area" },
  { id: "commercial", zone: "commercial", prefix: "~", value: 1.76, decimals: 2, unit: "Mn sq. ft.", label: "of commercial space" },
  { id: "rail", zone: "rail", prefix: "~", value: 40, unit: "Acres", label: "dedicated to a state-of-the-art rail terminal" },
  { id: "sidings", zone: "rail", value: 6, unit: "Railway sidings", label: "enabling seamless multimodal movement" },
  { id: "bonded", zone: "icd", prefix: "~", value: 0.78, decimals: 2, unit: "Mn sq. ft.", label: "of customs-bonded infrastructure" },
];

/**
 * §05.5 — the client's own renders (pathlogicity.com), shown on the drawing-to-render stage. Illustrative.
 * "Grade-A warehousing" and "Solar roofs, green belts" were the same image file (image-1729245154858 = …699855), so round 10
 * shows it once with both captions. If the client has a separate solar render, add it back as its own entry.
 */
const render = (src: string, alt: string): MediaAsset => ({ slot: "Render", spec: "Client render · 16:10", src, alt });
const sketch = (name: string) => `/client/renders-sketch/${name}.webp`;
export const renders: GalleryItem[] = [
  { id: "aerial", title: "Warehousing", caption: "Warehouse 7", tag: "Warehouse 7", media: render("/client/warehouse-7-wide.webp", "Warehouse 7, with yellow, green and blue wall panels, ringed by an access road and trees"), sketch: sketch("warehouse-7") },
  { id: "rail", title: "Rail terminal", caption: "Illustrative picture · a freight train at a container terminal", tag: "Illustrative", media: render("/client/rail-icd.webp", "Illustrative picture of a rail terminal: a freight train beside stacked containers and warehouses"), sketch: sketch("rail-icd") },
  { id: "gate", title: "The entry gate", caption: "Arrival from the approach road", media: render("/client/road-gate.webp", "Render of the Path Logicity entry gate"), sketch: sketch("gate") },
  { id: "icd", title: "Container yard & ICD", caption: "Gantry cranes at the inland container depot", media: render("/client/image-1729245560924.webp", "Render of the container yard with gantry cranes"), sketch: sketch("icd") },
  { id: "warehousing", title: "Grade-A warehousing", caption: "~5.2 million sq. ft. total warehousing area · solar roofs and green belts", media: render("/client/image-1729245699855.webp", "Render of Grade-A warehousing rows with rooftop solar and green belts"), sketch: sketch("warehousing") },
];

/**
 * Amenities — copy from the concept note. Photography: only the client's own imagery is used
 * (the truck render and the green-belt render); the rest wait for real site photographs.
 */
export const amenities: Amenity[] = [
  {
    id: "green",
    icon: "green",
    title: "Green & Sustainable", headline: "Built for Net-Zero Readiness",
    text: "Rooftop solar generation, rainwater harvesting, waste recycling, and GRIHA-compliant green design reduce operational footprint and help tenants meet corporate ESG mandates.",
    image: { slot: "Green & Sustainable", spec: "Site photograph · 4:5", src: "/client/image-1729245154858.webp", alt: "Render of warehouses with rooftop solar and green belts" },
  },
  {
    id: "multi",
    icon: "warehouse",
    title: "Multi-Commodity Yards & Cold Storage", headline: "Specialized Cargo & Cold Storage",
    text: "Purpose-built temperature-controlled cold chain units alongside designated open yards for automobiles, steel, cement, and containerized freight—all managed within one park.",
    image: { slot: "Multi Commodity", spec: "Site photograph · 4:3", src: "/client/amenities/multi-commodity.webp", alt: "Aerial photograph of large warehouses with trucks at the loading bays" },
  },
  { id: "food", icon: "food", title: "Food Courts & Canteens", headline: "Food Courts & Hygienic Canteens", text: "Clean, accessible dining spaces and canteens serving nutritious meals around the clock for warehouse staff, corporate teams, and long-haul drivers.", image: { slot: "Food Facility", spec: "Site photograph · 4:3", src: "/client/amenities/food-retail.webp", alt: "A bright staff dining area with a kitchen counter, tables and chairs" } },
  {
    id: "truck",
    icon: "truck",
    title: "Truck Parking & Service Bays", headline: "Dedicated Parking & Service Bays",
    text: "Organized heavy-vehicle parking bays, on-site maintenance and repair workshops, and driver rest dormitories that minimize fleet downtime and improve turnaround times.",
    image: { slot: "Truck Facilities", spec: "Site photograph · 4:5", src: "/client/amenities/truck-bays.webp", alt: "Container lorries parked at the loading bays of a warehouse" },
  },
  { id: "creche", icon: "creche", title: "Crèche", headline: "On-Site Childcare Support", text: "A safe, supervised crèche facility within the campus to support working parents across warehouse, commercial, and administrative teams.", image: { slot: "Crèche", spec: "Site photograph · 4:3", src: "/client/amenities/creche.webp", alt: "A bright children's room with small tables, chairs and bookshelves" } },
  { id: "dispensary", icon: "dispensary", title: "Dispensary", headline: "24/7 Medical & First-Aid Care", text: "An on-site health dispensary equipped for routine check-ups, occupational safety support, and immediate first-aid response for the park workforce and visiting drivers.", image: { slot: "Dispensary", spec: "Site photograph · 4:3", src: "/client/amenities/dispensary.webp", alt: "A pharmacist arranging medicines on dispensary shelves" } },
  { id: "ev", icon: "ev", title: "EV Charging", headline: "Future-Ready Fleet Electrification", text: "Dedicated EV charging stations for commercial delivery vans, passenger vehicles, and internal material-handling fleets—supporting low-emission last-mile operations.", image: { slot: "EV Charging", spec: "Site photograph · 4:3", src: "/client/amenities/ev-charging.webp", alt: "A row of electric cars plugged into charging points" } },
  { id: "fuel", icon: "fuel", title: "Fuel Station", headline: "On-Campus Refueling Convenience", text: "An integrated fuel station inside the park perimeter so commercial fleets refuel without detouring onto external highways, saving transit time and fuel burn.", image: { slot: "Fuel Station", spec: "Site photograph · 4:3", src: "/client/amenities/fuel-station.webp", alt: "Row of fuel pump nozzles at a filling station" } },
  { id: "atm", icon: "atm", title: "ATM & Essential Services", headline: "Everyday Conveniences, On-Site", text: "Banking ATMs, essential retail, and support utilities integrated directly into the logistics ecosystem so your workforce never has to leave the campus for daily needs.", image: { slot: "ATM & Essential Services", spec: "Site photograph · 4:3", src: "/client/amenities/atm-keypad.webp", alt: "A hand pressing the keypad of a cash machine" } },
];

export const destinations: Destination[] = [
  { id: "nh648", name: "NH 648", subtitle: "Adjacent · towards Devanahalli", mode: "road", kind: "corridor", level: "region", distanceKm: null, durationText: null, note: null },
  { id: "nh48", name: "NH 48", subtitle: "Multi-lane · via Nelamangala to Bengaluru", mode: "road", kind: "corridor", level: "region", distanceKm: null, durationText: null, note: null },
  { id: "strr", name: "STRR", subtitle: "4-lane Satellite Town Ring Road · south-west", mode: "road", kind: "corridor", level: "region", distanceKm: null, durationText: null, note: null },
  { id: "sidings", name: "6 Railway Sidings", subtitle: "On-site rail terminal", mode: "rail", kind: "onsite", level: "site", distanceKm: null, durationText: null, note: "~40 acres dedicated to a state-of-the-art rail terminal" },
  { id: "dodbele", name: "Dodbele Railway Station", subtitle: "Nearest railway station", mode: "rail", kind: "destination", level: "region", distanceKm: 3.5, durationText: null, note: null },
  { id: "kia", name: "Kempegowda International Airport", subtitle: "Bengaluru", mode: "air", kind: "destination", level: "region", distanceKm: 55, durationText: "~55 min", note: null },
  { id: "mangalore", name: "Mangalore Port", subtitle: "Port", mode: "port", kind: "destination", level: "india", distanceKm: 339, durationText: null, note: null },
  { id: "chennai", name: "Chennai Port", subtitle: "Port", mode: "port", kind: "destination", level: "india", distanceKm: 376, durationText: null, note: null },
];

export const gatiShakti = {
  headline: ["Connecting India's", "*Logistics Future*"],
  tagline: "Driving India's vision for integrated and efficient logistics.",
  equation: [
    { label: "Road", icon: "road" },
    { label: "Rail", icon: "rail" },
    { label: "Warehousing", icon: "warehouse" },
    { label: "Commercial", icon: "commercial" },
    { label: "ICD", icon: "container" },
  ] as const,
  /** the PM Gati Shakti mark, as supplied in the client's round-15 document */
  logo: { src: "/client/partners/pm-gati-shakti.png", width: 517, height: 179, alt: "PM Gati Shakti, National Master Plan for Multi-Modal Connectivity" },
  /** "Contributing to India's growth story" (client round 15; the note says six points and lists these five) */
  points: [
    "Shifting long-haul freight from congested highways to 6 dedicated on-site rail sidings",
    "Bringing India’s logistics costs closer to the 8–9% global benchmark under PM Gati Shakti & LEEP",
    "Decentralizing industrial traffic between Nelamangala, Dobbaspet, and Tumakuru",
    "Enabling port-to-hinterland EXIM velocity via on-site customs clearance",
    "Catalyzing regional manufacturing, skill development, and local employment",
  ],
  /**
   * The 35 MMLP locations the client listed (PIB release PRID 1737646, checked 2026-12-25). `at` is [longitude, latitude] of
   * the city or, for "North Gujarat" and "North Punjab", a point in the region: for drawing only, not site positions.
   * Bengaluru is this park and is drawn as the hub.
   */
  mmlps: [
    ["Ambala", 76.78, 30.38], ["Bengaluru", 77.24, 13.23], ["Bhatinda", 74.95, 30.21], ["Bhopal", 77.41, 23.26], ["Chennai", 80.27, 13.08],
    ["Coimbatore", 76.96, 11.02], ["Delhi-NCR", 77.21, 28.61], ["Guwahati", 91.74, 26.14], ["Hisar", 75.72, 29.15], ["Hyderabad", 78.49, 17.39],
    ["Indore", 75.86, 22.72], ["Jagatsinghpur", 86.17, 20.26], ["Jaipur", 75.79, 26.91], ["Jammu", 74.86, 32.73], ["Kandla", 70.22, 23.03],
    ["Kochi", 76.27, 9.93], ["Kolkata", 88.36, 22.57], ["Kota", 75.85, 25.18], ["Mumbai", 72.88, 19.08], ["Nagpur", 79.09, 21.15],
    ["Nashik", 73.79, 20.0], ["North Gujarat", 72.4, 23.75], ["North Punjab", 75.35, 31.65], ["Panaji", 73.83, 15.49], ["Patna", 85.14, 25.59],
    ["Pune", 73.86, 18.52], ["Raipur", 81.63, 21.25], ["Rajkot", 70.8, 22.3], ["Sangrur", 75.84, 30.25], ["Solan", 77.1, 30.91],
    ["Sundargarh", 84.03, 22.12], ["Surat", 72.83, 21.17], ["Valsad", 72.93, 20.61], ["Vijayawada", 80.65, 16.51], ["Visakhapatnam", 83.22, 17.69],
  ] as [name: string, lon: number, lat: number][],
  impact: "A logistics ecosystem designed not just for businesses, but for the future of India's economic growth and infrastructure development.",
  mmlp: "Bengaluru is the largest amongst the MMLPs being built currently.",
  /** pathlogicity.com — "The Future of Indian Logistics is here" */
  facts: [
    { prefix: "", value: 35, unit: "MMLPs", label: "to be built under PM Gati Shakti, on the PPP model" },
    { prefix: "₹", value: 46000, unit: "Crores", label: "budgeted investment for MMLPs across the country" },
  ] satisfies MetricData[],
};

export const sustainability = {
  headline: ["Moving Business Forward,", "*Responsibly.*"],
  certification: { body: "IGBC", level: "Platinum", type: "Pre-Certification" },
  initiatives: [
    { id: "solar", icon: "solar", name: "Solar Energy", text: "Rooftop solar-ready Grade-A structures powering cleaner, lower-carbon warehouse operations.", metric: null },
    { id: "rain", icon: "rain", name: "Rainwater Harvesting", text: "Integrated water capture and recharge systems engineered for responsible campus-wide water stewardship.", metric: null },
    { id: "waste", icon: "waste", name: "Waste Management", text: "Structured recycling and circular waste protocols designed to minimize operational landfill impact.", metric: null },
    { id: "ev", icon: "ev", name: "EV Infrastructure", text: "Dedicated charging bays for commercial delivery fleets and internal material-handling vehicles supporting low-emission logistics.", metric: null },
    { id: "efficiency", icon: "efficiency", name: "Resource Efficiency", text: "GRIHA-compliant green architecture, natural daylighting, and road-to-rail modal shift built to help tenants meet Scope 3 ESG targets.", metric: null },
  ] satisfies Initiative[],
  story: ["More efficient infrastructure", "Smarter logistics", "More sustainable growth"],
  media: { slot: "Sustainability Imagery", spec: "Solar / green spaces on site · 4:5", src: "/client/image-1729245154858.webp", alt: "Render of warehouses with rooftop solar and green belts" } satisfies MediaAsset,
};

export const benefits: Benefit[] = [
  { id: "tat", title: "Faster TAT", text: "Integrated infrastructure designed to streamline movement and handling." },
  { id: "cost", title: "Lower Logistics Cost", text: "Multimodal connectivity and integrated facilities designed to improve supply-chain efficiency." },
  { id: "connectivity", title: "Faster Connectivity", text: "Strategic access to highways, rail and major economic centres." },
  { id: "efficiency", title: "Greater Operational Efficiency", text: "Multiple logistics capabilities within one connected ecosystem." },
  { id: "scalability", title: "Scalability", text: "Infrastructure designed to evolve with business requirements." },
];

export const siteTour = {
  title: "Logicity 360",
  kicker: "Inside Logicity",
  chips: ["Explore", "Warehousing", "Rail", "ICD", "Commercial", "Roads", "Green Areas"],
  media: { slot: "3D Site Tour", spec: "Interactive 3D model embed · full-screen viewport", alt: "Interactive 3D model of Path Logicity" } satisfies MediaAsset,
};

/** Real project updates, from the client site. Other tabs show the designed empty state. */
export const news: NewsItem[] = [
  {
    id: "u1",
    type: "update",
    source: "India Warehousing Show, Delhi",
    date: "11–13 Jul 2024",
    headline: "Path Logicity at the India Warehousing Show 2024",
    href: null,
    image: { slot: "Update", spec: "", src: "/client/image-1721036617308.webp", alt: "Path Logicity at the India Warehousing Show 2024, Delhi" },
    placeholder: false,
  },
  {
    id: "u2",
    type: "update",
    source: "Path Logicity",
    date: null,
    headline: "In-principle master plan approval obtained from the concerned authorities",
    href: null,
    image: { slot: "Update", spec: "", src: "/client/image-1721036670474.webp", alt: "Path Logicity warehouse master plan approval" },
    placeholder: false,
  },
  {
    id: "u3",
    type: "update",
    source: "Path Logicity",
    date: null,
    headline: "A long-term vision to harness logistics cost and streamline last-mile delivery",
    href: null,
    image: { slot: "Update", spec: "", src: "/client/image-1721036870213.webp", alt: "Path Logicity long-term logistics infrastructure vision" },
    placeholder: false,
  },
];

/** Blog posts. Empty until the client publishes real articles — never invent any. */
export const blogs: BlogPost[] = [];

/** The client's privacy policy summary (client round 17), word for word. No Terms of Use has been supplied. */
export const privacy: LegalPage = {
  sections: [
    { heading: "Information We Collect", text: "Name, company name, business email, phone number, industry sector, and space requirements submitted voluntarily through our enquiry forms." },
    { heading: "How We Use It", text: "Strictly to process leasing enquiries, schedule site walkthroughs, share requested datasheets, and communicate project updates." },
    { heading: "Data Protection & Retention", text: "Information is stored securely and accessed only by authorized Path Logicity / PATH India Ltd. commercial personnel. We do not sell or rent user data to third parties." },
    { heading: "Your Rights", text: "You may request access to, correction of, or deletion of your submitted contact details at any time by writing to mmlp.blr@pathltd.com." },
  ],
};

export const enquiry = {
  headline: ["Let's Build", "Your", "*Logistics*", "Advantage"],
  copy: ["Tell us about your business requirements.", "Let's explore the right solution at Path Logicity."],
  industries: ["FMCG", "E-commerce", "Retail", "Automotive", "Pharma", "Logistics", "Others"],
};

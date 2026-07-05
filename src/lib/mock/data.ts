export type OrderStatus = "received" | "accepted" | "preparing" | "ready" | "served" | "paid"

export const restaurant = {
  id: "rst_01",
  name: "Eozka Atelier",
  address: "18 Market Street, New York, NY",
  currency: "USD",
  service: "Dinner",
  occupancy: 82,
}

export const orders = [
  {
    id: "ORD-1048",
    table: "T12",
    guest: "Maya Chen",
    phone: "+1 (212) 555-0198",
    status: "preparing",
    channel: "Dine-in",
    priority: "High",
    server: "Ava Brooks",
    chef: "Marco Silva",
    total: 128.5,
    subtotal: 116.82,
    tax: 11.68,
    tip: 24,
    paid: false,
    payment: "Card pre-auth",
    items: [
      { name: "Tuna crudo", qty: 2, station: "Cold", price: 18, status: "ready" },
      { name: "Aged ribeye", qty: 1, station: "Grill", price: 64, status: "preparing" },
      { name: "Charred broccolini", qty: 1, station: "Hot", price: 14, status: "accepted" },
      { name: "Yuzu spritz", qty: 2, station: "Bar", price: 12, status: "ready" },
    ],
    notes: "Guest prefers courses paced slowly. Ribeye medium rare.",
    createdAt: "7:18 PM",
    elapsedMinutes: 17,
    targetMinutes: 24,
    history: [
      { title: "Order received", description: "Server sent 6 items from table T12.", time: "7:18 PM" },
      { title: "Accepted by kitchen", description: "Marco accepted grill and hot station items.", time: "7:20 PM" },
      { title: "Cooking started", description: "Ribeye moved to grill.", time: "7:25 PM" },
    ],
  },
  {
    id: "ORD-1047",
    table: "T04",
    guest: "Ethan Ward",
    phone: "+1 (646) 555-0114",
    status: "ready",
    channel: "Dine-in",
    priority: "Normal",
    server: "Liam Patel",
    chef: "Nora Kim",
    total: 86.25,
    subtotal: 78.41,
    tax: 7.84,
    tip: 16,
    paid: false,
    payment: "Open check",
    items: [
      { name: "Burrata", qty: 1, station: "Cold", price: 19, status: "ready" },
      { name: "Saffron risotto", qty: 2, station: "Hot", price: 28, status: "ready" },
    ],
    notes: "No shellfish allergy confirmed.",
    createdAt: "7:24 PM",
    elapsedMinutes: 11,
    targetMinutes: 18,
    history: [
      { title: "Order received", description: "Table T04 sent mains only.", time: "7:24 PM" },
      { title: "Ready to serve", description: "Hot station completed all dishes.", time: "7:35 PM" },
    ],
  },
  {
    id: "ORD-1046",
    table: "Bar 2",
    guest: "Priya Shah",
    phone: "+1 (917) 555-0133",
    status: "served",
    channel: "Bar",
    priority: "Normal",
    server: "Mia Torres",
    chef: "Bar team",
    total: 42,
    subtotal: 38.18,
    tax: 3.82,
    tip: 8,
    paid: true,
    payment: "Visa ending 8842",
    items: [
      { name: "Yuzu spritz", qty: 2, station: "Bar", price: 12, status: "served" },
      { name: "Truffle fries", qty: 1, station: "Hot", price: 14, status: "served" },
    ],
    notes: "Guest seated at bar corner.",
    createdAt: "7:08 PM",
    elapsedMinutes: 27,
    targetMinutes: 16,
    history: [
      { title: "Order received", description: "Bar snacks and drinks entered.", time: "7:08 PM" },
      { title: "Served", description: "Items delivered to Bar 2.", time: "7:24 PM" },
      { title: "Payment captured", description: "Card payment approved.", time: "7:35 PM" },
    ],
  },
  {
    id: "ORD-1045",
    table: "T09",
    guest: "Noah Rivera",
    phone: "+1 (332) 555-0167",
    status: "received",
    channel: "Dine-in",
    priority: "High",
    server: "Ava Brooks",
    chef: "Unassigned",
    total: 212.9,
    subtotal: 193.55,
    tax: 19.35,
    tip: 0,
    paid: false,
    payment: "Open check",
    items: [
      { name: "Chef tasting menu", qty: 3, station: "Expo", price: 56, status: "received" },
      { name: "Oyster supplement", qty: 3, station: "Cold", price: 8, status: "received" },
      { name: "Sparkling water", qty: 2, station: "Bar", price: 6, status: "received" },
    ],
    notes: "Birthday dessert after mains. One vegetarian tasting menu.",
    createdAt: "7:31 PM",
    elapsedMinutes: 4,
    targetMinutes: 28,
    history: [
      { title: "Order received", description: "Large party order awaiting kitchen acceptance.", time: "7:31 PM" },
    ],
  },
  {
    id: "ORD-1044",
    table: "Takeout",
    guest: "Sophia Lee",
    phone: "+1 (718) 555-0171",
    status: "accepted",
    channel: "Takeout",
    priority: "Normal",
    server: "Host stand",
    chef: "Nora Kim",
    total: 74.4,
    subtotal: 68.2,
    tax: 6.2,
    tip: 5,
    paid: true,
    payment: "Apple Pay",
    items: [
      { name: "Saffron risotto", qty: 1, station: "Hot", price: 28, status: "accepted" },
      { name: "Roasted carrots", qty: 1, station: "Hot", price: 16, status: "accepted" },
      { name: "Chocolate tart", qty: 2, station: "Pastry", price: 12, status: "accepted" },
    ],
    notes: "Pickup at 8:05 PM. Package tart separately.",
    createdAt: "7:29 PM",
    elapsedMinutes: 6,
    targetMinutes: 22,
    history: [
      { title: "Order received", description: "Paid takeout order entered.", time: "7:29 PM" },
      { title: "Accepted by kitchen", description: "Hot and pastry stations acknowledged.", time: "7:30 PM" },
    ],
  },
] satisfies Record<string, unknown>[]

export const tables = [
  { id: "T01", seats: 2, status: "available", server: "Ava" },
  { id: "T04", seats: 4, status: "seated", server: "Liam" },
  { id: "T09", seats: 6, status: "seated", server: "Mia" },
  { id: "T12", seats: 4, status: "preparing", server: "Ava" },
]

export const customers = [
  { id: "CUS-001", name: "Maya Chen", visits: 18, spend: 2460, preference: "Window table" },
  { id: "CUS-002", name: "Ethan Ward", visits: 7, spend: 840, preference: "No shellfish" },
  { id: "CUS-003", name: "Priya Shah", visits: 22, spend: 3120, preference: "Bar seating" },
]

export const staff = [
  { id: "STF-01", name: "Ava Brooks", role: "Captain", shift: "5 PM - 12 AM", status: "active" },
  { id: "STF-02", name: "Marco Silva", role: "Sous Chef", shift: "4 PM - 11 PM", status: "active" },
  { id: "STF-03", name: "Mia Torres", role: "Server", shift: "6 PM - 1 AM", status: "active" },
]

export const inventory = [
  { id: "INV-01", item: "Aged ribeye", category: "Protein", stock: 12, par: 28, unit: "kg", status: "low", supplier: "Prime Meats Co.", cost: 38, usage: 18, waste: 2, forecast: 34 },
  { id: "INV-02", item: "Burrata", category: "Dairy", stock: 28, par: 24, unit: "pcs", status: "available", supplier: "Luna Dairy", cost: 6, usage: 14, waste: 1, forecast: 22 },
  { id: "INV-03", item: "Yuzu juice", category: "Pantry", stock: 4, par: 14, unit: "ltr", status: "low", supplier: "East Market", cost: 12, usage: 9, waste: 0.5, forecast: 16 },
  { id: "INV-04", item: "Carnaroli rice", category: "Dry Goods", stock: 34, par: 30, unit: "kg", status: "available", supplier: "Milano Imports", cost: 5, usage: 11, waste: 0.2, forecast: 26 },
  { id: "INV-05", item: "Sparkling wine", category: "Beverage", stock: 18, par: 20, unit: "btl", status: "watch", supplier: "Cellar House", cost: 16, usage: 7, waste: 0, forecast: 24 },
]

export const reservations = [
  { id: "RES-91", guest: "Olivia Stone", party: 4, time: "7:30 PM", status: "confirmed" },
  { id: "RES-92", guest: "Daniel Kim", party: 2, time: "8:00 PM", status: "confirmed" },
  { id: "RES-93", guest: "Sophia Lee", party: 6, time: "8:45 PM", status: "pending" },
]

export const reports = {
  revenueToday: 18420,
  ordersToday: 146,
  customersToday: 312,
  reservationsToday: 38,
  revenueChart: [
    { label: "Mon", value: 14200 },
    { label: "Tue", value: 15800 },
    { label: "Wed", value: 13100 },
    { label: "Thu", value: 17600 },
    { label: "Fri", value: 22400 },
    { label: "Sat", value: 26800 },
    { label: "Sun", value: 18420 },
  ],
  ordersChart: [
    { label: "Dine", value: 84 },
    { label: "Take", value: 31 },
    { label: "Delivery", value: 23 },
    { label: "Bar", value: 18 },
  ],
  peakHours: [
    { label: "5p", value: 22 },
    { label: "6p", value: 48 },
    { label: "7p", value: 86 },
    { label: "8p", value: 92 },
    { label: "9p", value: 58 },
    { label: "10p", value: 31 },
  ],
}

export const activity = [
  { title: "Order ORD-1048 moved to fire", description: "Kitchen accepted 5 items for table T12.", time: "2m" },
  { title: "Inventory alert", description: "Aged ribeye dropped below par level.", time: "8m" },
  { title: "Reservation seated", description: "Olivia Stone party of 4 seated at T04.", time: "14m" },
  { title: "Payment captured", description: "ORD-1046 closed with card payment.", time: "18m" },
]

export type FloorTableState = "available" | "occupied" | "reserved" | "cleaning" | "billing"

export type FloorTable = {
  id: string
  label: string
  seats: number
  shape: "round" | "square" | "booth"
  x: number
  y: number
  state: FloorTableState
  guests: number
  waiter: string
  timer: number
  orderId?: string
  bill: number
  notes: string
}

export const floorTables: FloorTable[] = [
  { id: "tbl-01", label: "T01", seats: 2, shape: "round", x: 12, y: 18, state: "available", guests: 0, waiter: "Ava", timer: 0, bill: 0, notes: "Window two-top." },
  { id: "tbl-04", label: "T04", seats: 4, shape: "square", x: 38, y: 20, state: "occupied", guests: 4, waiter: "Liam", timer: 42, orderId: "ORD-1047", bill: 86.25, notes: "No shellfish allergy." },
  { id: "tbl-09", label: "T09", seats: 6, shape: "booth", x: 62, y: 48, state: "reserved", guests: 0, waiter: "Ava", timer: 8, orderId: "ORD-1045", bill: 212.9, notes: "Birthday party arriving soon." },
  { id: "tbl-12", label: "T12", seats: 4, shape: "square", x: 22, y: 58, state: "occupied", guests: 4, waiter: "Ava", timer: 27, orderId: "ORD-1048", bill: 128.5, notes: "Pace courses slowly." },
  { id: "tbl-15", label: "T15", seats: 2, shape: "round", x: 78, y: 18, state: "billing", guests: 2, waiter: "Mia", timer: 64, bill: 74.4, notes: "Check dropped." },
  { id: "bar-02", label: "Bar 2", seats: 2, shape: "booth", x: 76, y: 72, state: "cleaning", guests: 0, waiter: "Mia", timer: 5, orderId: "ORD-1046", bill: 42, notes: "Reset bar corner." },
]

export type Reservation = {
  id: string
  guest: string
  phone: string
  party: number
  date: string
  time: string
  table: string
  status: "confirmed" | "pending" | "seated" | "waitlist"
  notes: string
}

export const reservationBook: Reservation[] = [
  { id: "RES-201", guest: "Olivia Stone", phone: "+1 (212) 555-0156", party: 4, date: "2026-07-05", time: "7:30 PM", table: "T04", status: "seated", notes: "Anniversary." },
  { id: "RES-202", guest: "Daniel Kim", phone: "+1 (646) 555-0142", party: 2, date: "2026-07-05", time: "8:00 PM", table: "T01", status: "confirmed", notes: "Quiet corner." },
  { id: "RES-203", guest: "Sophia Lee", phone: "+1 (917) 555-0188", party: 6, date: "2026-07-05", time: "8:45 PM", table: "T09", status: "pending", notes: "Vegetarian tasting menu." },
  { id: "RES-204", guest: "Mateo Cruz", phone: "+1 (332) 555-0182", party: 3, date: "2026-07-06", time: "6:45 PM", table: "T12", status: "confirmed", notes: "High chair." },
]

export type MenuItem = {
  id: string
  name: string
  category: string
  description: string
  image: string
  price: number
  active: boolean
  variants: { name: string; price: number }[]
  addOns: { name: string; price: number }[]
  tags: string[]
}

export const menuCatalog: MenuItem[] = [
  {
    id: "mnu-01",
    name: "Tuna crudo",
    category: "Starters",
    description: "Yellowfin tuna, citrus kosho, cucumber, toasted sesame.",
    image: "linear-gradient(135deg, #0f766e, #f59e0b)",
    price: 18,
    active: true,
    variants: [{ name: "Classic", price: 0 }, { name: "Chef portion", price: 8 }],
    addOns: [{ name: "Avocado", price: 3 }, { name: "Caviar bump", price: 12 }],
    tags: ["gluten-free", "signature"],
  },
  {
    id: "mnu-02",
    name: "Aged ribeye",
    category: "Mains",
    description: "Dry-aged ribeye, smoked marrow jus, sea salt fries.",
    image: "linear-gradient(135deg, #7f1d1d, #292524)",
    price: 64,
    active: true,
    variants: [{ name: "300g", price: 0 }, { name: "450g", price: 24 }],
    addOns: [{ name: "Truffle butter", price: 6 }, { name: "Peppercorn sauce", price: 4 }],
    tags: ["grill", "premium"],
  },
  {
    id: "mnu-03",
    name: "Saffron risotto",
    category: "Mains",
    description: "Carnaroli rice, saffron, parmesan, preserved lemon.",
    image: "linear-gradient(135deg, #ca8a04, #fef3c7)",
    price: 28,
    active: true,
    variants: [{ name: "Regular", price: 0 }, { name: "With scallops", price: 14 }],
    addOns: [{ name: "Extra parmesan", price: 3 }, { name: "Black truffle", price: 10 }],
    tags: ["vegetarian"],
  },
  {
    id: "mnu-04",
    name: "Chocolate tart",
    category: "Desserts",
    description: "Single-origin chocolate, espresso cream, cocoa nib.",
    image: "linear-gradient(135deg, #3f1d0b, #a16207)",
    price: 12,
    active: true,
    variants: [{ name: "Slice", price: 0 }, { name: "A la mode", price: 4 }],
    addOns: [{ name: "Sea salt caramel", price: 2 }, { name: "Extra cream", price: 2 }],
    tags: ["dessert"],
  },
  {
    id: "mnu-05",
    name: "Yuzu spritz",
    category: "Drinks",
    description: "Yuzu, sparkling wine, basil, tonic lift.",
    image: "linear-gradient(135deg, #65a30d, #e0f2fe)",
    price: 12,
    active: true,
    variants: [{ name: "Mocktail", price: -2 }, { name: "Cocktail", price: 0 }],
    addOns: [{ name: "Extra citrus", price: 1 }, { name: "Premium pour", price: 5 }],
    tags: ["bar"],
  },
]

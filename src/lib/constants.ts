export const APP_NAME = "Eozka DineOS"
export const APP_DESCRIPTION = "Premium Restaurant Management System"
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
export const APP_VERSION = "1.0.0"

export const APP_ROUTES = {
  auth: {
    login: "/login",
    register: "/register",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",
  },
  dashboard: {
    root: "/dashboard",
    overview: "/dashboard",
    tables: "/dashboard/tables",
    tablesNew: "/dashboard/tables/new",
    tablesEdit: (id: string) => `/dashboard/tables/${id}/edit`,
    orders: "/dashboard/orders",
    ordersNew: "/dashboard/orders/new",
    ordersView: (id: string) => `/dashboard/orders/${id}`,
    menu: "/dashboard/menu",
    menuCategories: "/dashboard/menu/categories",
    menuItems: "/dashboard/menu/items",
    menuItemsNew: "/dashboard/menu/items/new",
    menuItemsEdit: (id: string) => `/dashboard/menu/items/${id}/edit`,
    staff: "/dashboard/staff",
    staffNew: "/dashboard/staff/new",
    staffEdit: (id: string) => `/dashboard/staff/${id}/edit`,
    analytics: "/dashboard/analytics",
    settings: "/dashboard/settings",
    settingsProfile: "/dashboard/settings/profile",
    settingsRestaurant: "/dashboard/settings/restaurant",
    settingsStaff: "/dashboard/settings/staff",
    settingsIntegrations: "/dashboard/settings/integrations",
    settingsBilling: "/dashboard/settings/billing",
  },
  api: {
    auth: "/api/auth",
    tables: "/api/tables",
    orders: "/api/orders",
    menu: "/api/menu",
    staff: "/api/staff",
    analytics: "/api/analytics",
    settings: "/api/settings",
  },
} as const

export const TABLE_STATUSES = {
  available: { label: "Available", color: "green", icon: "table" },
  occupied: { label: "Occupied", color: "red", icon: "users" },
  reserved: { label: "Reserved", color: "blue", icon: "calendar" },
  cleaning: { label: "Cleaning", color: "yellow", icon: "sparkles" },
  maintenance: { label: "Maintenance", color: "gray", icon: "wrench" },
} as const

export const ORDER_STATUSES = {
  pending: { label: "Pending", color: "yellow", icon: "clock" },
  confirmed: { label: "Confirmed", color: "blue", icon: "check-circle" },
  preparing: { label: "Preparing", color: "orange", icon: "chef-hat" },
  ready: { label: "Ready", color: "green", icon: "check-circle-2" },
  served: { label: "Served", color: "purple", icon: "plate" },
  completed: { label: "Completed", color: "green", icon: "check" },
  cancelled: { label: "Cancelled", color: "red", icon: "x-circle" },
  refunded: { label: "Refunded", color: "gray", icon: "rotate-ccw" },
} as const

export const PAYMENT_STATUSES = {
  pending: { label: "Pending", color: "yellow" },
  partial: { label: "Partial", color: "orange" },
  paid: { label: "Paid", color: "green" },
  refunded: { label: "Refunded", color: "gray" },
  failed: { label: "Failed", color: "red" },
} as const

export const STAFF_ROLES = {
  owner: { label: "Owner", permissions: ["all"] },
  manager: { label: "Manager", permissions: ["manage_staff", "manage_menu", "view_analytics", "manage_tables", "manage_orders"] },
  supervisor: { label: "Supervisor", permissions: ["manage_staff", "manage_tables", "manage_orders"] },
  server: { label: "Server", permissions: ["manage_tables", "manage_orders"] },
  host: { label: "Host", permissions: ["manage_tables"] },
  kitchen: { label: "Kitchen", permissions: ["manage_orders"] },
  bartender: { label: "Bartender", permissions: ["manage_orders"] },
  cashier: { label: "Cashier", permissions: ["manage_orders"] },
} as const

export const MENU_CATEGORIES = {
  appetizers: { label: "Appetizers", icon: "utensils" },
  mains: { label: "Main Courses", icon: "utensils-crossed" },
  desserts: { label: "Desserts", icon: "ice-cream" },
  beverages: { label: "Beverages", icon: "cup-soda" },
  alcohol: { label: "Alcoholic Drinks", icon: "wine" },
  specials: { label: "Specials", icon: "star" },
} as const

export const TABLE_SHOR_KEYS = {
  user: "dineos-user",
  restaurant: "dineos-restaurant",
  theme: "dineos-theme",
  sidebar: "dineos-sidebar",
  tableLayout: "dineos-table-layout",
} as const

export const PAGINATION = {
  defaultPageSize: 25,
  pageSizeOptions: [10, 25, 50, 100],
} as const

export const DATE_FORMATS = {
  short: "MMM d, yyyy",
  long: "MMMM d, yyyy",
  time: "h:mm a",
  dateTime: "MMM d, yyyy h:mm a",
  iso: "yyyy-MM-dd'T'HH:mm:ss",
} as const

export const VALIDATION = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\+?[\d\s-]{10,}$/,
  password: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
  },
} as const

export const ANIMATION_DURATION = {
  fast: 150,
  normal: 200,
  slow: 300,
} as const

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const
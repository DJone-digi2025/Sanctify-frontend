export const ROUTES = {
  DASHBOARD: '/',
  
  // Main Category
  MEDIA: '/media',
  GALLERY: '/gallery',
  MEMBERS: '/members',
  
  // Community Category
  ANNOUNCEMENTS: '/announcements',
  SACRAMENTS: '/sacraments',
  SUNDAY_SCHOOL: '/sunday-school',
  
  // Operations
  ASSETS: '/assets',
  FINANCE: '/finance',
  
  // Authentication
  LOGIN: '/login',
  REGISTER: '/register',
} as const;

export type RoutePath = typeof ROUTES[keyof typeof ROUTES];

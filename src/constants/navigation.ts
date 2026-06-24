import { ROUTES } from './routes';

export interface NavigationSubItem {
  title: string;
  path: string;
  iconName?: string;
}

export interface NavigationItem {
  title: string;
  path?: string; // Optional if it has sub-items
  iconName: string;
  items?: NavigationSubItem[]; // Support for nested modules
}

export interface NavigationCategory {
  category: string;
  items: NavigationItem[];
}

export const NAVIGATION_STRUCTURE: NavigationCategory[] = [
  {
    category: '', // Top-level dashboard without subcategory label
    items: [
      {
        title: 'Dashboard',
        path: ROUTES.DASHBOARD,
        iconName: 'Dashboard',
      },
    ],
  },
  {
    category: 'Main',
    items: [
      {
        title: 'Media',
        path: ROUTES.MEDIA,
        iconName: 'PlayCircle',
      },
      {
        title: 'Gallery',
        path: ROUTES.GALLERY,
        iconName: 'Image',
      },
      {
        title: 'Members',
        path: ROUTES.MEMBERS,
        iconName: 'People',
      },
    ],
  },
  {
    category: 'Community',
    items: [
      {
        title: 'Announcements',
        path: ROUTES.ANNOUNCEMENTS,
        iconName: 'Campaign',
      },
      {
        title: 'Sacraments',
        path: ROUTES.SACRAMENTS,
        iconName: 'Church',
      },
      {
        title: 'Sunday School',
        path: ROUTES.SUNDAY_SCHOOL,
        iconName: 'School',
      },
    ],
  },
  {
    category: 'Operations',
    items: [
      {
        title: 'Assets',
        path: ROUTES.ASSETS,
        iconName: 'AccountBalance',
      },
      {
        title: 'Finance',
        path: ROUTES.FINANCE,
        iconName: 'AttachMoney',
      },
    ],
  },
  {
    category: 'Authentication',
    items: [
      {
        title: 'Login Page',
        path: ROUTES.LOGIN,
        iconName: 'Login',
      },
      {
        title: 'Register Page',
        path: ROUTES.REGISTER,
        iconName: 'PersonAdd',
      },
    ],
  },
];

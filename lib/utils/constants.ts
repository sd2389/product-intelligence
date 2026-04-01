// Application constants

export const APP_CONFIG = {
  name: 'Product Intelligence Platform',
  version: '1.0.0',
  description: 'A comprehensive product management intelligence platform',
  author: 'Smit Desai',
  url: 'https://product-intelligence.vercel.app'
};

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  FEEDBACK: '/feedback',
  ROADMAP: '/roadmap',
  ANALYTICS: '/dashboard',
  SETTINGS: '/settings'
};

export const API_ENDPOINTS = {
  ANALYTICS: '/api/analytics',
  FEEDBACK: '/api/feedback',
  ROADMAP: '/api/roadmap',
  USERS: '/api/users',
  METRICS: '/api/metrics'
};

export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
} as const;

export const STATUS_OPTIONS = {
  NEW: 'new',
  REVIEWED: 'reviewed',
  IN_PROGRESS: 'in-progress',
  RESOLVED: 'resolved',
  PLANNED: 'planned',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const;

export const MOSCOW_PRIORITIES = {
  MUST: 'must',
  SHOULD: 'should',
  COULD: 'could',
  WONT: 'wont'
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  PM: 'pm',
  DEVELOPER: 'developer',
  STAKEHOLDER: 'stakeholder'
} as const;

export const SENTIMENT_OPTIONS = {
  POSITIVE: 'positive',
  NEGATIVE: 'negative',
  NEUTRAL: 'neutral'
} as const;

export const CHART_COLORS = {
  PRIMARY: '#3B82F6',
  SUCCESS: '#10B981',
  WARNING: '#F59E0B',
  ERROR: '#EF4444',
  INFO: '#06B6D4',
  PURPLE: '#8B5CF6',
  PINK: '#EC4899',
  LIME: '#84CC16'
};

export const CHART_COLOR_PALETTE = [
  '#3B82F6', // blue
  '#10B981', // emerald
  '#F59E0B', // amber
  '#EF4444', // red
  '#8B5CF6', // violet
  '#EC4899', // pink
  '#06B6D4', // cyan
  '#84CC16', // lime
  '#F97316', // orange
  '#6366F1'  // indigo
];

export const DATE_FORMATS = {
  SHORT: 'MMM dd, yyyy',
  LONG: 'MMMM dd, yyyy',
  DATETIME: 'MMM dd, yyyy HH:mm',
  TIME: 'HH:mm',
  ISO: 'yyyy-MM-dd'
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100
};

export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_FEEDBACK_LENGTH: 1000,
  MAX_TITLE_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 500
};

export const FEATURE_CATEGORIES = [
  'UI/UX',
  'Performance',
  'Security',
  'Integration',
  'Analytics',
  'Mobile',
  'API',
  'Database',
  'Authentication',
  'Reporting'
];

export const FEEDBACK_CATEGORIES = [
  'Bug Report',
  'Feature Request',
  'UI/UX',
  'Performance',
  'Security',
  'Integration',
  'Documentation',
  'Support',
  'General'
];

export const ROADMAP_TAGS = [
  'analytics',
  'dashboard',
  'reporting',
  'mobile',
  'ux',
  'redesign',
  'performance',
  'security',
  'integration',
  'api'
];

export const EFFORT_ESTIMATES = {
  SMALL: { min: 1, max: 3, label: 'Small (1-3 days)' },
  MEDIUM: { min: 4, max: 8, label: 'Medium (4-8 days)' },
  LARGE: { min: 9, max: 20, label: 'Large (9-20 days)' },
  XLARGE: { min: 21, max: 100, label: 'X-Large (21+ days)' }
};

export const BUSINESS_VALUE_SCALE = {
  1: 'Very Low',
  2: 'Low',
  3: 'Medium',
  4: 'High',
  5: 'Very High',
  6: 'Critical',
  7: 'Strategic',
  8: 'Game Changer',
  9: 'Market Leader',
  10: 'Revolutionary'
};

export const RICE_SCORING = {
  REACH: {
    1: 'Very Few (1-10 users)',
    2: 'Few (11-50 users)',
    3: 'Some (51-200 users)',
    4: 'Many (201-1000 users)',
    5: 'Most (1000+ users)'
  },
  IMPACT: {
    1: 'Minimal',
    2: 'Low',
    3: 'Medium',
    4: 'High',
    5: 'Massive'
  },
  CONFIDENCE: {
    1: 'Low (50%)',
    2: 'Medium-Low (60%)',
    3: 'Medium (70%)',
    4: 'Medium-High (80%)',
    5: 'High (90%+)'
  },
  EFFORT: {
    1: 'Very Low (1-2 days)',
    2: 'Low (3-5 days)',
    3: 'Medium (1-2 weeks)',
    4: 'High (3-4 weeks)',
    5: 'Very High (1+ months)'
  }
};

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

export const STORAGE_KEYS = {
  USER_PREFERENCES: 'user_preferences',
  DASHBOARD_SETTINGS: 'dashboard_settings',
  FILTERS: 'filters',
  THEME: 'theme'
};

export const THEME_OPTIONS = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
};

export const BREAKPOINTS = {
  SM: '640px',
  MD: '768px',
  LG: '1024px',
  XL: '1280px',
  '2XL': '1536px'
};

export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
};

export const Z_INDEX = {
  DROPDOWN: 1000,
  STICKY: 1020,
  FIXED: 1030,
  MODAL_BACKDROP: 1040,
  MODAL: 1050,
  POPOVER: 1060,
  TOOLTIP: 1070,
  TOAST: 1080
};








































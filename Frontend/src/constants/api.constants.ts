export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1';

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    ME: '/auth/me',
  },
  USERS: {
    PROFILE: '/users/profile',
  },
  URLS: {
    BASE: '/urls',
    REDIRECT: (code: string) => `/urls/r/${code}`,
    INFO: (code: string) => `/urls/info/${code}`,
    BY_ID: (id: string) => `/urls/${id}`,
  },
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'url_shortener_auth_token',
  USER_DATA: 'url_shortener_user_data',
  THEME: 'url_shortener_theme',
} as const;

export const APP_CONFIG = {
  APP_NAME: import.meta.env.VITE_APP_NAME || 'ShortLink Pro',
  REDIRECT_BASE:
    import.meta.env.VITE_REDIRECT_BASE_URL ||
    `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1'}/urls/r`,
} as const;

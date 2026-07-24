export const STORAGE_KEYS = {
  AUTH_TOKEN: 'url_shortener_auth_token',
  USER_DATA: 'url_shortener_user_data',
  THEME: 'url_shortener_theme',
} as const;

export const APP_CONFIG = {
  APP_NAME: 'ShortLink Pro',
  REDIRECT_BASE: 'http://localhost:4000/api/v1/urls/r',
} as const;

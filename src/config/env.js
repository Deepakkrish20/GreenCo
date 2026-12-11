/**
 * Centralized environment configuration read from Vite's import.meta.env.
 */
export const env = {
  appName: import.meta.env.VITE_APP_NAME || 'GreenCo',
  appUrl: import.meta.env.VITE_APP_URL || 'https://greenco.in',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  enableSmoothScroll: import.meta.env.VITE_ENABLE_SMOOTH_SCROLL !== 'false',
  enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};

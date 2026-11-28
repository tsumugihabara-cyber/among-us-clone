const BACKEND_URL = 'https://among-us-r18-gniyorugame.onrender.com/';

export function getBackendBase() {
  return BACKEND_URL;
}

export function getSocketUrl() {
  return BACKEND_URL;
}

export function apiUrl(path) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${BACKEND_URL}${cleanPath}`;
}

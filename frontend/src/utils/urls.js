export function getBackendBase() {
  return '';
}

export function getSocketUrl() {
  return undefined;
}

export function apiUrl(path) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return cleanPath;
}

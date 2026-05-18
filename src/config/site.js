export const SITE_NAME = 'See in the Sky';
export const SITE_URL = 'https://seeinthesky.com';
export const CONTACT_EMAIL = 'contact@seeinthesky.com';

export function absoluteUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

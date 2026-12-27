import { wedding } from './config';

/** `code` goes in the link's ?to= parameter; "Dear" adds nothing to the name, so it has none. */
export const PREFIXES = [
  { label: 'Mr.', code: 'mr', format: (n: string) => `Mr. ${n}` },
  { label: 'Mrs.', code: 'mrs', format: (n: string) => `Mrs. ${n}` },
  { label: 'Miss', code: 'miss', format: (n: string) => `Miss ${n}` },
  { label: 'Mr. & Mrs.', code: 'couple', format: (n: string) => `Mr. & Mrs. ${n}` },
  { label: 'Family', code: 'family', format: (n: string) => `${n} and Family` },
  { label: 'Dear', code: '', format: (n: string) => n },
];

const cleanName = (name: string) => name.trim().replace(/\s+/g, ' ');

/** Never contains the "Dear" greeting; callers add that themselves. */
export function getDisplayName(prefixLabel: string, name: string) {
  const prefix = PREFIXES.find((p) => p.label === prefixLabel);
  return prefix ? prefix.format(cleanName(name)) : cleanName(name);
}

/** Also encodes punctuation that chat apps tend to cut off the end of links. */
const encodeName = (name: string) =>
  encodeURIComponent(name).replace(
    /[!'()*.~]/g,
    (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase(),
  );

export function buildGuestLink(baseUrl: string, prefixLabel: string, name: string) {
  const code = PREFIXES.find((p) => p.label === prefixLabel)?.code;
  return `${baseUrl}/${encodeName(cleanName(name))}${code ? `?to=${code}` : ''}`;
}

export function buildMessage(displayName: string, link: string) {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${wedding.groom} & ${wedding.bride}`;
}

/** Display name of the guest a link was made for, or '' for the plain invitation. */
export function parseGuest(pathname: string, search: string) {
  let name: string;
  try {
    name = cleanName(decodeURIComponent(pathname.replace(/^\/+|\/+$/g, '')));
  } catch {
    return '';
  }
  if (!name || name === 'index.html') return '';
  // Hand-typed links such as /sanjaya still read as a proper name.
  if (name === name.toLowerCase()) {
    name = name.replace(/(^|\s)\S/g, (c) => c.toUpperCase());
  }
  const code = new URLSearchParams(search).get('to');
  const prefix = code ? PREFIXES.find((p) => p.code === code) : undefined;
  return prefix ? prefix.format(name) : name;
}

export const currentGuest = parseGuest(window.location.pathname, window.location.search);

/** Single source of truth for the wedding details used across the site. */
export const wedding = {
  bride: 'Malithi',
  groom: 'Malindu',
  brideParents: ['Mr. B.K. Maithree Priyawardhana Rodrigo', 'Mrs. H.M.D. Niranjala Darshani'],
  groomParents: ['Mr. K. Pradeep Samantha', 'Mrs. A.A. Nilanthi Kumari Manike'],
  /** Sri Lanka time, so the countdown is right for guests abroad too. */
  date: new Date('2027-01-15T18:00:00+05:30'),
  dateText: {
    full: 'Friday, 15 January 2027',
    day: 'Friday, January 15',
    year: 'The Year Two Thousand Twenty Seven',
    numeric: '15 . 01 . 2027',
    month: 'January 2027',
  },
  contacts: [
    { name: 'Malithi', phone: '071 5920922' },
    { name: 'Malindu', phone: '072 6050879' },
  ],
};

/** `mapQuery` is the name Google Maps knows the place by, which can differ from the invitation's. */
export const reception = {
  title: 'Wedding Reception',
  time: '6:00 PM - 11:00 PM',
  venue: 'Silichester Grand Luxury Banquet Hall',
  area: 'Veyongoda',
  mapQuery: 'Silchester Grand, Veyangoda',
};

export const mapEmbedUrl = (query: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&ie=UTF8&output=embed`;
export const mapLinkUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/**
 * Web App URL (ends in /exec) of code.ts deployed for this wedding's Google Sheet.
 */
export const GOOGLE_SCRIPT_URL: string =
  'https://script.google.com/macros/s/AKfycbziPXIVyAFe5lEAN0-CIbn7egMZx0hJ5z7N8bVlaZ5JCVJ4-iUW9uY3vrnkh9ydzWje3g/exec';

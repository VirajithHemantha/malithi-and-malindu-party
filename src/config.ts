/** Single source of truth for the wedding details used across the site. */
export const wedding = {
  bride: 'Nisansala',
  groom: 'Tharanga',
  brideParents: ['Mr. Sarath Hemathilaka', 'Mrs. Thushara Hemakumari'],
  groomParents: ['Mr. Ananda Rathnadiwakara', 'Mrs. Chandra Kumari Aluvihare'],
  /** Sri Lanka time, so the countdown is right for guests abroad too. */
  date: new Date('2027-03-10T09:25:00+05:30'),
  poruwaTime: '09:25 AM',
  venue: 'Asliya Cassendra',
  venueArea: 'Dambokka, Kurunegala',
};

const venueQuery = encodeURIComponent(`${wedding.venue}, ${wedding.venueArea}`);
export const mapEmbedUrl = `https://maps.google.com/maps?q=${venueQuery}&z=14&ie=UTF8&output=embed`;
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${venueQuery}`;

/** Web App URL of the deployed code.ts (Apps Script). */
export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbx6yu9Gc98aGPX0t5aktX28l9uWRxRPIJ_v5gRsFzCoJRtB7adOkH7sjpanmH461pNxsg/exec';

// Shown on the Contact page and in the footer. Change them here.
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100064006873788';
/** Invites whoever opens it to the WhatsApp group. */
export const WHATSAPP_URL = 'https://chat.whatsapp.com/BY8fEuuHKDuIOzj5xWfcK1';

/** The Divisional Secretariat (AG office), as given on kotte.ds.gov.lk. */
export const ADDRESS = [
  'Divisional Secretariat (AG Office)',
  '341/3, Kotte Road, Rajagiriya 10100',
  'Sri Jayewardenepura Kotte',
];

/** The office's name on Google Maps. */
const MAP_PLACE = encodeURIComponent('Sri Jayawardenepura Kotte Divisional Secretariat');
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_PLACE}&z=16&output=embed`;
export const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_PLACE}`;

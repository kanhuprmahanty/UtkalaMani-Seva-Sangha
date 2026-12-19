/**
 * CENTRAL SITE CONFIGURATION
 * --------------------------------------------------------------------------
 * Edit this file to replace placeholders with verified organisation details.
 * Anything marked REPLACE_WITH_... is a clearly labelled placeholder and must
 * be replaced before the website is published for real donations.
 */

export const PLACEHOLDER_PREFIX = 'REPLACE_WITH_'
export const isPlaceholder = (value) => !value || String(value).includes(PLACEHOLDER_PREFIX)

const siteConfig = {
  domain: 'utkalamanisevasangha.org',
  siteUrl: 'https://utkalamanisevasangha.org',
  orgName: 'Utkala Mani Seva Sangha',

  contact: {
    email: 'utkalamanisevasangha@gmail.com',
    phone: '+91 9090807060',
    phoneHref: 'tel:+919090807060',
  },

  /**
   * WhatsApp: set this to the official number in international format without
   * "+" or spaces, e.g. '919090807060'. Until then the link stays a placeholder:
   * https://wa.me/REPLACE_WITH_OFFICIAL_NUMBER
   */
  whatsappNumber: 'REPLACE_WITH_OFFICIAL_NUMBER',

  /** Social media: replace each placeholder URL with the real account link. */
  social: {
    instagram: 'https://www.instagram.com/REPLACE_WITH_INSTAGRAM_HANDLE',
    facebook: 'https://www.facebook.com/REPLACE_WITH_FACEBOOK_PAGE',
    x: 'https://x.com/REPLACE_WITH_X_HANDLE',
    youtube: 'https://www.youtube.com/@REPLACE_WITH_YOUTUBE_CHANNEL',
  },

  /**
   * Payment details. Never invent these. Provide the verified UPI ID and place
   * the verified QR image at src/assets/images/upi-qr.png, then import it in
   * src/components/donation/QRPayment.jsx (see README, "Payment details").
   */
  payment: {
    upiId: 'REPLACE_WITH_VERIFIED_UPI_ID',
    payeeName: 'REPLACE_WITH_VERIFIED_PAYEE_NAME',
    qrImage: null, // e.g. import qr from '../assets/images/upi-qr.png'
  },

  /** Verified organisation details. Leave null until genuinely available. */
  organisation: {
    registrationNumber: null,
    yearEstablished: null,
    legalStatus: null,
    taxExemptionStatus: null,
  },

  volunteer: { minAge: 16, maxAge: 80 },
  donation: { presetAmounts: [100, 250, 500, 1000, 2500], minAmount: 10, maxAmount: 1000000 },

  /** Demonstration impact figures: replace with verified numbers (or set to 0). */
  impact: [
    { id: 'students', icon: 'GraduationCap', value: 250 },
    { id: 'meals', icon: 'Utensils', value: 5000 },
    { id: 'women', icon: 'Sprout', value: 120 },
    { id: 'elderly', icon: 'HeartHandshake', value: 80 },
    { id: 'camps', icon: 'Stethoscope', value: 12 },
    { id: 'volunteers', icon: 'Users', value: 60 },
  ],
}

export default siteConfig

export const whatsappLink = (message) =>
  `https://wa.me/${siteConfig.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`

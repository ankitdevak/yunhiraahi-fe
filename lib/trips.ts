/**
 * The featured journey promoted in the header dropdown, homepage hero and mobile sticky bar.
 * To promote the next trip, update this one object.
 */
export const featuredTrip = {
  name: 'Sangla Holi 2027',
  href: '/journeys/sangla-holi-2027',
  guideHref: '/downloads/sangla-holi-2027-trip-guide.pdf',
  enquireHref: '/contact?trip=sangla-holi-2027#enquiry-form',
  image: '/assets/images/sangla-2027/sangla-holi-ai-illustration.jpg',
  imageAlt: 'Illustration of a colourful Holi gathering in a Himalayan village',
  region: 'Kinnaur, Himachal',
  dates: '20–24 March 2027',
  shortDates: '20–24 Mar 2027',
  price: '₹14,999',
  seats: '6 seats only',
  perks: 'Early-bird & group discounts',
  whatsapp: 'https://wa.me/918595577908?text=' + encodeURIComponent('Hi YunHiRaahi, I’m interested in the Sangla Holi 2027 trip.'),
} as const;

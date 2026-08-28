/* ── Every client-specific value lives here. Change these, not the sections. ── */
export const clinic = {
  name: 'Noor Dental',
  tagline: 'Family dentistry in Clifton',
  whatsapp: '923001234567', // international format, no + or spaces
  phoneDisplay: '0300 123 4567',
  email: 'appointments@noordental.pk',
  address: 'Shop 4, Block 5, Clifton, Karachi',
  mapsUrl: 'https://maps.google.com/?q=Clifton+Karachi',
  registration: 'PMDC registered',
  // A factual claim shown in the hero. Set to null unless it is actually true.
  openBadge: 'Open today until 10 pm',
  // Only ever fill this in from the clinic's real Google listing. Leave null
  // on unsolicited pitch builds — inventing a rating is a lie about a real
  // business, and it is the first thing an owner will check.
  reviews: { rating: '4.9', count: 312 },
  hours: [
    { days: 'Monday – Thursday', time: '4:00 pm – 10:00 pm' },
    { days: 'Friday', time: '5:00 pm – 10:00 pm' },
    { days: 'Saturday', time: '2:00 pm – 9:00 pm' },
    { days: 'Sunday', time: 'Closed' },
  ],
}

export const waLink = (message) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`

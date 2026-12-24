/** Single source for the contact details shown across the site. */
const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '+91-8587870707';
const phoneRaw = process.env.NEXT_PUBLIC_CONTACT_PHONE_RAW ?? '918587870707';
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'marktaleworld@gmail.com';
const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '918587870707';

export const contact = {
  email,
  emailHref: `mailto:${email}`,
  hours: 'Monday to Saturday, 10am to 7pm IST',
  whatsappHref: (message = 'Hi! I would like to know more about your services.') =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
  offices: [
    {
      country: 'India',
      address: 'Chattarpur, New Delhi 110074',
      phone,
      phoneHref: `tel:+${phoneRaw.replace(/^\+/, '')}`,
      map: 'https://maps.google.com/?q=Chattarpur+New+Delhi+110074',
    },
    {
      country: 'UAE',
      address: 'Discovery Gardens, Dubai',
      phone: '+971-582426107',
      phoneHref: 'tel:+971582426107',
      map: 'https://maps.google.com/?q=Discovery+Gardens+Dubai',
    },
  ],
};

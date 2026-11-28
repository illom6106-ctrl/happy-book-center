// SINGLE SETTINGS FILE – edit these values once the shop owner confirms them.
export const site = {
  name: 'Happy Book Center',
  address: 'No. 216, Thirugnanasambandam Street, Trincomalee 31000, Sri Lanka',
  // Provisional: publicly listed phone number must be verified, then added here (e.g. '+94 XX XXX XXXX').
  phone: '',
  // WhatsApp number in international digits only (e.g. '94771234567'). Leave empty until confirmed.
  whatsappNumber: '',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Happy Book Center, No. 216, Thirugnanasambandam Street, Trincomalee 31000, Sri Lanka'),
  // Add real URLs only after they are confirmed. Empty = shown as placeholder.
  social: { facebook: '', instagram: '' },
  demoMode: true,
  currency: 'LKR',
};

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

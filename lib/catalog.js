export const TIERS = ['Wholesale', 'Liluah', 'Retailer'];

export const PACKET_SIZES = [
  { label: '0.25 kg', value: 0.25, short: '250g' },
  { label: '0.5 kg', value: 0.5, short: '500g' },
  { label: '1 kg', value: 1, short: '1kg' },
];

export const FATHER_WHATSAPP = '919331811367';

export const INITIAL_PRODUCTS = [
  // Spiced & Flavored / Best Sellers
  { id: 'plain', name: 'Plain Khakhra', category: 'Spiced & Flavored', unit: 'kg', rates: { Wholesale: 250, Liluah: 310, Retailer: 320 } },
  { id: 'masala', name: 'Masala Khakhra', category: 'Spiced & Flavored', unit: 'kg', rates: { Wholesale: 270, Liluah: 320, Retailer: 340 } },
  { id: 'jira', name: 'Jira Khakhra', category: 'Spiced & Flavored', unit: 'kg', rates: { Wholesale: 270, Liluah: 320, Retailer: 340 } },
  { id: 'methi', name: 'Methi Khakhra', category: 'Spiced & Flavored', unit: 'kg', rates: { Wholesale: 280, Liluah: 330, Retailer: 360 } },
  { id: 'pavbhaji', name: 'Pavbhaji Khakhra', category: 'Spiced & Flavored', unit: 'kg', rates: { Wholesale: 340, Liluah: 400, Retailer: 400 } },
  { id: 'panipuri', name: 'Panipuri Khakhra', category: 'Spiced & Flavored', unit: 'kg', rates: { Wholesale: 340, Liluah: 400, Retailer: 400 } },
  { id: 'thepla', name: 'Thepla', category: 'Spiced & Flavored', unit: 'pc', rates: { Wholesale: 14, Liluah: 14, Retailer: 14 } },

  // Health Focused
  { id: 'aymbil', name: 'Aymbil Khakhra', category: 'Health Focused', unit: 'kg', rates: { Wholesale: 250, Liluah: 300, Retailer: 300 } },
  { id: 'roasted', name: 'Roasted Khakhra', category: 'Health Focused', unit: 'kg', rates: { Wholesale: 250, Liluah: 300, Retailer: 300 } },
  { id: 'jaw', name: 'Jaw Khakhra (Barley)', category: 'Health Focused', unit: 'kg', rates: { Wholesale: 380, Liluah: 460, Retailer: 460 } },
  { id: 'moong', name: 'Moong Khakhra', category: 'Health Focused', unit: 'kg', rates: { Wholesale: 440, Liluah: 560, Retailer: 560 } },
  { id: 'rajgira', name: 'Rajgira Khakhra', category: 'Health Focused', unit: 'kg', rates: { Wholesale: 600, Liluah: 700, Retailer: 700 } },

  // Regional Favorites
  { id: 'chorafali', name: 'Chorafali Khakhra', category: 'Regional Favorites', unit: 'kg', rates: { Wholesale: 400, Liluah: 480, Retailer: 480 } },
  { id: 'besan', name: 'Besan Khakhra', category: 'Regional Favorites', unit: 'kg', rates: { Wholesale: 400, Liluah: 480, Retailer: 480 } },
  { id: 'moth', name: 'Moth Khakhra', category: 'Regional Favorites', unit: 'kg', rates: { Wholesale: 400, Liluah: 480, Retailer: 480 } },

  // Custom & Millet-Based Collection
  { id: 'ajwain', name: 'Ajwain Khakhra', category: 'Custom & Millet', unit: 'kg', rates: { Wholesale: 340, Liluah: 340, Retailer: 340 } },
  { id: 'nachni', name: 'Nachni Khakhra', category: 'Custom & Millet', unit: 'kg', rates: { Wholesale: 380, Liluah: 460, Retailer: 460 } },
  { id: 'oats', name: 'Oats Khakhra', category: 'Custom & Millet', unit: 'kg', rates: { Wholesale: 540, Liluah: 540, Retailer: 540 } },
  { id: 'bajri', name: 'Bajri Khakhra (Pearl Millet)', category: 'Custom & Millet', unit: 'kg', rates: { Wholesale: 380, Liluah: 460, Retailer: 460 } },
  { id: 'jowar', name: 'Jowar Khakhra (Sorghum)', category: 'Custom & Millet', unit: 'kg', rates: { Wholesale: 400, Liluah: 480, Retailer: 480 } },
  { id: 'ragi', name: 'Ragi Khakhra (Finger Millet)', category: 'Custom & Millet', unit: 'kg', rates: { Wholesale: 380, Liluah: 460, Retailer: 460 } },

  // Premium & Special
  { id: 'pureghee', name: 'Pure Ghee Khakhra', category: 'Premium & Special', unit: 'kg', rates: { Wholesale: 660, Liluah: 740, Retailer: 740 } },
  { id: 'multigrain', name: 'Multigrain Khakhra', category: 'Premium & Special', unit: 'kg', rates: { Wholesale: 540, Liluah: 540, Retailer: 540 } },
  { id: 'bajrimethi', name: 'Bajri + Methi Khakhra', category: 'Premium & Special', unit: 'kg', rates: { Wholesale: 480, Liluah: 480, Retailer: 480 } },

  // Chikki Varieties
  { id: 'peanutchikki', name: 'Peanut Chikki', category: 'Chikki Varieties', unit: 'kg', rates: { Wholesale: 300, Liluah: 400, Retailer: 400 } },
  { id: 'tillchikki', name: 'Till (Sesame) Chikki', category: 'Chikki Varieties', unit: 'kg', rates: { Wholesale: 350, Liluah: 400, Retailer: 400 } },
];

export function calcLineTotal(product, packetSize, packets) {
  const rate = product.rates[product.tier || 'Wholesale'] || 0;
  if (product.unit === 'pc') {
    return packets * rate;
  }
  return packets * packetSize * rate;
}

export function calcWeightKg(product, packetSize, packets) {
  if (product.unit === 'pc') return 0;
  return Number((packets * packetSize).toFixed(2));
}

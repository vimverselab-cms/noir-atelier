/* NOIR ATELIER catalog — shared by the storefront pages */
window.PRODUCTS = [
  {
    id: 'n1', title: 'Aurelia Signet Ring', brand: 'NOIR', cat: 'jewellery', price: 12500, old: null,
    rating: 4.9, reviews: 84, badge: 'New', stock: 8, days: 2,
    img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
    desc: 'A hand-finished signet in 18k vermeil, set with a flat oval face that catches a low light. Weighted to sit still on the finger.',
    highlights: ['18k gold vermeil over sterling silver', 'Hand-polished oval face', 'Made in small batches in Dhaka'],
    specs: { Material: '18k vermeil', Stone: 'None', Weight: '6.4 g', Sizes: 'EU 48 to 58', Care: 'Polish with a soft cloth' },
    colors: [{ name: 'Gold', hex: '#C9A96A' }, { name: 'Silver', hex: '#C9C9C4' }],
    sizes: ['48', '50', '52', '54', '56', '58']
  },
  {
    id: 'n2', title: 'Onyx Band', brand: 'NOIR', cat: 'jewellery', price: 9800, old: 12000,
    rating: 4.8, reviews: 41, badge: null, stock: 11, days: 2,
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80',
    desc: 'A slim band in brushed gold with a single black onyx inlay. Quiet enough for every day, considered enough for the evening.',
    highlights: ['Brushed 14k gold vermeil', 'Natural black onyx inlay', 'Comfort-fit interior'],
    specs: { Material: '14k vermeil', Stone: 'Black onyx', Width: '4 mm', Sizes: 'EU 48 to 58', Care: 'Avoid perfume contact' },
    colors: [{ name: 'Gold', hex: '#C9A96A' }],
    sizes: ['48', '50', '52', '54', '56']
  },
  {
    id: 'n3', title: 'Pearl Drop Earrings', brand: 'NOIR', cat: 'jewellery', price: 7400, old: null,
    rating: 4.7, reviews: 126, badge: null, stock: 14, days: 2,
    img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
    desc: 'Freshwater pearls suspended from a fine gold thread. Light enough to forget you are wearing them.',
    highlights: ['Freshwater pearls, 8 mm', '14k gold filled hooks', 'Each pair is matched by hand'],
    specs: { Material: '14k gold filled', Pearl: 'Freshwater, 8 mm', Drop: '32 mm', Weight: '3.1 g', Care: 'Store flat' },
    colors: [{ name: 'Gold', hex: '#C9A96A' }],
    sizes: []
  },
  {
    id: 'n4', title: 'Sapphire Pendant', brand: 'NOIR', cat: 'jewellery', price: 18900, old: null,
    rating: 4.9, reviews: 37, badge: 'Limited', stock: 4, days: 3,
    img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
    desc: 'A single Ceylon sapphire on a fine chain, set in a minimal bezel. The stone is unheated and chosen one by one.',
    highlights: ['Unheated Ceylon sapphire', 'Bezel set in 18k vermeil', '45 cm adjustable chain'],
    specs: { Material: '18k vermeil', Stone: 'Ceylon sapphire, 0.9 ct', Chain: '45 cm, adjustable', Weight: '2.8 g', Origin: 'Stone from Ratnapura' },
    colors: [{ name: 'Gold', hex: '#C9A96A' }],
    sizes: []
  },
  {
    id: 'n5', title: 'Heritage Automatic', brand: 'NOIR', cat: 'watches', price: 42000, old: 48000,
    rating: 4.9, reviews: 52, badge: null, stock: 3, days: 3,
    img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80',
    desc: 'A 38 mm automatic with a brushed gold case, ivory dial and a hand-stitched leather strap. Kept deliberately thin.',
    highlights: ['Automatic movement, 42 hour reserve', 'Sapphire crystal', 'Hand-stitched Italian leather strap'],
    specs: { Case: '38 mm, gold plated', Movement: 'Automatic', Crystal: 'Sapphire', Water: '5 ATM', Warranty: '3 years' },
    colors: [{ name: 'Tan leather', hex: '#A97C50' }, { name: 'Black leather', hex: '#1B1B1B' }],
    sizes: []
  },
  {
    id: 'n6', title: 'Classic Steel Watch', brand: 'NOIR', cat: 'watches', price: 28500, old: null,
    rating: 4.7, reviews: 63, badge: null, stock: 6, days: 2,
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    desc: 'A clean steel case with a sandblasted dial, made for people who prefer one watch and wear it every day.',
    highlights: ['Sandblasted steel case', 'Quartz movement, Swiss made', 'Interchangeable 20 mm strap'],
    specs: { Case: '36 mm steel', Movement: 'Swiss quartz', Crystal: 'Mineral', Water: '10 ATM', Strap: 'Steel bracelet' },
    colors: [{ name: 'Steel', hex: '#B7B7B2' }, { name: 'Black', hex: '#1E1E1E' }],
    sizes: []
  },
  {
    id: 'n7', title: 'Noir Eau de Parfum', brand: 'NOIR', cat: 'fragrance', price: 8900, old: null,
    rating: 4.8, reviews: 211, badge: 'Signature', stock: 15, days: 2,
    img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1000&q=80',
    desc: 'Bergamot, iris and a dry cedar base. A scent that sits close to the skin and stays for the length of an evening.',
    highlights: ['50 ml eau de parfum', 'Notes of bergamot, iris, cedar', 'Blended in Grasse'],
    specs: { Volume: '50 ml', Notes: 'Bergamot, iris, cedar', Longevity: '6 to 8 hours', Sillage: 'Close', 'Made in': 'France' },
    colors: [],
    sizes: []
  },
  {
    id: 'n8', title: 'Vetiver Absolu', brand: 'NOIR', cat: 'fragrance', price: 11200, old: null,
    rating: 4.6, reviews: 94, badge: 'Limited', stock: 7, days: 2,
    img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=80',
    desc: 'Smoked vetiver, grey amber and a trace of leather. The darker scent in the house, made for cooler weather.',
    highlights: ['50 ml eau de parfum', 'Notes of vetiver, amber, leather', 'Small batch, numbered bottles'],
    specs: { Volume: '50 ml', Notes: 'Vetiver, grey amber, leather', Longevity: '8 to 10 hours', Bottle: 'Numbered 1 of 300', 'Made in': 'France' },
    colors: [],
    sizes: []
  },
  {
    id: 'n9', title: 'Atelier Tote', brand: 'NOIR', cat: 'leather', price: 24500, old: null,
    rating: 4.8, reviews: 58, badge: null, stock: 5, days: 3,
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
    desc: 'A structured tote in vegetable-tanned leather, lined in suede with one quiet interior pocket. It will hold its shape for years.',
    highlights: ['Vegetable-tanned Italian leather', 'Suede lining, one interior pocket', 'Fits a 14-inch laptop'],
    specs: { Leather: 'Vegetable-tanned calf', Lining: 'Suede', Size: '34 x 28 x 12 cm', Hardware: 'Brushed brass', 'Made in': 'Dhaka' },
    colors: [{ name: 'Cognac', hex: '#8A5A33' }, { name: 'Black', hex: '#161616' }],
    sizes: []
  },
  {
    id: 'n10', title: 'Weekend Holdall', brand: 'NOIR', cat: 'leather', price: 19800, old: 24000,
    rating: 4.7, reviews: 39, badge: null, stock: 9, days: 3,
    img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80',
    desc: 'A soft holdall with a wide mouth and a detachable strap. Sized for two nights and a pair of shoes.',
    highlights: ['Waxed cotton canvas and leather', 'Detachable shoulder strap', 'Brass zip with leather pull'],
    specs: { Capacity: '32 L', Body: 'Waxed canvas', Trim: 'Full-grain leather', Size: '48 x 26 x 26 cm', Weight: '1.1 kg' },
    colors: [{ name: 'Olive', hex: '#5B5F4C' }, { name: 'Sand', hex: '#C2B18F' }],
    sizes: []
  },
  {
    id: 'n11', title: 'Cashmere Scarf', brand: 'NOIR', cat: 'accessories', price: 6700, old: null,
    rating: 4.8, reviews: 147, badge: null, stock: 22, days: 2,
    img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80',
    desc: 'A featherweight cashmere scarf, woven in a fine herringbone. Warm without bulk under a coat.',
    highlights: ['100% Mongolian cashmere', 'Herringbone weave', 'Hand-finished fringe'],
    specs: { Fibre: '100% cashmere', Size: '180 x 30 cm', Weight: '110 g', Weave: 'Herringbone', Care: 'Dry clean' },
    colors: [{ name: 'Oat', hex: '#D6C9B3' }, { name: 'Charcoal', hex: '#3A3A38' }],
    sizes: []
  },
  {
    id: 'n12', title: 'Obsidian Sunglasses', brand: 'NOIR', cat: 'accessories', price: 5900, old: 7200,
    rating: 4.5, reviews: 66, badge: null, stock: 17, days: 2,
    img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=80',
    desc: 'Flat, wide frames in matte acetate with polarised lenses. Balanced to sit without pinching.',
    highlights: ['Polarised CR-39 lenses', 'Matte acetate frame', 'UV400 protection'],
    specs: { Frame: 'Italian acetate', Lens: 'Polarised CR-39', Protection: 'UV400', Width: '146 mm', Case: 'Leather case included' },
    colors: [{ name: 'Black', hex: '#171717' }, { name: 'Tortoise', hex: '#7B5230' }],
    sizes: []
  }
];

window.TESTIMONIALS = [
  {
    quote: '“The ring arrived in a linen pouch with the maker’s initials inside the band. Small things, but you remember them.”',
    name: 'Farhana Rahman', role: 'Collector, Dhaka', orders: 6,
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80'
  },
  {
    quote: '“I wanted one watch I could keep. They talked me out of the bigger case and were right.”',
    name: 'Imran Hossain', role: 'Architect, Chattogram', orders: 3,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
  },
  {
    quote: '“The tote has been on flights, on the back of a motorbike, and still looks like the first week.”',
    name: 'Nabila Karim', role: 'Curator, Sylhet', orders: 4,
    img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80'
  }
];

window.CATEGORY_LABELS = {
  jewellery: 'Jewellery',
  watches: 'Watches',
  fragrance: 'Fragrance',
  leather: 'Leather',
  accessories: 'Accessories'
};

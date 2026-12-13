export const PICKLE_DATA = {
  // Brand & Header
  mainTitle: 'Ambate Uppinakayi',
  kannadaTitle: 'ಅಂಬಟೆ ಉಪ್ಪಿನಕಾಯಿ',
  subTitle: 'Sharadamma Special',
  englishSubtitle: 'Hog Plum Pickle · Traditional Mangalore Style',
  tagline: 'Authentic traditional taste, made with love',

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Ingredients', href: '#fruit' },
    { label: 'Spices', href: '#spices' },
    { label: 'Order', href: '#order' },
    { label: 'Our Story', href: '#story' },
    { label: 'Video', href: '#video' },
    { label: 'FAQ', href: '#faq' },
  ],

  // Contact, WhatsApp & Legal
  madeBy: 'Varshitha',
  whatsappNumber: '91XXXXXXXXXX', // Replace with 12-digit number e.g. '919876543210'
  fssaiNumber: '__________', // Replace with your 14-digit FSSAI License No.

  // Media assets (videos used if present in public/videos/; otherwise image layers run)
  media: {
    heroVideo: 'videos/hero.mp4',
    heroPoster: 'images/hero.jpg',
    fruitVideo: 'videos/fruit.mp4',
    mixVideo: 'videos/mix.mp4',
    jarVideo: 'videos/jar.mp4',
    storyPhoto: 'images/story.jpg',
    storyFallbackPhoto: 'images/reference-thumbnail.jpg.png',
    layers: {
      grandmaHands: 'images/grandma-hands.png',
      hogplumBunch: 'images/hogplum-bunch.png',
      hogplumWhole: 'images/hogplum-whole.png',
      hogplumHalfA: 'images/hogplum-half-a.png',
      hogplumHalfB: 'images/hogplum-half-b.png',
      juiceDrop: 'images/juice-drop.png',
      spiceChilli: 'images/spice-chilli.png',
      spiceMustard: 'images/spice-mustard.png',
      spiceTurmeric: 'images/spice-turmeric.png',
      spiceSalt: 'images/spice-salt.png',
      spiceOil: 'images/spice-oil.png',
      bowlCut: 'images/bowl-cut.png',
      bowlRed: 'images/bowl-red.png',
      jarEmpty: 'images/jar-empty.png',
      jarFull: 'images/jar-full.png',
    },
  },

  // Speech-bubble microcopy per scene
  bubbles: {
    hero: 'ರುಚಿ! Fresh!',
    fruit: 'Tangy!',
    spices: 'Spicy & Aromatic!',
    orderMix: 'Pure Masala!',
    orderJar: 'Sealed Fresh!',
  },

  // Scene 2: The Fruit (ingredient names appear one by one while fruit.mp4 plays)
  fruitSection: {
    eyebrow: 'Scene 01 · The Harvest',
    heading: 'The Fruit',
    subtitle:
      'Sun-picked green hog plums (ambate), firm, tart, and full of crisp coastal orchard aroma.',
    ingredients: [
      'Hog Plum (Ambate)',
      'Red Chilli',
      'Mustard',
      'Rock Salt',
      'Turmeric',
      'Gingelly Oil',
    ],
  },

  // Scene 3: The Spices (realistic photo + name + one-line description)
  spicesSection: {
    eyebrow: 'Scene 02 · The Pantry',
    heading: 'The Spices',
    subtitle: 'Hand-roasted and cold-tempered in small Mangalore batches. No preservatives.',
    items: [
      {
        id: 'chilli',
        name: 'Byadagi & Guntur Chilli',
        description: 'Sun-dried crimson chillies stone-ground for deep colour and gentle coastal warmth.',
        image: 'images/spice-chilli.png',
        fallbackType: 'spice-chilli',
        accent: 'border-chilli/50',
      },
      {
        id: 'mustard',
        name: 'Roasted Mustard Seeds',
        description: 'Cracked and dry-roasted until nutty, bringing sharp traditional depth.',
        image: 'images/spice-mustard.png',
        fallbackType: 'spice-mustard',
        accent: 'border-turmeric/50',
      },
      {
        id: 'turmeric',
        name: 'Pure Turmeric',
        description: 'Golden arishina for earthy aroma, richness, and natural preservation.',
        image: 'images/spice-turmeric.png',
        fallbackType: 'spice-turmeric',
        accent: 'border-turmeric/60',
      },
      {
        id: 'salt',
        name: 'Crystal Rock Salt',
        description: 'Unrefined kallu uppu lightly toasted so every hog plum piece stays crisp.',
        image: 'images/spice-salt.png',
        fallbackType: 'spice-salt',
        accent: 'border-cream/30',
      },
      {
        id: 'oil',
        name: 'Cold-Pressed Gingelly Oil',
        description: 'Aromatic sesame oil tempered with hing to seal in months of flavour.',
        image: 'images/spice-oil.png',
        fallbackType: 'spice-oil',
        accent: 'border-turmeric/40',
      },
    ],
  },

  // Scene 4 & 5: Products, Cart & Checkout
  // Replace `price: null` with numbers (e.g. 180, 340, 640) for live numeric totals.
  products: [
    {
      id: '250g',
      size: '250 g',
      name: 'Glass Jar · 250 g',
      description: 'Ideal taster jar for 1–2 weeks of meals.',
      price: null,
      pricePlaceholder: '__',
      scaleFactor: 0.94,
    },
    {
      id: '500g',
      size: '500 g',
      name: 'Glass Jar · 500 g',
      description: 'Our classic family-size Mangalore pickle batch.',
      price: null,
      pricePlaceholder: '__',
      scaleFactor: 1.0,
    },
    {
      id: '1kg',
      size: '1 kg',
      name: 'Glass Jar · 1 kg',
      description: 'Generous heirloom batch for sharing and gifting.',
      price: null,
      pricePlaceholder: '__',
      scaleFactor: 1.08,
    },
  ],

  delivery: {
    region: 'Delivering across India / only within Karnataka',
    time: '3–5 days',
    charge: null, // Set numeric charge e.g. 60, or leave null to display placeholder
    freeAbove: null, // Set numeric threshold e.g. 799, or leave null
    shippingText: '₹__ / free above ₹__',
  },

  payment: {
    upiId: 'yourname@upi',
    qrImage: 'images/upi-qr.png',
    note: 'Pay after we confirm your order on WhatsApp.',
  },

  howOrderingWorks: [
    'Choose your jar size',
    'Send the order on WhatsApp',
    'We confirm price and delivery',
    'Pay by UPI or cash on delivery, and we pack and ship fresh',
  ],

  // Scene 6: Our Story
  story: {
    eyebrow: 'Scene 04 · Heritage',
    heading: "Grandma's Story",
    paragraphs: [
      'For over four decades in Mangalore, Sharadamma Ajji has welcomed each hog plum harvest by sun-drying crisp green ambate and roasting whole spices in her kitchen.',
      'Prepared in small seasonal batches with zero artificial preservatives or colours, every glass jar preserves the authentic coastal taste of home.',
    ],
  },

  // Scene 7: YouTube Video
  youtubeId: 'PjXRgHipIYs',
  youtubeUrl: 'https://youtu.be/PjXRgHipIYs?si=iY0oZzTj4A9iHqU_',
  videoCaption: 'Watch Ajji make it',

  // Scene 8: FAQ
  faqs: [
    {
      question: 'What is the shelf life of Ambate Uppinakayi?',
      answer:
        'When served with a clean, dry spoon, the pickle stays fresh for 6 to 9 months at room temperature and even longer when refrigerated.',
    },
    {
      question: 'How should I store the jar?',
      answer:
        'Store in a cool, dry place away from direct sunlight and moisture. Keep the lid tightly closed after each use.',
    },
    {
      question: 'How spicy is the Mangalore-style recipe?',
      answer:
        'It offers balanced homestyle heat—rich Byadagi chilli colour and aroma paired with tangy hog plum and soothing gingelly oil.',
    },
    {
      question: 'How long does delivery take?',
      answer:
        'Every batch is packed fresh after WhatsApp confirmation and typically arrives within 3–5 days.',
    },
    {
      question: 'Can I place bulk or festive gift orders?',
      answer:
        'Yes. Mention your required jar count in the checkout note or message us directly on WhatsApp for custom batch pricing.',
    },
  ],
};

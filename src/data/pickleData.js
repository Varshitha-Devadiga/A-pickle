export const PICKLE_DATA = {
  // Brand & Header
  mainTitle: 'Ambate Uppinakayi',
  kannadaTitle: 'ಅಂಬಟೆ ಉಪ್ಪಿನಕಾಯಿ',
  subTitle: 'Sharadamma Special',
  englishSubtitle: 'Hog Plum Pickle · Traditional Mangalore Style',
  tagline: 'Authentic traditional taste, made with love',
  scrollHint: 'Scroll',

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
  whatsappNumber: '91XXXXXXXXXX', // TODO: confirm with family (12-digit WhatsApp number)
  fssaiNumber: '[to be confirmed]', // TODO: confirm with family

  // Media assets
  media: {
    grandmaCutout: 'images/grandma.png',
    storyPhoto: 'images/grandma-story.jpg',
    storyPlaceholderLabel: 'Grandma Sharadamma · Place public/images/grandma-story.jpg here',
    layers: {
      hogplumBunch: 'images/hogplum-bunch.png',
      hogplumHalfA: 'images/hogplum-half-a.png',
      hogplumHalfB: 'images/hogplum-half-b.png',
      bowlRed: 'images/bowl-red.png',
      jarFull: 'images/jar-full.png',
    },
  },

  // Scene 01: The Fruit
  fruitSection: {
    eyebrow: 'Scene 01 · The Fruit',
    heading: 'The Fruit',
    // TODO: confirm with family
    subtitle: 'Green hog plums (ambate) prepared in traditional Mangalore style. [to be confirmed]',
    ingredients: [
      'Hog Plum (Ambate)',
      'Red Chilli',
      'Mustard',
      'Rock Salt',
      'Turmeric',
      'Gingelly Oil',
    ],
  },

  // Scene 02: The Spices
  spicesSection: {
    eyebrow: 'Scene 02 · The Spices',
    heading: 'The Spices',
    // TODO: confirm with family
    subtitle: 'Traditional spices blended with hog plums. [to be confirmed]',
    items: [
      {
        id: 'chilli',
        name: 'Red Chilli',
        // TODO: confirm with family
        description: 'Red chilli powder and whole chillies. [to be confirmed]',
      },
      {
        id: 'mustard',
        name: 'Mustard',
        // TODO: confirm with family
        description: 'Mustard seeds for traditional aroma. [to be confirmed]',
      },
      {
        id: 'turmeric',
        name: 'Turmeric',
        // TODO: confirm with family
        description: 'Turmeric powder for colour and warmth. [to be confirmed]',
      },
      {
        id: 'salt',
        name: 'Rock Salt',
        // TODO: confirm with family
        description: 'Crystal rock salt. [to be confirmed]',
      },
      {
        id: 'oil',
        name: 'Gingelly Oil',
        // TODO: confirm with family
        description: 'Gingelly oil tempering. [to be confirmed]',
      },
    ],
  },

  // Scene 03: Order & Jar Sizes
  orderSection: {
    eyebrow: 'Scene 03 · Order',
    heading: 'Mix & Jar Your Batch',
    // TODO: confirm with family
    subtitle:
      'Choose a jar size to mix the spices with the hog plums, then click Place order to seal the jar. [to be confirmed]',
  },

  // TODO: confirm with family (set numeric prices e.g. 180, 340, 640 when ready)
  products: [
    {
      id: '250g',
      size: '250 g',
      name: 'Glass Jar · 250 g',
      // TODO: confirm with family
      description: '250 g jar pack. [to be confirmed]',
      price: null,
      pricePlaceholder: '__',
    },
    {
      id: '500g',
      size: '500 g',
      name: 'Glass Jar · 500 g',
      // TODO: confirm with family
      description: '500 g jar pack. [to be confirmed]',
      price: null,
      pricePlaceholder: '__',
    },
    {
      id: '1kg',
      size: '1 kg',
      name: 'Glass Jar · 1 kg',
      // TODO: confirm with family
      description: '1 kg jar pack. [to be confirmed]',
      price: null,
      pricePlaceholder: '__',
    },
  ],

  delivery: {
    // TODO: confirm with family
    region: '[to be confirmed]',
    // TODO: confirm with family
    time: '[to be confirmed]',
    charge: null, // TODO: confirm with family
    freeAbove: null, // TODO: confirm with family
    // TODO: confirm with family
    shippingText: '[to be confirmed]',
  },

  payment: {
    upiId: 'yourname@upi', // TODO: confirm with family
    qrImage: 'images/upi-qr.png',
    // TODO: confirm with family
    note: 'Pay after we confirm your order on WhatsApp.',
  },

  howOrderingWorks: [
    'Choose your jar size',
    'Send the order on WhatsApp',
    'We confirm price and delivery',
    'Pay by UPI or cash on delivery, and we pack and ship fresh',
  ],

  // Scene 04: Our Story
  story: {
    eyebrow: 'Scene 04 · Our Story',
    heading: "Grandma's Story",
    paragraphs: [
      // TODO: confirm with family
      'Sharadamma Ajji makes homemade Ambate Uppinakayi in traditional Mangalore style. [to be confirmed]',
      // TODO: confirm with family
      'Prepared in small home batches with authentic traditional taste, made with love. [to be confirmed]',
    ],
  },

  // Scene 05: Recipe Video
  youtubeId: 'PjXRgHipIYs',
  youtubeUrl: 'https://youtu.be/PjXRgHipIYs?si=iY0oZzTj4A9iHqU_',
  videoEyebrow: 'Scene 05 · Recipe Video',
  videoCaption: 'Watch Ajji make it',

  // Scene 06: FAQ
  faqEyebrow: 'Scene 06 · FAQ',
  faqHeading: 'Frequently Asked Questions',
  faqs: [
    {
      question: 'What is the shelf life of Ambate Uppinakayi?',
      // TODO: confirm with family
      answer: '[to be confirmed]',
    },
    {
      question: 'How should I store the jar?',
      // TODO: confirm with family
      answer: '[to be confirmed]',
    },
    {
      question: 'How spicy is the pickle?',
      // TODO: confirm with family
      answer: '[to be confirmed]',
    },
    {
      question: 'How long does delivery take?',
      // TODO: confirm with family
      answer: '[to be confirmed]',
    },
    {
      question: 'Can I order in bulk?',
      // TODO: confirm with family
      answer: '[to be confirmed]',
    },
  ],
};

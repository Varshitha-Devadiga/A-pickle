export const PICKLE_DATA = {
  // Brand & Hero copy
  mainTitle: 'Ambate Uppinakayi',
  kannadaTitle: 'ಅಂಬಟೆ ಉಪ್ಪಿನಕಾಯಿ',
  subTitle: 'Sharadamma Special',
  englishSubtitle: 'Hog Plum Pickle · Traditional Mangalore Style',
  tagline: 'Authentic traditional taste, made with love',
  heroHint: "Scroll to see how it's made",

  // Contact, WhatsApp & Legal
  madeBy: 'Varshitha',
  whatsappNumber: '91XXXXXXXXXX', // Replace with 12-digit WhatsApp number (e.g. '919876543210')
  fssaiNumber: '__________', // Replace with your 14-digit FSSAI License No.

  // Recipe Video
  youtubeId: 'PjXRgHipIYs',
  youtubeUrl: 'https://youtu.be/PjXRgHipIYs?si=iY0oZzTj4A9iHqU_',
  videoCaption: 'Watch Ajji make it',

  // Scroll Storytelling (5 steps mapped beside stages a–g)
  recipeSteps: [
    {
      step: 'Step 1',
      title: 'Pick Fresh Green Hog Plums',
      description:
        '[Step 1: Sharadamma Ajji hand-picks firm green hog plums (ambate), washes them well, and dries every fruit completely before dropping them onto the plate.]',
      accent: 'bg-bananaleaf/15 text-bananaleaf border-bananaleaf/30',
    },
    {
      step: 'Step 2',
      title: 'Slice on the Plate',
      description:
        '[Step 2: A sharp kitchen knife glides across, cutting each tangy hog plum into crisp bite-sized pieces around the inner seed.]',
      accent: 'bg-turmeric/20 text-tamarind border-turmeric/40',
    },
    {
      step: 'Step 3',
      title: 'Shower with Traditional Masala',
      description:
        '[Step 3: Sun-dried Byadagi chilli powder, roasted mustard, turmeric, and toasted rock salt drop over the fresh hog plum pieces.]',
      accent: 'bg-chilli/15 text-chilli-deep border-chilli/30',
    },
    {
      step: 'Step 4',
      title: 'Stir into a Fragrant Pickle Mix',
      description:
        '[Step 4: Cold-pressed gingelly oil and hing bind the spices and fruit together with a gentle stir until every piece is richly coated.]',
      accent: 'bg-turmeric/25 text-tamarind border-turmeric/45',
    },
    {
      step: 'Step 5',
      title: 'Pack in Glass & Seal Tight',
      description:
        '[Step 5: The fresh Ambate Uppinakayi is packed into a spotless glass jar, sealed with a tight lid, and cured until glowing with flavour.]',
      accent: 'bg-brass/20 text-tamarind border-brass/40',
    },
  ],

  // Grandma's Story (2–3 warm lines)
  story: {
    heading: "Grandma's Story",
    paragraphs: [
      'For over four decades in Mangalore, Sharadamma Ajji has welcomed every hog plum season by sun-drying crisp green ambate and grinding roasted spices on her kitchen counter.',
      'Made in small batches with zero shortcuts, her Ambate Uppinakayi carries the unmistakable warmth of family gatherings and home-cooked meals.',
    ],
  },

  // Ingredients section
  ingredientsNote: 'No preservatives, no artificial colours',
  ingredients: [
    {
      id: 'hogplum',
      name: 'Hog Plum',
      note: 'Fresh, crisp green ambate fruits',
      bg: 'bg-bananaleaf/15 text-bananaleaf',
    },
    {
      id: 'chilli',
      name: 'Chilli Powder',
      note: 'Roasted Byadagi & Guntur chillies',
      bg: 'bg-chilli/15 text-chilli-deep',
    },
    {
      id: 'mustard',
      name: 'Mustard',
      note: 'Cracked & dry-roasted seeds',
      bg: 'bg-turmeric/25 text-tamarind',
    },
    {
      id: 'salt',
      name: 'Rock Salt',
      note: 'Toasted crystal kallu uppu',
      bg: 'bg-amber-100 text-tamarind',
    },
    {
      id: 'turmeric',
      name: 'Turmeric',
      note: 'Pure golden arishina',
      bg: 'bg-turmeric/30 text-tamarind',
    },
    {
      id: 'oil',
      name: 'Gingelly Oil',
      note: 'Cold-pressed sesame oil tempering',
      bg: 'bg-brass/25 text-tamarind',
    },
  ],

  // Products & Order configuration
  // Set `price` to a number (e.g. 180) to enable automatic rupee calculations.
  // While `price` is `null`, cards and summaries display the `₹__` placeholder cleanly.
  products: [
    {
      id: '250g',
      size: '250 g',
      label: 'Taster Glass Jar',
      servings: 'Great for 1–2 weeks of meals',
      price: null,
      pricePlaceholder: '__',
    },
    {
      id: '500g',
      size: '500 g',
      label: 'Family Glass Jar',
      servings: 'Our most popular home pack',
      price: null,
      pricePlaceholder: '__',
    },
    {
      id: '1kg',
      size: '1 kg',
      label: 'Value Batch Jar',
      servings: 'Ideal for pickle lovers & gifting',
      price: null,
      pricePlaceholder: '__',
    },
  ],

  howToOrder: [
    'Choose your jar size',
    'Send the order on WhatsApp',
    'We confirm price and delivery',
    'Pay by UPI or cash on delivery, and we pack and ship fresh',
  ],

  payment: {
    upiId: 'yourname@upi',
    qrImage: 'images/upi-qr.png',
    note: 'Pay after we confirm your order on WhatsApp.',
  },

  delivery: {
    region: 'Delivering across India / only within Karnataka',
    time: '3–5 days',
    shippingCharges: '₹__ / free above ₹__',
  },

  // FAQ Accordion
  faqs: [
    {
      question: 'What is the shelf life of Ambate Uppinakayi?',
      answer:
        'When handled with a clean, dry spoon, the pickle stays fresh for 6 to 9 months at room temperature and even longer when refrigerated.',
    },
    {
      question: 'How should I store the pickle jar?',
      answer:
        'Keep it in a cool, dry place away from moisture and direct sunlight. Always use a dry spoon and close the lid tightly after every serving.',
    },
    {
      question: 'Is it very spicy?',
      answer:
        'It has a balanced, homestyle Mangalore spice level — rich Byadagi chilli warmth paired with tangy hog plum and cooling gingelly oil.',
    },
    {
      question: 'How long does delivery take?',
      answer:
        'Orders are freshly packed after WhatsApp confirmation and typically arrive within 3–5 days depending on your location.',
    },
    {
      question: 'Can I order in bulk for events or gifting?',
      answer:
        'Yes! Mention your required quantity in the order note or message us directly on WhatsApp for custom batch sizes and family packs.',
    },
  ],
};

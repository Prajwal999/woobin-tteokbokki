import type { Dictionary } from './types';

export const en: Dictionary = {
  brand: {
    nameEn: 'Woobin Tteokbokki',
    nameKo: '우빈 떡볶이',
  },
  nav: {
    home: 'Home',
    about: 'About',
    menu: 'Menu',
    howToOrder: 'How to Order',
    hours: 'Opening Hours',
    gallery: 'Gallery',
    reviews: 'Reviews',
  },
  language: {
    label: 'Language',
    en: 'EN',
    ko: '한국어',
  },
  romanization: {
    label: 'Show romanization',
    on: 'Romanization on',
    off: 'Romanization off',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    externalLink: 'Opens in a new tab',
    playPhrase: 'Play pronunciation',
    tooltip: 'Korean word meaning',
  },
  hero: {
    imageAlt: 'The glowing black storefront of Woobin Tteokbokki at night',
    eyebrow: 'A beginner-friendly guide · KAIST area, Daejeon',
    title: 'Your first tteokbokki night in Daejeon',
    nameKo: '우빈 떡볶이',
    nameEn: 'Woobin Tteokbokki',
    tagline: 'A tiny, welcoming shop where the owner remembers your face — and your spice level.',
    description:
      'Use this guide to order with confidence, learn a few Korean phrases, and find the shop near KAIST. No Korean experience needed.',
    primaryCta: 'Start the guide',
    secondaryCta: 'See the menu',
  },
  about: {
    kicker: 'The recommendation',
    title: 'A local shop that makes beginners feel welcome',
    lead: 'If you have never ordered tteokbokki before, start here. The menu is short, the portions are generous, and the owner is used to students finding their way.',
    paragraphs: [
      'Woobin Tteokbokki is a small, brightly lit shop in Eoeun-dong, the neighborhood beside KAIST. Students come for a quick meal after class, and the walls slowly fill up with photos, drawings, and thank-you notes from customers.',
      'The menu is built around one easy idea: choose a set, add a fried snack, and share it at the table. That makes it a comfortable first stop if you are still learning how to read Korean menus.',
      'This page is a guide, not a formal restaurant website. It explains what to order, how to say it in Korean, and what to expect so your first visit feels less like a test.',
    ],
    highlights: [
      {
        title: 'Near campus',
        description: 'Easy to reach from the KAIST area in Eoeun-dong.',
      },
      {
        title: 'Patient with beginners',
        description: 'Point at the menu, ask questions, and take your time.',
      },
      {
        title: 'A photo-wall ritual',
        description: 'Many students leave a photo or note behind after eating.',
      },
    ],
    visitTitle: 'Find the shop',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    hoursNote: 'Check the latest hours on Google Maps before you go.',
    locationNote: 'Use the buttons below to open the exact Google Maps or Naver Map listing.',
  },
  directions: {
    title: 'Directions',
    note: 'Opens the exact listing in a new tab.',
    googleMaps: 'Google Maps',
    naverMaps: 'Naver Map',
    copyAddress: 'Copy address',
    copied: 'Address copied',
    copyFailed: 'Could not copy. Please select the address manually.',
  },
  why: {
    kicker: 'Why this place',
    title: 'Why it works for a first Korean meal',
    intro:
      'You do not need perfect Korean or a big budget to eat well here. These are the small things that make Woobin a good starting point.',
    items: [
      {
        title: 'A short, clear menu',
        description: 'Tteokbokki, twigim, sundae, noodles, and drinks — fewer choices, less stress.',
      },
      {
        title: 'Student-friendly prices',
        description: 'A set or a snack order is an affordable meal between classes.',
      },
      {
        title: 'A social table',
        description: 'Come with friends, order a few things, and share. It is casual by design.',
      },
      {
        title: 'A little piece of KAIST life',
        description: 'The owner and regulars are part of the neighborhood around campus.',
      },
    ],
  },
  tteokbokki: {
    kicker: 'Tteokbokki 101',
    title: 'What exactly is tteokbokki?',
    intro:
      'Tteokbokki is one of Korea’s best-known comfort foods: chewy rice cakes cooked in a sweet, spicy red sauce.',
    pronunciationLabel: 'Say it',
    pronunciation: 'tteok-bok-ki',
    paragraphs: [
      'The main ingredient is tteok, a chewy rice cake. The sauce is usually built on gochujang, a fermented red chili paste, with sugar or syrup for balance.',
      'At Woobin, the sauce is rich and glossy rather than painfully hot. If you are new to Korean food, start with a set and add twigim — the crispy fried snacks are made for dipping.',
    ],
    howToEatTitle: 'How to eat it',
    howToEat: [
      'Pick up a rice cake with chopsticks or a skewer.',
      'Dip it in the sauce and let the extra sauce drip back into the plate.',
      'Eat it while it is warm and chewy, not after it cools down.',
      'Use twigim or eomuk to scoop up the sauce at the end.',
    ],
    words: [
      {
        korean: '떡',
        romanization: 'tteok',
        meaning: 'rice cake',
        hint: 'Chewy rice cakes, usually made from rice flour. The star of tteokbokki.',
      },
      {
        korean: '고추장',
        romanization: 'gochujang',
        meaning: 'red chili paste',
        hint: 'A fermented Korean paste made with chili, rice, and soy. It gives tteokbokki its red color.',
      },
      {
        korean: '튀김',
        romanization: 'twigim',
        meaning: 'fried snack',
        hint: 'Crispy fried food, often served with tteokbokki for dipping.',
      },
      {
        korean: '순대',
        romanization: 'sundae',
        meaning: 'Korean sausage',
        hint: 'A Korean sausage made with noodles, rice, and sometimes pork offal.',
      },
    ],
  },
  menu: {
    kicker: 'Menu',
    title: 'Menu',
    intro: 'Six main items. Prices are in Korean won.',
    beginnerPick: 'Beginner pick',
    unknownPrice: 'Ask at the counter',
    priceNote:
      'Prices are in Korean won (KRW). The menu may contain fish, soy, egg, dairy, or gluten. Ask the owner if you have an allergy.',
  },
  howToOrder: {
    kicker: 'How to order',
    title: 'From the door to the first bite',
    intro:
      'Small Korean restaurants often work differently from big chains. Here is a simple, low-pressure way to order.',
    steps: [
      {
        title: 'Look at the wall menu',
        description: 'The main menu is on the wall above the counter. Take a photo with your phone if you need more time.',
      },
      {
        title: 'Choose a set for your first time',
        description: 'The 떡뛰순 세트 (TteokTwiSun set) gives you tteokbokki, twigim, and sundae in one order.',
      },
      {
        title: 'Order at the counter or call the owner',
        description: 'Say “이거 주세요” (igeo juseyo) and point at the item. “이거” means “this one.”',
      },
      {
        title: 'Pay and enjoy',
        description: 'If you are unsure where to pay, ask “계산은 어디서 해요?” (gyesaneun eodiseo haeyo?).',
      },
    ],
    tipTitle: 'Nervous about speaking?',
    tip: 'You can show this page to the owner or point at the menu. Most small shops are used to students who are still learning Korean.',
  },
  culture: {
    kicker: 'Culture notes',
    title: 'Small habits that make eating out easier',
    intro:
      'These are general Korean dining habits. Every shop is a little different, so follow the owner’s lead.',
    tips: [
      {
        title: 'Say hello when you enter',
        description: 'A simple “안녕하세요” (annyeonghaseyo) is friendly and normal.',
      },
      {
        title: 'Pointing is okay',
        description: 'If the Korean name is hard to say, point at the menu and say “이거 주세요.”',
      },
      {
        title: 'Try “잘 먹겠습니다” before eating',
        description: 'It means “I will eat well” and is a common polite thing to say before a meal.',
      },
      {
        title: 'Ask before taking photos of people',
        description: 'The photo wall is part of the shop. Ask the owner or your friends before posting a clear face photo online.',
      },
    ],
  },
  phrases: {
    kicker: 'Survival Korean',
    title: 'Phrases for your first visit',
    intro:
      'Tap the speaker to hear the Korean pronunciation. You can also show the Hangul to the owner if speaking feels hard.',
    columns: {
      korean: 'Korean',
      romanization: 'Romanization',
      english: 'English',
      listen: 'Listen',
    },
    unsupported: 'Audio pronunciation is not available in this browser.',
  },
  hours: {
    kicker: 'Opening hours',
    title: 'Open every day',
    intro: '1:00 PM – 1:00 AM',
    unverifiedTitle: 'Hours not verified yet',
    fallback: 'Check the latest hours on Google Maps.',
    checkMaps: 'Open in Google Maps',
    openNow: 'Open now',
    closedNow: 'Closed now',
    note: 'Busy hours: around 7:00 PM every evening. Busiest on Thursdays.',
    days: {
      mon: 'Monday',
      tue: 'Tuesday',
      wed: 'Wednesday',
      thu: 'Thursday',
      fri: 'Friday',
      sat: 'Saturday',
      sun: 'Sunday',
    },
  },
  gallery: {
    kicker: 'Gallery',
    title: 'A peek inside Woobin',
    intro:
      'The storefront, the busy photo wall, the menu board, and the students who make the shop feel alive.',
    openImage: 'View larger image',
    close: 'Close',
    next: 'Next image',
    previous: 'Previous image',
    lightboxLabel: 'Photo viewer',
  },
  reviews: {
    kicker: 'Reviews',
    title: 'Leave a note for the next student',
    intro:
      'Tried the shop? Add a short review and a photo if you like. Your entry stays in this browser only.',
    storageNote: 'Reviews are saved on this device only. They are not sent to the restaurant or to a server.',
    formTitle: 'Write a review',
    nameLabel: 'Name (optional)',
    namePlaceholder: 'Your name or nickname',
    anonymous: 'Anonymous student',
    ratingLabel: 'Your rating',
    commentLabel: 'Your review',
    commentPlaceholder: 'What did you order? Was it easy to order? What should the next student know?',
    photoLabel: 'Add photos (optional)',
    photoHelp: 'Up to 3 JPG, PNG, or WebP photos. Each photo must be 5 MB or smaller.',
    addPhotos: 'Choose photos',
    removePhoto: 'Remove photo',
    submit: 'Save review',
    saving: 'Saving review…',
    success: 'Your review was saved on this device.',
    sampleBadge: 'Sample review',
    yourReview: 'Saved on this device',
    delete: 'Delete review',
    deleteConfirm: 'Delete this review from this device?',
    emptyTitle: 'No reviews from this device yet',
    emptyBody: 'Be the first student to leave a note. The sample reviews below show what the form will look like.',
    photosLabel: 'Review photos',
    errors: {
      required: 'Please write a review before saving.',
      rating: 'Please choose a star rating.',
      tooLong: 'Please keep your review under 500 characters.',
      tooManyPhotos: 'You can add up to 3 photos.',
      fileType: 'Please choose JPG, PNG, or WebP photos.',
      fileSize: 'Each photo must be 5 MB or smaller.',
      storage: 'Could not save your review. Your browser storage may be full.',
      imageRead: 'One of the photos could not be read. Please try a different photo.',
    },
  },
  footer: {
    tagline:
      'A student-friendly guide to a small tteokbokki shop near KAIST. Order with confidence, eat well, and leave a note.',
    contactTitle: 'Find us',
    hoursTitle: 'Hours',
    exploreTitle: 'Explore',
    copyright: 'Woobin Tteokbokki guide. All rights reserved.',
    backToTop: 'Back to top',
    madeWith: 'Made for students exploring Korean food in Daejeon.',
  },
};

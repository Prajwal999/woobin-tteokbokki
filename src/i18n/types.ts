export type Language = 'en' | 'ko';

export interface LocalizedText {
  en: string;
  ko: string;
}

export interface Dictionary {
  brand: {
    nameEn: string;
    nameKo: string;
  };
  nav: {
    home: string;
    about: string;
    menu: string;
    howToOrder: string;
    hours: string;
    gallery: string;
    reviews: string;
  };
  language: {
    label: string;
    en: string;
    ko: string;
  };
  romanization: {
    label: string;
    on: string;
    off: string;
  };
  a11y: {
    skipToContent: string;
    mainNav: string;
    openMenu: string;
    closeMenu: string;
    externalLink: string;
    playPhrase: string;
    tooltip: string;
  };
  hero: {
    imageAlt: string;
    eyebrow: string;
    title: string;
    nameKo: string;
    nameEn: string;
    tagline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    paragraphs: string[];
    highlights: { title: string; description: string }[];
    visitTitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursNote: string;
    locationNote: string;
  };
  directions: {
    title: string;
    note: string;
    googleMaps: string;
    naverMaps: string;
    copyAddress: string;
    copied: string;
    copyFailed: string;
  };
  why: {
    kicker: string;
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  tteokbokki: {
    kicker: string;
    title: string;
    intro: string;
    pronunciationLabel: string;
    pronunciation: string;
    paragraphs: string[];
    howToEatTitle: string;
    howToEat: string[];
    words: {
      korean: string;
      romanization: string;
      meaning: string;
      hint: string;
    }[];
  };
  menu: {
    kicker: string;
    title: string;
    intro: string;
    beginnerPick: string;
    unknownPrice: string;
    priceNote: string;
  };
  howToOrder: {
    kicker: string;
    title: string;
    intro: string;
    steps: { title: string; description: string }[];
    tipTitle: string;
    tip: string;
  };
  culture: {
    kicker: string;
    title: string;
    intro: string;
    tips: { title: string; description: string }[];
  };
  phrases: {
    kicker: string;
    title: string;
    intro: string;
    columns: {
      korean: string;
      romanization: string;
      english: string;
      listen: string;
    };
    unsupported: string;
  };
  hours: {
    kicker: string;
    title: string;
    intro: string;
    unverifiedTitle: string;
    fallback: string;
    checkMaps: string;
    openNow: string;
    closedNow: string;
    note: string;
    days: {
      mon: string;
      tue: string;
      wed: string;
      thu: string;
      fri: string;
      sat: string;
      sun: string;
    };
  };
  gallery: {
    kicker: string;
    title: string;
    intro: string;
    openImage: string;
    close: string;
    next: string;
    previous: string;
    lightboxLabel: string;
  };
  reviews: {
    kicker: string;
    title: string;
    intro: string;
    storageNote: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    anonymous: string;
    ratingLabel: string;
    commentLabel: string;
    commentPlaceholder: string;
    photoLabel: string;
    photoHelp: string;
    addPhotos: string;
    removePhoto: string;
    submit: string;
    saving: string;
    success: string;
    sampleBadge: string;
    yourReview: string;
    delete: string;
    deleteConfirm: string;
    emptyTitle: string;
    emptyBody: string;
    photosLabel: string;
    errors: {
      required: string;
      rating: string;
      tooLong: string;
      tooManyPhotos: string;
      fileType: string;
      fileSize: string;
      storage: string;
      imageRead: string;
    };
  };
  footer: {
    tagline: string;
    contactTitle: string;
    hoursTitle: string;
    exploreTitle: string;
    copyright: string;
    backToTop: string;
    madeWith: string;
  };
}

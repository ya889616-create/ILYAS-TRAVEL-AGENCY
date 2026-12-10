import type { Language } from '@/types/travel';

export const TRANSLATIONS: Record<
  Language,
  {
    brandName: string;
    tagline: string;
    nav: {
      home: string;
      national: string;
      international: string;
      airlines: string;
      privateJets: string;
      hotels: string;
      packages: string;
      about: string;
      contact: string;
      auth: string;
      dashboard: string;
      admin: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      ctaExplore: string;
      ctaBook: string;
      searchPlaceholder: string;
      searchButton: string;
    };
    sections: {
      nationalTitle: string;
      nationalSub: string;
      intlTitle: string;
      intlSub: string;
      packagesTitle: string;
      packagesSub: string;
      jetsTitle: string;
      jetsSub: string;
      airlinesTitle: string;
      airlinesSub: string;
      foodTitle: string;
      foodSub: string;
      hotelsTitle: string;
      hotelsSub: string;
      bookNow: string;
      viewDetails: string;
      whatsappBook: string;
      startingFrom: string;
    };
  }
> = {
  en: {
    brandName: 'ILYAS TRAVEL AGENCY',
    tagline: 'Explore the World, Travel Without Limits.',
    nav: {
      home: 'Home',
      national: 'National Tours',
      international: 'International Tours',
      airlines: 'Airlines',
      privateJets: 'Private Jets',
      hotels: 'Hotels',
      packages: 'Tour Packages',
      about: 'About Us',
      contact: 'Contact Us',
      auth: 'Login / Register',
      dashboard: 'Dashboard',
      admin: 'Admin',
    },
    hero: {
      badge: 'BESPOKE PAKISTAN & GLOBAL LUXURY TRAVEL',
      title: 'Explore the World, Travel Without Limits.',
      subtitle:
        'From the majestic peaks of Hunza and Skardu to 10 iconic international destinations, executive airlines, private jet charters, and five-star hospitality.',
      ctaExplore: 'Explore Destinations',
      ctaBook: 'Book Your Journey',
      searchPlaceholder: 'Search Hunza, Switzerland, Maldives, Dubai...',
      searchButton: 'Search',
    },
    sections: {
      nationalTitle: 'National Tours – Explore Pakistan',
      nationalSub: '15 signature destinations across Gilgit-Baltistan, Khyber Pakhtunkhwa, Kashmir, Punjab, Sindh & Balochistan.',
      intlTitle: 'International Tours – 10 Premium Countries',
      intlSub: 'Curated luxury departures from Pakistan with 5-star accommodations, airline options, and complete visa guidance.',
      packagesTitle: 'International Tour Packages',
      packagesSub: '10-Day Premium, 20-Day Luxury, and 27-Day Royal Luxury expeditions with transparent inclusions.',
      jetsTitle: 'Private Jet Charters',
      jetsSub: 'Five elite aircraft categories from Very Light Jets to Heavy Intercontinental Cabins.',
      airlinesTitle: 'International Airline Partners',
      airlinesSub: 'Fly from Pakistan with leading global carriers in Economy, Business, and First Class.',
      foodTitle: 'Luxury Flight Food & Hospitality',
      foodSub: 'Curated inflight and tour dining featuring Continental, Pakistani, International, and Vegetarian menus.',
      hotelsTitle: 'Luxury Hotel Booking & Suites',
      hotelsSub: 'Handpicked 5-star sanctuaries offering Standard, Deluxe, Luxury, and Family suites.',
      bookNow: 'Book Now',
      viewDetails: 'View Details',
      whatsappBook: 'WhatsApp Concierge',
      startingFrom: 'Starting from',
    },
  },
  ur: {
    brandName: 'الیاس ٹریول ایجنسی',
    tagline: 'دنیا کی سیر کریں، بغیر کسی حد کے سفر کریں۔',
    nav: {
      home: 'ہوم',
      national: 'پاکستان ٹورز',
      international: 'انٹرنیشنل ٹورز',
      airlines: 'ایئر لائنز',
      privateJets: 'پرائیویٹ جیٹس',
      hotels: 'ہوٹلز',
      packages: 'ٹور پیکجز',
      about: 'ہمارے بارے میں',
      contact: 'رابطہ کریں',
      auth: 'لاگ ان / رجسٹر',
      dashboard: 'ڈیش بورڈ',
      admin: 'ایڈمن',
    },
    hero: {
      badge: 'پاکستان اور دنیا بھر کے لگژری سفری پیکجز',
      title: 'دنیا کی سیر کریں، بغیر کسی حد کے سفر کریں۔',
      subtitle:
        'ہنزہ اور اسکردو کی بلند و بالا وادیوں سے لے کر دنیا کے 10 بہترین ممالک، بین الاقوامی ایئر لائنز، پرائیویٹ جیٹ چارٹر اور فائیو اسٹار ہوٹلوں تک۔',
      ctaExplore: 'مقامات دیکھیں',
      ctaBook: 'بکنگ کروائیں',
      searchPlaceholder: 'ہنزہ، سوئٹزرلینڈ، مالدیپ، دبئی تلاش کریں...',
      searchButton: 'تلاش',
    },
    sections: {
      nationalTitle: 'نیشنل ٹورز – پاکستان کی سیر',
      nationalSub: 'گلگت بلتستان، خیبر پختونخوا، کشمیر، پنجاب، سندھ اور بلوچستان کے 15 شاندار سیاحتی مقامات۔',
      intlTitle: 'انٹرنیشنل ٹورز – 10 پریمیم ممالک',
      intlSub: 'پاکستان سے فائیو اسٹار ہوٹلز، ایئر لائنز اور ویزا رہنمائی کے ساتھ لگژری بین الاقوامی سفر۔',
      packagesTitle: 'انٹرنیشنل ٹور پیکجز',
      packagesSub: '10 روزہ پریمیم، 20 روزہ لگژری اور 27 روزہ رائل لگژری ٹور پیکجز۔',
      jetsTitle: 'پرائیویٹ جیٹ بکنگ',
      jetsSub: 'ویری لائٹ جیٹ سے لے کر ہیوی لانگ رینج لگژری پرائیویٹ طیارے۔',
      airlinesTitle: 'بین الاقوامی ایئر لائنز',
      airlinesSub: 'پاکستان سے دنیا کی بہترین ایئر لائنز کے ساتھ اکانومی، بزنس اور فرسٹ کلاس سفر۔',
      foodTitle: 'لگژری فلائٹ فوڈ اور مہمان نوازی',
      foodSub: 'پاکستانی، کانٹینینٹل، انٹرنیشنل اور ویجیٹیرین کھانوں کی اعلیٰ سہولیات۔',
      hotelsTitle: 'لگژری ہوٹل اور کمرے',
      hotelsSub: 'اسٹینڈرڈ، ڈیلکس، لگژری اور فیملی سوئٹس کی بکنگ۔',
      bookNow: 'ابھی بک کریں',
      viewDetails: 'تفصیلات دیکھیں',
      whatsappBook: 'واٹس ایپ سپورٹ',
      startingFrom: 'شروعات از',
    },
  },
};

export type Language = 'en' | 'ur';

export type TourScope = 'national' | 'international';

export interface Destination {
  id: number;
  slug: string;
  name: string;
  country: string;
  scope: TourScope;
  region: string;
  tagline: string;
  description: string;
  duration: string;
  pricePkr: number;
  imageUrl: string;
  gallery: string[];
  hotelOptions: string[];
  availableTransport: string[];
  foodFacilities: string[];
  tourGuideInfo: string;
  attractions: string[];
  visaInfo: string;
  airlineOptions: string[];
  departureHubs: string[];
  itinerary: { day: string; title: string; details: string }[];
  featured: boolean;
  active: boolean;
}

export type VehicleCategory = 'Small Vehicles' | 'Coaster / Bus' | 'Hiace / Grand Cabin';

export interface Vehicle {
  id: number;
  name: string;
  model: string;
  category: VehicleCategory;
  capacity: number;
  acAvailable: boolean;
  driverAvailable: boolean;
  pricePerDayPkr: number;
  imageUrl: string;
  availableDates: string;
  features: string[];
  active: boolean;
}

export interface Airline {
  id: number;
  code: string;
  name: string;
  country: string;
  logoText: string;
  accentColor: string;
  coverage: string[];
  economyClass: string;
  businessClass: string;
  firstClass: string | null;
  baggageInfo: string;
  mealInfo: string;
  estimatedFareRangePkr: string;
  baseEstimatePkr: number;
  active: boolean;
}

export interface PrivateJet {
  id: number;
  category: string;
  aircraftName: string;
  capacity: number;
  cabinFacilities: string[];
  foodRefreshments: string[];
  availableServices: string[];
  estimatedHourlyOrTripPkr: number;
  flightDurationEstimate: string;
  wifiEquipped: boolean;
  imageUrl: string;
  active: boolean;
}

export interface HotelRoom {
  type: 'Standard' | 'Deluxe' | 'Luxury' | 'Family';
  pricePerNightPkr: number;
  capacity: number;
  description: string;
  imageUrl: string;
}

export interface Hotel {
  id: number;
  name: string;
  city: string;
  country: string;
  starRating: number;
  description: string;
  imageUrl: string;
  facilities: string[];
  availableDates: string;
  rooms: HotelRoom[];
  active: boolean;
}

export interface TourPackage {
  id: number;
  code: string;
  name: string;
  durationDays: number;
  startingPricePkr: number;
  mealsPerDay: number;
  tourHoursPerDay: number;
  description: string;
  features: string[];
  exclusions: string[];
  dailyScheduleTemplate: {
    time: string;
    activity: string;
    optional: boolean;
  }[];
  active: boolean;
}

export interface FoodItem {
  id: number;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  availabilityNote: string;
}

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  role: 'customer' | 'admin';
  createdAt: string;
}

export type BookingStatus = 'pending' | 'approved' | 'confirmed' | 'rejected' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'refunded';
export type PaymentMethod = 'Bank Transfer' | 'JazzCash' | 'EasyPaisa' | 'Debit Card' | 'Credit Card';

export interface Booking {
  id: number;
  bookingRef: string;
  userId: number | null;
  bookingType: 'national' | 'international' | 'airline' | 'private_jet' | 'hotel' | 'package' | 'transport';
  fullName: string;
  email: string;
  phone: string;
  country: string;
  destination: string;
  passengers: number;
  travelDate: string;
  returnDate: string;
  packageSelection: string;
  transportSelection: string;
  airlineOrJetSelection: string;
  accommodationSelection: string;
  foodPreference: string;
  specialRequests: string;
  packagePricePkr: number;
  additionalServicesPkr: number;
  taxesAndFeesPkr: number;
  totalPricePkr: number;
  advancePaymentPkr: number;
  remainingBalancePkr: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod | '';
  paymentReference: string;
  adminNotes: string;
  createdAt: string;
}

export interface ContactInquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'replied' | 'closed';
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  officeAddress: string;
  supportHours: string;
  googleMapsEmbedUrl: string;
  bankDetails: string;
  jazzCashDetails: string;
  easyPaisaDetails: string;
}

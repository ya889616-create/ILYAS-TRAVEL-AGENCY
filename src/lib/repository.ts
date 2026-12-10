import { getDb } from './db';
import { ensureSeeded } from './seed';
import type {
  Airline,
  Booking,
  ContactInquiry,
  Destination,
  FoodItem,
  Hotel,
  PrivateJet,
  SiteSettings,
  TourPackage,
  User,
  Vehicle,
} from '@/types/travel';
import { sanitizeUser } from './auth';

function parseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function mapDestination(row: Record<string, unknown>): Destination {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    country: String(row.country),
    scope: row.scope === 'international' ? 'international' : 'national',
    region: String(row.region),
    tagline: String(row.tagline),
    description: String(row.description),
    duration: String(row.duration),
    pricePkr: Number(row.price_pkr),
    imageUrl: String(row.image_url),
    gallery: parseJson(String(row.gallery_json), []),
    hotelOptions: parseJson(String(row.hotel_options_json), []),
    availableTransport: parseJson(String(row.available_transport_json), []),
    foodFacilities: parseJson(String(row.food_facilities_json), []),
    tourGuideInfo: String(row.tour_guide_info),
    attractions: parseJson(String(row.attractions_json), []),
    visaInfo: String(row.visa_info),
    airlineOptions: parseJson(String(row.airline_options_json), []),
    departureHubs: parseJson(String(row.departure_hubs_json), []),
    itinerary: parseJson(String(row.itinerary_json), []),
    featured: Boolean(row.featured),
    active: Boolean(row.active),
  };
}

export function listDestinations(filters?: { scope?: string; search?: string; includeInactive?: boolean }): Destination[] {
  ensureSeeded();
  const db = getDb();
  const conditions: string[] = [];
  const params: Array<string | number> = [];

  if (!filters?.includeInactive) {
    conditions.push('active = 1');
  }
  if (filters?.scope === 'national' || filters?.scope === 'international') {
    conditions.push('scope = ?');
    params.push(filters.scope);
  }
  if (filters?.search?.trim()) {
    const q = `%${filters.search.trim().toLowerCase()}%`;
    conditions.push('(LOWER(name) LIKE ? OR LOWER(country) LIKE ? OR LOWER(region) LIKE ? OR LOWER(tagline) LIKE ?)');
    params.push(q, q, q, q);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = db.prepare(`SELECT * FROM destinations ${where} ORDER BY featured DESC, id ASC`).all(...params) as Array<
    Record<string, unknown>
  >;
  return rows.map(mapDestination);
}

export function getDestinationBySlug(slug: string): Destination | null {
  ensureSeeded();
  const db = getDb();
  const row = db.prepare('SELECT * FROM destinations WHERE slug = ?').get(slug) as Record<string, unknown> | undefined;
  return row ? mapDestination(row) : null;
}

export function listVehicles(includeInactive = false): Vehicle[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM vehicles ${includeInactive ? '' : 'WHERE active = 1'} ORDER BY id ASC`)
    .all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    model: String(r.model),
    category: String(r.category) as Vehicle['category'],
    capacity: Number(r.capacity),
    acAvailable: Boolean(r.ac_available),
    driverAvailable: Boolean(r.driver_available),
    pricePerDayPkr: Number(r.price_per_day_pkr),
    imageUrl: String(r.image_url),
    availableDates: String(r.available_dates),
    features: parseJson(String(r.features_json), []),
    active: Boolean(r.active),
  }));
}

export function listAirlines(includeInactive = false): Airline[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM airlines ${includeInactive ? '' : 'WHERE active = 1'} ORDER BY id ASC`)
    .all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    code: String(r.code),
    name: String(r.name),
    country: String(r.country),
    logoText: String(r.logo_text),
    accentColor: String(r.accent_color),
    coverage: parseJson(String(r.coverage_json), []),
    economyClass: String(r.economy_class),
    businessClass: String(r.business_class),
    firstClass: r.first_class ? String(r.first_class) : null,
    baggageInfo: String(r.baggage_info),
    mealInfo: String(r.meal_info),
    estimatedFareRangePkr: String(r.estimated_fare_range_pkr),
    baseEstimatePkr: Number(r.base_estimate_pkr),
    active: Boolean(r.active),
  }));
}

export function listPrivateJets(includeInactive = false): PrivateJet[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM private_jets ${includeInactive ? '' : 'WHERE active = 1'} ORDER BY id ASC`)
    .all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    category: String(r.category),
    aircraftName: String(r.aircraft_name),
    capacity: Number(r.capacity),
    cabinFacilities: parseJson(String(r.cabin_facilities_json), []),
    foodRefreshments: parseJson(String(r.food_refreshments_json), []),
    availableServices: parseJson(String(r.available_services_json), []),
    estimatedHourlyOrTripPkr: Number(r.estimated_price_pkr),
    flightDurationEstimate: String(r.flight_duration_estimate),
    wifiEquipped: Boolean(r.wifi_equipped),
    imageUrl: String(r.image_url),
    active: Boolean(r.active),
  }));
}

export function listHotels(includeInactive = false): Hotel[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM hotels ${includeInactive ? '' : 'WHERE active = 1'} ORDER BY id ASC`)
    .all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    city: String(r.city),
    country: String(r.country),
    starRating: Number(r.star_rating),
    description: String(r.description),
    imageUrl: String(r.image_url),
    facilities: parseJson(String(r.facilities_json), []),
    availableDates: String(r.available_dates),
    rooms: parseJson(String(r.rooms_json), []),
    active: Boolean(r.active),
  }));
}

export function listTourPackages(includeInactive = false): TourPackage[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM tour_packages ${includeInactive ? '' : 'WHERE active = 1'} ORDER BY duration_days ASC`)
    .all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    code: String(r.code),
    name: String(r.name),
    durationDays: Number(r.duration_days),
    startingPricePkr: Number(r.starting_price_pkr),
    mealsPerDay: Number(r.meals_per_day),
    tourHoursPerDay: Number(r.tour_hours_per_day),
    description: String(r.description),
    features: parseJson(String(r.features_json), []),
    exclusions: parseJson(String(r.exclusions_json), []),
    dailyScheduleTemplate: parseJson(String(r.schedule_json), []),
    active: Boolean(r.active),
  }));
}

export function listFoodItems(): FoodItem[] {
  ensureSeeded();
  const db = getDb();
  const rows = db.prepare('SELECT * FROM food_items ORDER BY id ASC').all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    category: String(r.category),
    description: String(r.description),
    imageUrl: String(r.image_url),
    availabilityNote: String(r.availability_note),
  }));
}

export function getSiteSettings(): SiteSettings {
  ensureSeeded();
  const db = getDb();
  const row = db.prepare('SELECT * FROM site_settings WHERE id = 1').get() as Record<string, unknown>;
  return {
    companyName: String(row.company_name),
    tagline: String(row.tagline),
    phone: String(row.phone),
    whatsappNumber: String(row.whatsapp_number),
    email: String(row.email),
    officeAddress: String(row.office_address),
    supportHours: String(row.support_hours),
    googleMapsEmbedUrl: String(row.google_maps_embed_url),
    bankDetails: String(row.bank_details),
    jazzCashDetails: String(row.jazz_cash_details),
    easyPaisaDetails: String(row.easy_paisa_details),
  };
}

export function mapBooking(r: Record<string, unknown>): Booking {
  return {
    id: Number(r.id),
    bookingRef: String(r.booking_ref),
    userId: r.user_id !== null && r.user_id !== undefined ? Number(r.user_id) : null,
    bookingType: String(r.booking_type) as Booking['bookingType'],
    fullName: String(r.full_name),
    email: String(r.email),
    phone: String(r.phone),
    country: String(r.country),
    destination: String(r.destination),
    passengers: Number(r.passengers),
    travelDate: String(r.travel_date),
    returnDate: String(r.return_date),
    packageSelection: String(r.package_selection),
    transportSelection: String(r.transport_selection),
    airlineOrJetSelection: String(r.airline_or_jet_selection),
    accommodationSelection: String(r.accommodation_selection),
    foodPreference: String(r.food_preference),
    specialRequests: String(r.special_requests),
    packagePricePkr: Number(r.package_price_pkr),
    additionalServicesPkr: Number(r.additional_services_pkr),
    taxesAndFeesPkr: Number(r.taxes_and_fees_pkr),
    totalPricePkr: Number(r.total_price_pkr),
    advancePaymentPkr: Number(r.advance_payment_pkr),
    remainingBalancePkr: Number(r.remaining_balance_pkr),
    status: String(r.status) as Booking['status'],
    paymentStatus: String(r.payment_status) as Booking['paymentStatus'],
    paymentMethod: String(r.payment_method) as Booking['paymentMethod'],
    paymentReference: String(r.payment_reference),
    adminNotes: String(r.admin_notes),
    createdAt: String(r.created_at),
  };
}

export function listBookings(userId?: number): Booking[] {
  ensureSeeded();
  const db = getDb();
  const rows = userId
    ? (db.prepare('SELECT * FROM bookings WHERE user_id = ? ORDER BY id DESC').all(userId) as Array<
        Record<string, unknown>
      >)
    : (db.prepare('SELECT * FROM bookings ORDER BY id DESC').all() as Array<Record<string, unknown>>);
  return rows.map(mapBooking);
}

export function listUsers(): User[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare('SELECT id, full_name, email, phone, country, role, created_at FROM users ORDER BY id DESC')
    .all() as Array<{
    id: number;
    full_name: string;
    email: string;
    phone: string;
    country: string;
    role: string;
    created_at: string;
  }>;
  return rows.map(sanitizeUser);
}

export function listContactInquiries(): ContactInquiry[] {
  ensureSeeded();
  const db = getDb();
  const rows = db.prepare('SELECT * FROM contact_inquiries ORDER BY id DESC').all() as Array<
    Record<string, unknown>
  >;
  return rows.map((r) => ({
    id: Number(r.id),
    fullName: String(r.full_name),
    email: String(r.email),
    phone: String(r.phone),
    subject: String(r.subject),
    message: String(r.message),
    status: String(r.status) as ContactInquiry['status'],
    createdAt: String(r.created_at),
  }));
}

export function getAdminStats() {
  ensureSeeded();
  const db = getDb();
  const totalCustomers = (
    db.prepare("SELECT COUNT(*) as cnt FROM users WHERE role = 'customer'").get() as { cnt: number }
  ).cnt;
  const totalBookings = (db.prepare('SELECT COUNT(*) as cnt FROM bookings').get() as { cnt: number }).cnt;
  const pendingBookings = (
    db.prepare("SELECT COUNT(*) as cnt FROM bookings WHERE status = 'pending'").get() as { cnt: number }
  ).cnt;
  const confirmedBookings = (
    db.prepare("SELECT COUNT(*) as cnt FROM bookings WHERE status IN ('approved', 'confirmed')").get() as {
      cnt: number;
    }
  ).cnt;
  const revenueRow = db
    .prepare(
      "SELECT COALESCE(SUM(CASE WHEN payment_status = 'paid' THEN total_price_pkr WHEN payment_status = 'partial' THEN advance_payment_pkr ELSE 0 END), 0) as rev FROM bookings WHERE status != 'cancelled' AND status != 'rejected'"
    )
    .get() as { rev: number };
  const popularDestinations = db
    .prepare(
      'SELECT destination, COUNT(*) as count FROM bookings GROUP BY destination ORDER BY count DESC LIMIT 5'
    )
    .all() as Array<{ destination: string; count: number }>;

  return {
    totalCustomers,
    totalBookings,
    pendingBookings,
    confirmedBookings,
    totalRevenuePkr: revenueRow.rev || 0,
    popularDestinations,
  };
}

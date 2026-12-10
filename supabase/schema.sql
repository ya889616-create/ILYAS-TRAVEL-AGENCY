-- PostgreSQL / Supabase Production Schema for LOGIN TRAVEL AGENCY

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  country TEXT NOT NULL DEFAULT 'Pakistan',
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS destinations (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  scope TEXT NOT NULL CHECK (scope IN ('national', 'international')),
  region TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  duration TEXT NOT NULL,
  price_pkr INTEGER NOT NULL,
  image_url TEXT NOT NULL,
  gallery_json JSONB NOT NULL DEFAULT '[]',
  hotel_options_json JSONB NOT NULL DEFAULT '[]',
  available_transport_json JSONB NOT NULL DEFAULT '[]',
  food_facilities_json JSONB NOT NULL DEFAULT '[]',
  tour_guide_info TEXT NOT NULL,
  attractions_json JSONB NOT NULL DEFAULT '[]',
  visa_info TEXT NOT NULL,
  airline_options_json JSONB NOT NULL DEFAULT '[]',
  departure_hubs_json JSONB NOT NULL DEFAULT '[]',
  itinerary_json JSONB NOT NULL DEFAULT '[]',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS vehicles (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  model TEXT NOT NULL,
  category TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  ac_available BOOLEAN NOT NULL DEFAULT TRUE,
  driver_available BOOLEAN NOT NULL DEFAULT TRUE,
  price_per_day_pkr INTEGER NOT NULL,
  image_url TEXT NOT NULL,
  available_dates TEXT NOT NULL,
  features_json JSONB NOT NULL DEFAULT '[]',
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS airlines (
  id BIGSERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  logo_text TEXT NOT NULL,
  accent_color TEXT NOT NULL,
  coverage_json JSONB NOT NULL DEFAULT '[]',
  economy_class TEXT NOT NULL,
  business_class TEXT NOT NULL,
  first_class TEXT,
  baggage_info TEXT NOT NULL,
  meal_info TEXT NOT NULL,
  estimated_fare_range_pkr TEXT NOT NULL,
  base_estimate_pkr INTEGER NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS private_jets (
  id BIGSERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  aircraft_name TEXT NOT NULL UNIQUE,
  capacity INTEGER NOT NULL,
  cabin_facilities_json JSONB NOT NULL DEFAULT '[]',
  food_refreshments_json JSONB NOT NULL DEFAULT '[]',
  available_services_json JSONB NOT NULL DEFAULT '[]',
  estimated_price_pkr INTEGER NOT NULL,
  flight_duration_estimate TEXT NOT NULL,
  wifi_equipped BOOLEAN NOT NULL DEFAULT FALSE,
  image_url TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS hotels (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  star_rating INTEGER NOT NULL DEFAULT 5,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  facilities_json JSONB NOT NULL DEFAULT '[]',
  available_dates TEXT NOT NULL,
  rooms_json JSONB NOT NULL DEFAULT '[]',
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS tour_packages (
  id BIGSERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  duration_days INTEGER NOT NULL,
  starting_price_pkr INTEGER NOT NULL,
  meals_per_day INTEGER NOT NULL,
  tour_hours_per_day INTEGER NOT NULL,
  description TEXT NOT NULL,
  features_json JSONB NOT NULL DEFAULT '[]',
  exclusions_json JSONB NOT NULL DEFAULT '[]',
  schedule_json JSONB NOT NULL DEFAULT '[]',
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS food_items (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  availability_note TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
  id BIGSERIAL PRIMARY KEY,
  booking_ref TEXT NOT NULL UNIQUE,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  booking_type TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  country TEXT NOT NULL,
  destination TEXT NOT NULL,
  passengers INTEGER NOT NULL DEFAULT 1,
  travel_date TEXT NOT NULL,
  return_date TEXT NOT NULL,
  package_selection TEXT NOT NULL DEFAULT '',
  transport_selection TEXT NOT NULL DEFAULT '',
  airline_or_jet_selection TEXT NOT NULL DEFAULT '',
  accommodation_selection TEXT NOT NULL DEFAULT '',
  food_preference TEXT NOT NULL DEFAULT '',
  special_requests TEXT NOT NULL DEFAULT '',
  package_price_pkr INTEGER NOT NULL DEFAULT 0,
  additional_services_pkr INTEGER NOT NULL DEFAULT 0,
  taxes_and_fees_pkr INTEGER NOT NULL DEFAULT 0,
  total_price_pkr INTEGER NOT NULL DEFAULT 0,
  advance_payment_pkr INTEGER NOT NULL DEFAULT 0,
  remaining_balance_pkr INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  payment_status TEXT NOT NULL DEFAULT 'unpaid',
  payment_method TEXT NOT NULL DEFAULT '',
  payment_reference TEXT NOT NULL DEFAULT '',
  admin_notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  company_name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  email TEXT NOT NULL,
  office_address TEXT NOT NULL,
  support_hours TEXT NOT NULL,
  google_maps_embed_url TEXT NOT NULL,
  bank_details TEXT NOT NULL,
  jazz_cash_details TEXT NOT NULL,
  easy_paisa_details TEXT NOT NULL
);

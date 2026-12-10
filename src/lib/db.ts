import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'login-travel.db');

declare global {
  var __loginTravelDb: DatabaseSync | undefined;
  var __loginTravelSeeded: boolean | undefined;
}

export function getDb(): DatabaseSync {
  if (!globalThis.__loginTravelDb) {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const db = new DatabaseSync(DB_PATH);
    db.exec('PRAGMA journal_mode = WAL;');
    db.exec('PRAGMA foreign_keys = ON;');
    initSchema(db);
    globalThis.__loginTravelDb = db;
  }
  return globalThis.__loginTravelDb;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT 'Pakistan',
      role TEXT NOT NULL DEFAULT 'customer',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS destinations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      country TEXT NOT NULL,
      scope TEXT NOT NULL,
      region TEXT NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      duration TEXT NOT NULL,
      price_pkr INTEGER NOT NULL,
      image_url TEXT NOT NULL,
      gallery_json TEXT NOT NULL,
      hotel_options_json TEXT NOT NULL,
      available_transport_json TEXT NOT NULL,
      food_facilities_json TEXT NOT NULL,
      tour_guide_info TEXT NOT NULL,
      attractions_json TEXT NOT NULL,
      visa_info TEXT NOT NULL,
      airline_options_json TEXT NOT NULL,
      departure_hubs_json TEXT NOT NULL,
      itinerary_json TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS vehicles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      model TEXT NOT NULL,
      category TEXT NOT NULL,
      capacity INTEGER NOT NULL,
      ac_available INTEGER NOT NULL DEFAULT 1,
      driver_available INTEGER NOT NULL DEFAULT 1,
      price_per_day_pkr INTEGER NOT NULL,
      image_url TEXT NOT NULL,
      available_dates TEXT NOT NULL,
      features_json TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS airlines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      country TEXT NOT NULL,
      logo_text TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      coverage_json TEXT NOT NULL,
      economy_class TEXT NOT NULL,
      business_class TEXT NOT NULL,
      first_class TEXT,
      baggage_info TEXT NOT NULL,
      meal_info TEXT NOT NULL,
      estimated_fare_range_pkr TEXT NOT NULL,
      base_estimate_pkr INTEGER NOT NULL,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS private_jets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      aircraft_name TEXT NOT NULL UNIQUE,
      capacity INTEGER NOT NULL,
      cabin_facilities_json TEXT NOT NULL,
      food_refreshments_json TEXT NOT NULL,
      available_services_json TEXT NOT NULL,
      estimated_price_pkr INTEGER NOT NULL,
      flight_duration_estimate TEXT NOT NULL,
      wifi_equipped INTEGER NOT NULL DEFAULT 0,
      image_url TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS hotels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      country TEXT NOT NULL,
      star_rating INTEGER NOT NULL DEFAULT 5,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      facilities_json TEXT NOT NULL,
      available_dates TEXT NOT NULL,
      rooms_json TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS tour_packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      duration_days INTEGER NOT NULL,
      starting_price_pkr INTEGER NOT NULL,
      meals_per_day INTEGER NOT NULL,
      tour_hours_per_day INTEGER NOT NULL,
      description TEXT NOT NULL,
      features_json TEXT NOT NULL,
      exclusions_json TEXT NOT NULL,
      schedule_json TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS food_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      availability_note TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_ref TEXT NOT NULL UNIQUE,
      user_id INTEGER,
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
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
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
  `);
}

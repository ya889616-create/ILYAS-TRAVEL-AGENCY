import bcrypt from 'bcryptjs';
import { getDb } from './db';
import { NATIONAL_DESTINATIONS, INTERNATIONAL_DESTINATIONS } from './seed-destinations';
import {
  SEED_VEHICLES,
  SEED_AIRLINES,
  SEED_PRIVATE_JETS,
  SEED_HOTELS,
  SEED_TOUR_PACKAGES,
  SEED_FOOD_ITEMS,
} from './seed-fleet-hospitality';

const JPG_ASSETS = new Set([
  '/images/hero-luxury',
  '/images/pakistan-hunza',
  '/images/pakistan-skardu',
  '/images/jet-cabin',
  '/images/jet-exterior',
  '/images/hotel-luxury',
  '/images/food-gourmet',
]);

const toJpg = (url: string) => {
  const base = url.replace(/\.(png|jpg|svg)$/i, '');
  return JPG_ASSETS.has(base) ? `${base}.jpg` : `${base}.svg`;
};

export function ensureSeeded(): void {
  const db = getDb();
  if (globalThis.__loginTravelSeeded) return;

  const destCountRow = db.prepare('SELECT COUNT(*) as cnt FROM destinations').get() as { cnt: number };
  if (destCountRow.cnt === 0) {
    const insertDest = db.prepare(`
      INSERT INTO destinations (
        slug, name, country, scope, region, tagline, description, duration, price_pkr,
        image_url, gallery_json, hotel_options_json, available_transport_json,
        food_facilities_json, tour_guide_info, attractions_json, visa_info,
        airline_options_json, departure_hubs_json, itinerary_json, featured, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    for (const d of [...NATIONAL_DESTINATIONS, ...INTERNATIONAL_DESTINATIONS]) {
      insertDest.run(
        d.slug,
        d.name,
        d.country,
        d.scope,
        d.region,
        d.tagline,
        d.description,
        d.duration,
        d.pricePkr,
        toJpg(d.imageUrl),
        JSON.stringify(d.gallery.map(toJpg)),
        JSON.stringify(d.hotelOptions),
        JSON.stringify(d.availableTransport),
        JSON.stringify(d.foodFacilities),
        d.tourGuideInfo,
        JSON.stringify(d.attractions),
        d.visaInfo,
        JSON.stringify(d.airlineOptions),
        JSON.stringify(d.departureHubs),
        JSON.stringify(d.itinerary),
        d.featured ? 1 : 0
      );
    }
  }

  const vehCount = (db.prepare('SELECT COUNT(*) as cnt FROM vehicles').get() as { cnt: number }).cnt;
  if (vehCount === 0) {
    const insertVeh = db.prepare(`
      INSERT INTO vehicles (
        name, model, category, capacity, ac_available, driver_available,
        price_per_day_pkr, image_url, available_dates, features_json, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    for (const v of SEED_VEHICLES) {
      insertVeh.run(
        v.name,
        v.model,
        v.category,
        v.capacity,
        v.acAvailable ? 1 : 0,
        v.driverAvailable ? 1 : 0,
        v.pricePerDayPkr,
        toJpg(v.imageUrl),
        v.availableDates,
        JSON.stringify(v.features)
      );
    }
  }

  const airCount = (db.prepare('SELECT COUNT(*) as cnt FROM airlines').get() as { cnt: number }).cnt;
  if (airCount === 0) {
    const insertAir = db.prepare(`
      INSERT INTO airlines (
        code, name, country, logo_text, accent_color, coverage_json,
        economy_class, business_class, first_class, baggage_info, meal_info,
        estimated_fare_range_pkr, base_estimate_pkr, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    for (const a of SEED_AIRLINES) {
      insertAir.run(
        a.code,
        a.name,
        a.country,
        a.logoText,
        a.accentColor,
        JSON.stringify(a.coverage),
        a.economyClass,
        a.businessClass,
        a.firstClass,
        a.baggageInfo,
        a.mealInfo,
        a.estimatedFareRangePkr,
        a.baseEstimatePkr
      );
    }
  }

  const jetCount = (db.prepare('SELECT COUNT(*) as cnt FROM private_jets').get() as { cnt: number }).cnt;
  if (jetCount === 0) {
    const insertJet = db.prepare(`
      INSERT INTO private_jets (
        category, aircraft_name, capacity, cabin_facilities_json,
        food_refreshments_json, available_services_json, estimated_price_pkr,
        flight_duration_estimate, wifi_equipped, image_url, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    for (const j of SEED_PRIVATE_JETS) {
      insertJet.run(
        j.category,
        j.aircraftName,
        j.capacity,
        JSON.stringify(j.cabinFacilities),
        JSON.stringify(j.foodRefreshments),
        JSON.stringify(j.availableServices),
        j.estimatedPricePkr,
        j.flightDurationEstimate,
        j.wifiEquipped ? 1 : 0,
        toJpg(j.imageUrl)
      );
    }
  }

  const hotelCount = (db.prepare('SELECT COUNT(*) as cnt FROM hotels').get() as { cnt: number }).cnt;
  if (hotelCount === 0) {
    const insertHotel = db.prepare(`
      INSERT INTO hotels (
        name, city, country, star_rating, description, image_url,
        facilities_json, available_dates, rooms_json, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    for (const h of SEED_HOTELS) {
      insertHotel.run(
        h.name,
        h.city,
        h.country,
        h.starRating,
        h.description,
        toJpg(h.imageUrl),
        JSON.stringify(h.facilities),
        h.availableDates,
        JSON.stringify(h.rooms.map((r) => ({ ...r, imageUrl: toJpg(r.imageUrl) })))
      );
    }
  }

  const pkgCount = (db.prepare('SELECT COUNT(*) as cnt FROM tour_packages').get() as { cnt: number }).cnt;
  if (pkgCount === 0) {
    const insertPkg = db.prepare(`
      INSERT INTO tour_packages (
        code, name, duration_days, starting_price_pkr, meals_per_day,
        tour_hours_per_day, description, features_json, exclusions_json, schedule_json, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    for (const p of SEED_TOUR_PACKAGES) {
      insertPkg.run(
        p.code,
        p.name,
        p.durationDays,
        p.startingPricePkr,
        p.mealsPerDay,
        p.tourHoursPerDay,
        p.description,
        JSON.stringify(p.features),
        JSON.stringify(p.exclusions),
        JSON.stringify(p.dailyScheduleTemplate)
      );
    }
  }

  const foodCount = (db.prepare('SELECT COUNT(*) as cnt FROM food_items').get() as { cnt: number }).cnt;
  if (foodCount === 0) {
    const insertFood = db.prepare(`
      INSERT INTO food_items (name, category, description, image_url, availability_note)
      VALUES (?, ?, ?, ?, ?)
    `);
    for (const f of SEED_FOOD_ITEMS) {
      insertFood.run(f.name, f.category, f.description, toJpg(f.imageUrl), f.availabilityNote);
    }
  }

  const settingsCount = (db.prepare('SELECT COUNT(*) as cnt FROM site_settings').get() as { cnt: number }).cnt;
  if (settingsCount === 0) {
    db.prepare(`
      INSERT INTO site_settings (
        id, company_name, tagline, phone, whatsapp_number, email, office_address,
        support_hours, google_maps_embed_url, bank_details, jazz_cash_details, easy_paisa_details
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'ILYAS TRAVEL AGENCY',
      'Explore the World, Travel Without Limits.',
      '03165535235',
      '923165535235',
      'ya889616@gmail.com',
      'Islamabad, Pakistan',
      '24/7',
      'https://maps.google.com/maps?q=Islamabad,Pakistan&z=12&output=embed',
      'Configure Official Bank IBAN / Account Title in Admin Dashboard',
      'Configure Official JazzCash Merchant Account in Admin Dashboard',
      'Configure Official EasyPaisa Merchant Account in Admin Dashboard'
    );
  }

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@logintravel.example').toLowerCase();
  const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  if (!existingAdmin) {
    const adminPass = process.env.ADMIN_PASSWORD || 'Admin@2026!';
    const hash = bcrypt.hashSync(adminPass, 10);
    db.prepare(
      'INSERT INTO users (full_name, email, password_hash, phone, country, role) VALUES (?, ?, ?, ?, ?, ?)'
    ).run('Agency Administrator', adminEmail, hash, '', 'Pakistan', 'admin');
  }

  const demoEmail = 'traveler@logintravel.example';
  const existingDemo = db.prepare('SELECT id FROM users WHERE email = ?').get(demoEmail);
  if (!existingDemo) {
    const hash = bcrypt.hashSync('Travel@2026!', 10);
    db.prepare(
      'INSERT INTO users (full_name, email, password_hash, phone, country, role) VALUES (?, ?, ?, ?, ?, ?)'
    ).run('Zainab Tariq (Demo Traveler)', demoEmail, hash, '', 'Pakistan', 'customer');
  }

  globalThis.__loginTravelSeeded = true;
}

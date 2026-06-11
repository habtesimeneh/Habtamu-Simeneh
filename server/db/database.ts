import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import path from "path";
import fs from "fs";

let dbInstance: Database | null = null;

export async function getDatabase(): Promise<Database> {
  if (dbInstance) {
    return dbInstance;
  }

  const dbFolder = path.join(process.cwd(), "data");
  if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
  }

  const dbPath = path.join(dbFolder, "tsedy_hotel.db");

  // Open the SQLite database
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });

  // Drop old portfolio databases if they exist to start fresh for Tsedy Hotel
  await db.exec(`
    CREATE TABLE IF NOT EXISTS rooms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT NOT NULL,
      capacity INTEGER NOT NULL,
      amenities TEXT NOT NULL,
      featured INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guest_name TEXT NOT NULL,
      guest_email TEXT NOT NULL,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      guests_count INTEGER NOT NULL,
      room_id INTEGER NOT NULL,
      total_price INTEGER NOT NULL,
      status TEXT DEFAULT 'Confirmed',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (room_id) REFERENCES rooms(id)
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guest_name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed default rooms if empty
  const roomCount = await db.get("SELECT COUNT(*) as count FROM rooms");
  if (roomCount.count === 0) {
    const defaultRooms = [
      {
        name: "Standard Room",
        price: 65,
        description: "A comfortable, space-efficient luxury room featuring modern amenities, dynamic workspaces, and elegant high-contrast bathroom fixtures.",
        category: "Standard",
        image_url: "https://images.unsplash.com/photo-1611891487122-207579d67d98?auto=format&fit=crop&w=800&q=80",
        capacity: 2,
        amenities: "Free Wi-Fi, Air Conditioning, Smart TV, Mini-bar, Safety Deposit Box",
        featured: 0,
      },
      {
        name: "Deluxe Room",
        price: 95,
        description: "An elevated luxury sanctuary overlooking the hotel dynamic fountains. Outfitted with high-speed fiber channels, plush bedding, and signature toiletries.",
        category: "Deluxe",
        image_url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
        capacity: 2,
        amenities: "Free Wi-Fi, Mountain View, Smart Mirror, Coffee Brewer, Rainfall Shower",
        featured: 1,
      },
      {
        name: "Executive Suite",
        price: 130,
        description: "Generous multi-room suites curated for high-profile business operators. Incorporates a lounge enclave, high-fidelity acoustic speakers, and executive bath upgrades.",
        category: "Executive",
        image_url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        capacity: 3,
        amenities: "Executive Lounge Access, Dedicated Butler, Bath tub, Smart Workspace, Mini-kitchen",
        featured: 1,
      },
      {
        name: "Presidential Suite",
        price: 200,
        description: "The absolute pinnacle of grandeur in Tsedy Hotel. Expansive layouts encompassing private sun terraces, fine artwork, and 24-hour dedicated butler support channels.",
        category: "Presidential",
        image_url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
        capacity: 4,
        amenities: "Private Terrace, Hot Tub, Welcome Champagne, Premium Spa Privileges, 24/7 Personal Concierge",
        featured: 1,
      },
    ];

    for (const r of defaultRooms) {
      await db.run(
        `INSERT INTO rooms (name, price, description, category, image_url, capacity, amenities, featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
        [r.name, r.price, r.description, r.category, r.image_url, r.capacity, r.amenities, r.featured]
      );
    }
  }

  // Seed default reviews if empty
  const reviewCount = await db.get("SELECT COUNT(*) as count FROM reviews");
  if (reviewCount.count === 0) {
    const defaultReviews = [
      {
        guest_name: "Melaku Kebede",
        rating: 5,
        comment: "Excellent service and world-class luxury at Tsedy Hotel. The executive suite exceeded our highest comfort expectations. Will absolutely return!",
      },
      {
        guest_name: "Sarah Jenkins",
        rating: 5,
        comment: "The fountain views are stunning, and the 24/7 guest care response time was impeccable. Outstanding hospitality!",
      },
      {
        guest_name: "Li Jing",
        rating: 4,
        comment: "Exquisite breakfast options. The dining experience combined local and continental delicacies masterfully.",
      },
    ];

    for (const rev of defaultReviews) {
      await db.run(
        "INSERT INTO reviews (guest_name, rating, comment) VALUES (?, ?, ?);",
        [rev.guest_name, rev.rating, rev.comment]
      );
    }
  }

  dbInstance = db;
  return dbInstance;
}

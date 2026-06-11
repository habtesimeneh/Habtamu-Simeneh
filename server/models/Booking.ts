import { getDatabase } from "../db/database";

export interface IBooking {
  id?: number;
  guest_name: string;
  guest_email: string;
  check_in: string;
  check_out: string;
  guests_count: number;
  room_id: number;
  total_price: number;
  status?: string;
  created_at?: string;
}

export class BookingModel {
  static async getAll(): Promise<IBooking[]> {
    const db = await getDatabase();
    return db.all<IBooking[]>(`
      SELECT bookings.*, rooms.name as room_name, rooms.price as room_price
      FROM bookings 
      JOIN rooms ON bookings.room_id = rooms.id
      ORDER BY bookings.created_at DESC
    `);
  }

  static async create(booking: IBooking): Promise<number> {
    const db = await getDatabase();
    const result = await db.run(
      `INSERT INTO bookings (guest_name, guest_email, check_in, check_out, guests_count, room_id, total_price, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'Confirmed')`,
      [
        booking.guest_name,
        booking.guest_email,
        booking.check_in,
        booking.check_out,
        booking.guests_count,
        booking.room_id,
        booking.total_price,
      ]
    );
    return result.lastID!;
  }

  static async delete(id: number): Promise<boolean> {
    const db = await getDatabase();
    const result = await db.run("DELETE FROM bookings WHERE id = ?", [id]);
    return (result.changes || 0) > 0;
  }

  static async getStats(): Promise<{ total_bookings: number; total_revenue: number; active_guests: number }> {
    const db = await getDatabase();
    const statsResult = await db.get(`
      SELECT 
        COUNT(*) as total_bookings,
        SUM(total_price) as total_revenue,
        SUM(guests_count) as active_guests
      FROM bookings
    `);
    
    return {
      total_bookings: statsResult?.total_bookings || 0,
      total_revenue: statsResult?.total_revenue || 0,
      active_guests: statsResult?.active_guests || 0,
    };
  }
}

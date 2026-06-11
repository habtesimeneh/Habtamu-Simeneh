import { Request, Response } from "express";
import { BookingModel } from "../models/Booking";
import { RoomModel } from "../models/Room";

export class BookingController {
  static async getBookings(req: Request, res: Response): Promise<void> {
    try {
      const bookings = await BookingModel.getAll();
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to load guest reservations list", details: error.message });
    }
  }

  static async createBooking(req: Request, res: Response): Promise<void> {
    try {
      const { guest_name, guest_email, check_in, check_out, guests_count, room_id } = req.body;

      if (!guest_name || !guest_email || !check_in || !check_out || !guests_count || !room_id) {
        res.status(400).json({ error: "Incomplete reservation parameter configurations" });
        return;
      }

      const room = await RoomModel.getById(parseInt(room_id, 10));
      if (!room) {
        res.status(404).json({ error: "Suite ID not registered" });
        return;
      }

      // Calculate simple day difference
      const start = new Date(check_in);
      const end = new Date(check_out);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

      const total_price = room.price * diffDays;

      const bookingId = await BookingModel.create({
        guest_name,
        guest_email,
        check_in,
        check_out,
        guests_count: parseInt(guests_count, 10),
        room_id: parseInt(room_id, 10),
        total_price,
      });

      res.status(201).json({
        id: bookingId,
        guest_name,
        guest_email,
        check_in,
        check_out,
        guests_count,
        room_id,
        total_price,
        status: "Confirmed",
      });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to process database reservation", details: error.message });
    }
  }

  static async cancelBooking(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const success = await BookingModel.delete(parseInt(id, 10));
      if (success) {
        res.json({ message: "Reservation canceled and removed from SQL records" });
      } else {
        res.status(404).json({ error: "Reservation ID not found" });
      }
    } catch (error: any) {
      res.status(500).json({ error: "Failed to cancel reservation", details: error.message });
    }
  }

  static async getStats(req: Request, res: Response): Promise<void> {
    try {
      const stats = await BookingModel.getStats();
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to compile financial metrics", details: error.message });
    }
  }
}

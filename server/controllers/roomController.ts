import { Request, Response } from "express";
import { RoomModel } from "../models/Room";

export class RoomController {
  static async getRooms(req: Request, res: Response): Promise<void> {
    try {
      const rooms = await RoomModel.getAll();
      res.json(rooms);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to load hotel suites", details: error.message });
    }
  }

  static async getRoomById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const room = await RoomModel.getById(parseInt(id, 10));
      if (room) {
        res.json(room);
      } else {
        res.status(404).json({ error: "Room not found" });
      }
    } catch (error: any) {
      res.status(500).json({ error: "Failed to locate room", details: error.message });
    }
  }
}

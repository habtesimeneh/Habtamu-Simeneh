import { getDatabase } from "../db/database";

export interface IRoom {
  id?: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image_url: string;
  capacity: number;
  amenities: string;
  featured?: number;
}

export class RoomModel {
  static async getAll(): Promise<IRoom[]> {
    const db = await getDatabase();
    return db.all<IRoom[]>("SELECT * FROM rooms ORDER BY price ASC");
  }

  static async getById(id: number): Promise<IRoom | undefined> {
    const db = await getDatabase();
    return db.get<IRoom>("SELECT * FROM rooms WHERE id = ?", [id]);
  }
}

import { getDatabase } from "../db/database";

export interface IMessage {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at?: string;
}

export class MessageModel {
  static async getAll(): Promise<IMessage[]> {
    const db = await getDatabase();
    return db.all<IMessage[]>("SELECT * FROM messages ORDER BY created_at DESC");
  }

  static async create(msg: IMessage): Promise<number> {
    const db = await getDatabase();
    const result = await db.run(
      "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)",
      [msg.name, msg.email, msg.subject, msg.message]
    );
    return result.lastID!;
  }

  static async delete(id: number): Promise<boolean> {
    const db = await getDatabase();
    const result = await db.run("DELETE FROM messages WHERE id = ?", [id]);
    return (result.changes || 0) > 0;
  }
}

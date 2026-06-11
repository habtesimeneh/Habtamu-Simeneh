import { getDatabase } from "../db/database";

export interface IReview {
  id?: number;
  guest_name: string;
  rating: number;
  comment: string;
  created_at?: string;
}

export class ReviewModel {
  static async getAll(): Promise<IReview[]> {
    const db = await getDatabase();
    return db.all<IReview[]>("SELECT * FROM reviews ORDER BY created_at DESC");
  }

  static async create(review: IReview): Promise<number> {
    const db = await getDatabase();
    const result = await db.run(
      "INSERT INTO reviews (guest_name, rating, comment) VALUES (?, ?, ?)",
      [review.guest_name, review.rating, review.comment]
    );
    return result.lastID!;
  }
}

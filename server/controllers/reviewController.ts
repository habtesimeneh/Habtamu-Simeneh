import { Request, Response } from "express";
import { ReviewModel } from "../models/Review";

export class ReviewController {
  static async getReviews(req: Request, res: Response): Promise<void> {
    try {
      const reviews = await ReviewModel.getAll();
      res.json(reviews);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to load guest reviews", details: error.message });
    }
  }

  static async createReview(req: Request, res: Response): Promise<void> {
    try {
      const { guest_name, rating, comment } = req.body;
      if (!guest_name || !rating || !comment) {
        res.status(400).json({ error: "Missing review metrics" });
        return;
      }

      const ratingNum = parseInt(rating, 10);
      const reviewId = await ReviewModel.create({
        guest_name,
        rating: isNaN(ratingNum) ? 5 : ratingNum,
        comment,
      });

      res.status(201).json({
        id: reviewId,
        guest_name,
        rating: ratingNum,
        comment,
      });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to save hotel feedback", details: error.message });
    }
  }
}

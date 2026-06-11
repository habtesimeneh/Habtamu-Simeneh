import { Request, Response } from "express";
import { ExperienceModel } from "../models/Experience";

export class ExperienceController {
  static async getExperience(req: Request, res: Response): Promise<void> {
    try {
      const exp = await ExperienceModel.getAll();
      res.json(exp);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to fetch professional experience", details: error.message });
    }
  }

  static async createExperience(req: Request, res: Response): Promise<void> {
    try {
      const { role, company, period, description } = req.body;
      if (!role || !company || !period || !description) {
        res.status(400).json({ error: "Missing experience description details" });
        return;
      }
      const expId = await ExperienceModel.create({ role, company, period, description });
      res.status(201).json({ id: expId, role, company, period, description });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to save experience role", details: error.message });
    }
  }
}

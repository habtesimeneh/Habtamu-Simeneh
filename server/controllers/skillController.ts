import { Request, Response } from "express";
import { SkillModel } from "../models/Skill";

export class SkillController {
  static async getSkills(req: Request, res: Response): Promise<void> {
    try {
      const skills = await SkillModel.getAll();
      res.json(skills);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to fetch skills", details: error.message });
    }
  }

  static async createSkill(req: Request, res: Response): Promise<void> {
    try {
      const { name, category, proficiency } = req.body;
      if (!name || !category || proficiency === undefined) {
        res.status(400).json({ error: "Missing name, category or proficiency" });
        return;
      }
      const profNum = parseInt(proficiency, 10);
      const skillId = await SkillModel.create({
        name,
        category,
        proficiency: isNaN(profNum) ? 80 : profNum,
      });
      res.status(201).json({ id: skillId, name, category, proficiency: profNum });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to save skill", details: error.message });
    }
  }
}

import { getDatabase } from "../db/database";

export interface ISkill {
  id?: number;
  name: string;
  category: string;
  proficiency: number;
}

export class SkillModel {
  static async getAll(): Promise<ISkill[]> {
    const db = await getDatabase();
    return db.all<ISkill[]>("SELECT * FROM skills ORDER BY category, proficiency DESC");
  }

  static async create(skill: ISkill): Promise<number> {
    const db = await getDatabase();
    const result = await db.run(
      "INSERT INTO skills (name, category, proficiency) VALUES (?, ?, ?)",
      [skill.name, skill.category, skill.proficiency]
    );
    return result.lastID!;
  }
}

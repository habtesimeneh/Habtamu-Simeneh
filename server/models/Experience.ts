import { getDatabase } from "../db/database";

export interface IExperience {
  id?: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

export class ExperienceModel {
  static async getAll(): Promise<IExperience[]> {
    const db = await getDatabase();
    return db.all<IExperience[]>("SELECT * FROM experience ORDER BY id ASC");
  }

  static async create(exp: IExperience): Promise<number> {
    const db = await getDatabase();
    const result = await db.run(
      "INSERT INTO experience (role, company, period, description) VALUES (?, ?, ?, ?)",
      [exp.role, exp.company, exp.period, exp.description]
    );
    return result.lastID!;
  }
}

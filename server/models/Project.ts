import { getDatabase } from "../db/database";

export interface IProject {
  id?: number;
  title: string;
  description: string;
  category: string;
  technologies: string;
  github_url?: string;
  live_url?: string;
  progress?: number;
  created_at?: string;
}

export class ProjectModel {
  static async getAll(): Promise<IProject[]> {
    const db = await getDatabase();
    return db.all<IProject[]>("SELECT * FROM projects ORDER BY created_at DESC");
  }

  static async getById(id: number): Promise<IProject | undefined> {
    const db = await getDatabase();
    return db.get<IProject>("SELECT * FROM projects WHERE id = ?", [id]);
  }

  static async create(project: IProject): Promise<number> {
    const db = await getDatabase();
    const result = await db.run(
      `INSERT INTO projects (title, description, category, technologies, github_url, live_url, progress)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        project.title,
        project.description,
        project.category,
        project.technologies,
        project.github_url || "",
        project.live_url || "",
        project.progress !== undefined ? project.progress : 100,
      ]
    );
    return result.lastID!;
  }

  static async delete(id: number): Promise<boolean> {
    const db = await getDatabase();
    const result = await db.run("DELETE FROM projects WHERE id = ?", [id]);
    return (result.changes || 0) > 0;
  }

  static async getStats(): Promise<{ total: number; active: number; averageProgress: number }> {
    const db = await getDatabase();
    const statsResult = await db.get(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN progress < 100 THEN 1 ELSE 0 END) as active,
        AVG(progress) as averageProgress
      FROM projects
    `);
    
    return {
      total: statsResult?.total || 0,
      active: statsResult?.active || 0,
      averageProgress: Math.round(statsResult?.averageProgress || 0),
    };
  }
}

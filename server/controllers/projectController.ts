import { Request, Response } from "express";
import { ProjectModel } from "../models/Project";

export class ProjectController {
  static async getProjects(req: Request, res: Response): Promise<void> {
    try {
      const projects = await ProjectModel.getAll();
      res.json(projects);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to retrieve projects from database", details: error.message });
    }
  }

  static async createProject(req: Request, res: Response): Promise<void> {
    try {
      const { title, description, category, technologies, github_url, live_url, progress } = req.body;

      if (!title || !description || !category || !technologies) {
        res.status(400).json({ error: "Required fields missing: title, description, category, technologies" });
        return;
      }

      const numProgress = progress ? parseInt(progress, 10) : 100;

      const projectId = await ProjectModel.create({
        title,
        description,
        category,
        technologies,
        github_url,
        live_url,
        progress: isNaN(numProgress) ? 100 : numProgress,
      });

      const newProject = await ProjectModel.getById(projectId);
      res.status(201).json(newProject);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to save project into database", details: error.message });
    }
  }

  static async deleteProject(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const success = await ProjectModel.delete(parseInt(id, 10));
      if (success) {
        res.json({ message: "Project deleted successfully" });
      } else {
        res.status(404).json({ error: "Project not found" });
      }
    } catch (error: any) {
      res.status(500).json({ error: "Failed to delete project", details: error.message });
    }
  }

  static async getStats(req: Request, res: Response): Promise<void> {
    try {
      const stats = await ProjectModel.getStats();
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to compute stats from database", details: error.message });
    }
  }
}

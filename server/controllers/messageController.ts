import { Request, Response } from "express";
import { MessageModel } from "../models/Message";

export class MessageController {
  static async getMessages(req: Request, res: Response): Promise<void> {
    try {
      const messages = await MessageModel.getAll();
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to load direct inbox", details: error.message });
    }
  }

  static async submitMessage(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, subject, message } = req.body;
      if (!name || !email || !subject || !message) {
        res.status(400).json({ error: "Missing inquiry parameters" });
        return;
      }

      const msgId = await MessageModel.create({ name, email, subject, message });
      res.status(201).json({ id: msgId, name, email, subject, message, success: true });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to store contact submission", details: error.message });
    }
  }

  static async deleteMessage(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const success = await MessageModel.delete(parseInt(id, 10));
      if (success) {
        res.json({ message: "Inquiry successfully resolved and deleted" });
      } else {
        res.status(404).json({ error: "Inquiry ID not found" });
      }
    } catch (error: any) {
      res.status(500).json({ error: "Failed to resolve contact channel", details: error.message });
    }
  }
}

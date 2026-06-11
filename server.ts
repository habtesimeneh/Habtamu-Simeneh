import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dns from "dns";
import fs from "fs";
import { getDatabase } from "./server/db/database";
import apiRoutes from "./server/routes/routes";

// Force localdns to default values
dns.setDefaultResultOrder("ipv4first");

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Server-side middlewares
  app.use(express.json());

  // Initialize SQLite database on startup
  try {
    const db = await getDatabase();
    console.log("Database initialized successfully at path:", db.config.filename);
  } catch (error) {
    console.error("Critical: Failed to initialize SQLite database:", error);
  }

  // Register API Routes
  app.use("/api", apiRoutes);

  // Healthcheck endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const distPath = path.join(process.cwd(), "dist");
  const hasDist = fs.existsSync(distPath);

  // Vite middleware Setup with self-healing fallback
  if (process.env.NODE_ENV === "production" && hasDist) {
    console.log("Starting server in PRODUCTION static files serving mode...");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware (self-healing fallback)...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Full-Stack Portfolio App running on http://0.0.0.0:${PORT}`);
    console.log(`Development App URL is accessible in the browser.`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server process:", err);
});

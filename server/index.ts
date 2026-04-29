import "dotenv/config";
import express from "express";
import { createServer } from "http";
import path from "path";
import fs from "fs";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter, createContext } from "./routers";

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Trust proxy for secure cookies behind reverse proxy
  app.set("trust proxy", 1);

  // Configure body parser
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ limit: "10mb", extended: true }));

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );

  // Serve static files
  const distPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(import.meta.dirname, "public")
      : path.resolve(import.meta.dirname, "..", "dist", "public");

  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    // SPA fallback
    app.use("*", (_req, res) => {
      res.sendFile(path.resolve(distPath, "index.html"));
    });
  } else {
    console.warn(`No build directory found at ${distPath}. Run 'npm run build' first.`);
    app.get("*", (_req, res) => {
      res.status(503).send("Application not built yet.");
    });
  }

  const port = parseInt(process.env.PORT || "3000");
  server.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${port}/`);
  });
}

startServer().catch(console.error);

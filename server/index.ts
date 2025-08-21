import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handlePredictRisk } from "./routes/health-predict";
import { handleEmergencyAlert } from "./routes/emergency-alert";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // API routes
  app.get("/api/ping", (req, res) => {
    res.json({ message: "pong" });
  });

  app.get("/api/demo", handleDemo);
  app.post("/api/predict-risk", handlePredictRisk);
  app.post("/api/send-alert", handleEmergencyAlert);

  return app;
}

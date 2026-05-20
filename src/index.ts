// src/index.ts
import "dotenv/config";
import express, { Application, Request, Response } from "express";
import privacyPolicyRoutes from "./routes/privacyPolicy.routes";
import { errorHandler } from "./middlewares/privacypolicy.middleware";

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "mybiomtrx Legal API is running",
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use("/api/privacy-policy-mybiomtrx", privacyPolicyRoutes);

// Error Handler (must be last)
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📄 Privacy Policy API: http://localhost:${PORT}/api/privacy-policy-mybiomtrx`);
});
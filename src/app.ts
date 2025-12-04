import express from "express";
import jobsRouter from "./routes/jobs.routes";
import {
  notFoundHandler,
  globalErrorHandler,
} from "./middleware/error.middleware";
import { logger } from "./middleware/logger";

const app = express();

app.use(express.json());

// Health check route
app.get("/", (_req, res) => {
  res.json({ success: true, message: "Video Job Server is running!" });
});

// Log all requests
app.use(logger);

// API routes
app.use(jobsRouter);

// Handle invalid routes (404)
app.use(notFoundHandler);

// Global error handler
app.use(globalErrorHandler);

export default app;

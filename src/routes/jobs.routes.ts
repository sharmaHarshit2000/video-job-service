import { Router } from "express";
import { JobsController } from "../controllers/jobs.controller";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

// Wrap all controller methods with asyncHandler
router.post("/jobs", asyncHandler(JobsController.createJob));
router.get("/jobs/:id", asyncHandler(JobsController.getJob));
router.get("/jobs", asyncHandler(JobsController.listJobs));
router.patch("/jobs/:id", asyncHandler(JobsController.updateStatus));
router.delete("/jobs/:id", asyncHandler(JobsController.deleteJob));

export default router;

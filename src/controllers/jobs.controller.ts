import { Request, Response } from "express";
import { jobsStore } from "../store/jobs.store";
import { JOB_STATUSES, TEMPLATES } from "../constants/jobs.constants";
import { AppError } from "../middleware/error.middleware";

export class JobsController {
  // Create a new job
  static createJob = async (req: Request, res: Response) => {
    const { productImageUrl, template } = req.body;

    // Validate required fields
    if (!productImageUrl || !template) {
      throw new AppError("productImageUrl and template are required", 400);
    }

    // Validate URL
    if (!productImageUrl.startsWith("http")) {
      throw new AppError("Invalid URL", 400);
    }

    // Validate template
    if (!TEMPLATES.includes(template)) {
      throw new AppError("Invalid template", 400);
    }

    const job = jobsStore.createJob(productImageUrl, template);
    return res.status(201).json({ success: true, data: job });
  };

  // Fetch job by ID
  static getJob = async (req: Request, res: Response) => {
    const job = jobsStore.getJob(req.params.id);
    if (!job) throw new AppError("Job not found", 404);

    return res.json({ success: true, data: job });
  };

  // List all jobs
  static listJobs = async (_req: Request, res: Response) => {
    return res.json({ success: true, data: jobsStore.getAllJobs() });
  };

  // Update job status
  static updateStatus = async (req: Request, res: Response) => {
    const { status } = req.body;

    // Validate status
    if (!JOB_STATUSES.includes(status)) {
      throw new AppError("Invalid status", 400);
    }

    const updated = jobsStore.updateJobStatus(req.params.id, status);
    if (!updated) throw new AppError("Job not found", 404);

    return res.json({ success: true, data: updated });
  };

  // Delete job
  static deleteJob = async (req: Request, res: Response) => {
    const deleted = jobsStore.deleteJob(req.params.id);
    if (!deleted) throw new AppError("Job not found", 404);

    return res.json({ success: true, message: "Job deleted" });
  };
}

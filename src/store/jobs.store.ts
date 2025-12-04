import { v4 as uuid } from "uuid";
import { Job } from "../types/job.types";

export class JobsStore {
  private jobs: Job[] = [];

  createJob(productImageUrl: string, template: string): Job {
    const job: Job = {
      id: uuid(),
      productImageUrl,
      template,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.jobs.push(job);
    return job;
  }

  getJob(id: string) {
    return this.jobs.find((j) => j.id === id);
  }

  getAllJobs() {
    return [...this.jobs].sort(
      (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)
    );
  }

  updateJobStatus(id: string, status: Job["status"]) {
    const job = this.getJob(id);
    if (!job) return null;

    job.status = status;
    job.updatedAt = new Date().toISOString();
    return job;
  }

  deleteJob(id: string) {
    const index = this.jobs.findIndex((j) => j.id === id);
    if (index === -1) return false;

    this.jobs.splice(index, 1);
    return true;
  }
}

export const jobsStore = new JobsStore();

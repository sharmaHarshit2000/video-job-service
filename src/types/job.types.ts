export type JobStatus = "pending" | "processing" | "completed" | "failed";

export interface Job {
  id: string;
  productImageUrl: string;
  template: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
}

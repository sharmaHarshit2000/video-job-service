import request from "supertest";
import app from "../app";

let jobId: string;

describe("Video Job API", () => {

  // CREATE
  it("should create a job", async () => {
    const res = await request(app).post("/jobs").send({
      productImageUrl: "https://example.com/shoe.png",
      template: "zoom_in",
    });

    expect(res.status).toBe(201);
    expect(res.body.data.id).toBeDefined();
    jobId = res.body.data.id;
  });

  // GET BY ID
  it("should fetch a job by id", async () => {
    const res = await request(app).get(`/jobs/${jobId}`);

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(jobId);
  });

  // LIST ALL
  it("should list all jobs", async () => {
    const res = await request(app).get("/jobs");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  // UPDATE
  it("should update a job", async () => {
    const res = await request(app)
      .patch(`/jobs/${jobId}`)
      .send({ status: "completed" });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("completed");
  });

  // DELETE
  it("should delete a job", async () => {
    const res = await request(app).delete(`/jobs/${jobId}`);
    expect(res.status).toBe(200);
  });

  // UNKNOWN JOBS
  it("should return 404 for unknown job id", async () => {
    const res = await request(app).get("/jobs/unknown123");
    expect(res.status).toBe(404);
  });
});

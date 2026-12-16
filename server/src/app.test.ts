import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "./app";

describe("API", () => {
  it("health check responds", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
  });

  it("register rejects missing fields", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ email: "a@b.com" });
    expect(res.status).toBe(400);
  });

  it("notes route rejects requests without a token", async () => {
    const res = await request(app).get("/api/notes");
    expect(res.status).toBe(401);
  });
});
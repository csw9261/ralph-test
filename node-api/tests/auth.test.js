import request from "supertest";
import { createApp } from "../src/app.js";

const app = createApp();

describe("POST /auth/register", () => {
  test("새 사용자 등록 성공", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "test@example.com", password: "password123" });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.email).toBe("test@example.com");
    expect(res.body).not.toHaveProperty("password");
  });

  test("이메일 누락 시 400", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ password: "password123" });
    expect(res.status).toBe(400);
  });

  test("비밀번호 누락 시 400", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "test@example.com" });
    expect(res.status).toBe(400);
  });

  test("이미 존재하는 이메일 409", async () => {
    const app2 = createApp();
    await request(app2)
      .post("/auth/register")
      .send({ email: "dup@example.com", password: "pass123" });
    const res = await request(app2)
      .post("/auth/register")
      .send({ email: "dup@example.com", password: "other123" });
    expect(res.status).toBe(409);
  });
});

describe("POST /auth/login", () => {
  test("유효한 자격증명으로 로그인 성공", async () => {
    const app2 = createApp();
    await request(app2)
      .post("/auth/register")
      .send({ email: "login@example.com", password: "pass123" });
    const res = await request(app2)
      .post("/auth/login")
      .send({ email: "login@example.com", password: "pass123" });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  test("잘못된 비밀번호 401", async () => {
    const app2 = createApp();
    await request(app2)
      .post("/auth/register")
      .send({ email: "bad@example.com", password: "correct" });
    const res = await request(app2)
      .post("/auth/login")
      .send({ email: "bad@example.com", password: "wrong" });
    expect(res.status).toBe(401);
  });

  test("존재하지 않는 사용자 401", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "nobody@example.com", password: "pass" });
    expect(res.status).toBe(401);
  });

  test("이메일 누락 시 400", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ password: "pass" });
    expect(res.status).toBe(400);
  });
});

describe("GET /auth/me", () => {
  test("유효한 토큰으로 내 정보 조회", async () => {
    const app2 = createApp();
    await request(app2)
      .post("/auth/register")
      .send({ email: "me@example.com", password: "pass123" });
    const loginRes = await request(app2)
      .post("/auth/login")
      .send({ email: "me@example.com", password: "pass123" });
    const token = loginRes.body.token;

    const res = await request(app2)
      .get("/auth/me")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.email).toBe("me@example.com");
    expect(res.body).not.toHaveProperty("password");
  });

  test("토큰 없이 접근 시 401", async () => {
    const res = await request(app).get("/auth/me");
    expect(res.status).toBe(401);
  });

  test("유효하지 않은 토큰 401", async () => {
    const res = await request(app)
      .get("/auth/me")
      .set("Authorization", "Bearer invalid.token.here");
    expect(res.status).toBe(401);
  });
});

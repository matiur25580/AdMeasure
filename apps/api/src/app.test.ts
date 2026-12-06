import {describe,expect,it} from "vitest";
import request from "supertest";
import {app} from "./app.js";
describe("AdMeasure API foundation",()=>{
 it("returns a database-independent health response",async()=>{
  const response=await request(app).get("/api/v1/health");
  expect(response.status).toBe(200);
  expect(response.body.status).toBe("ok");
  expect(response.body.service).toBe("admeasure-api");
  expect(response.body.timestamp).toBeTypeOf("string");
 });
 it("returns structured not-found errors",async()=>{
  const response=await request(app).get("/api/v1/missing");
  expect(response.status).toBe(404);
  expect(response.body.error.code).toBe("NOT_FOUND");
 });
});

describe("AdMeasure campaign tenant boundary",()=>{
 it("requires an authenticated organization member before listing campaigns",async()=>{
  const response=await request(app).get("/api/v1/organizations/507f1f77bcf86cd799439011/campaigns");
  expect(response.status).toBe(401);
  expect(response.body.error.code).toBe("UNAUTHENTICATED");
 });
 it("requires authentication before campaign creation",async()=>{
  const response=await request(app).post("/api/v1/organizations/507f1f77bcf86cd799439011/campaigns").send({campaignCode:"Q1",name:"Q1 growth",objective:"conversions",budgetCents:100000,currency:"USD",startsAt:"2027-01-01",endsAt:"2027-02-01",channelAllocations:[{channel:"search",budgetCents:50000}]});
  expect(response.status).toBe(401);
 });
});

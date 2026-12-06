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

describe("AdMeasure tracking and conversion tenant boundary",()=>{
 it("requires an authenticated organization member before listing tracking links",async()=>{
  const response=await request(app).get("/api/v1/organizations/507f1f77bcf86cd799439011/intelligence/tracking-links");
  expect(response.status).toBe(401);
  expect(response.body.error.code).toBe("UNAUTHENTICATED");
 });
 it("requires authentication before conversion ingestion",async()=>{
  const response=await request(app).post("/api/v1/organizations/507f1f77bcf86cd799439011/intelligence/conversions").send({eventKey:"event-2027-0001",trackingCode:"opaque-code-123",eventType:"lead",occurredAt:"2027-01-01T00:00:00.000Z",valueCents:0,currency:"USD",consentCaptured:true});
  expect(response.status).toBe(401);
 });
 it("requires authentication before attribution model access",async()=>{
  const response=await request(app).get("/api/v1/organizations/507f1f77bcf86cd799439011/intelligence/attribution-models");
  expect(response.status).toBe(401);
 });
});

describe("AdMeasure tracking and conversion tenant boundary",()=>{
 it("requires authentication before listing tracking links",async()=>{
  const response=await request(app).get("/api/v1/organizations/507f1f77bcf86cd799439011/intelligence/tracking-links");
  expect(response.status).toBe(401);
  expect(response.body.error.code).toBe("UNAUTHENTICATED");
 });
 it("requires authentication before conversion ingestion",async()=>{
  const response=await request(app).post("/api/v1/organizations/507f1f77bcf86cd799439011/intelligence/conversions").send({});
  expect(response.status).toBe(401);
  expect(response.body.error.code).toBe("UNAUTHENTICATED");
 });
 it("requires authentication before attribution preview",async()=>{
  const response=await request(app).post("/api/v1/organizations/507f1f77bcf86cd799439011/intelligence/attribution-preview").send({});
  expect(response.status).toBe(401);
 });
});

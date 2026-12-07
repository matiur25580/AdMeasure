import { describe, expect, it } from "vitest";
import { isTransactionUnavailable } from "./transaction-errors.js";

describe("MongoDB transaction capability detection", () => {
  it("recognizes standalone MongoDB transaction errors", () => {
    expect(isTransactionUnavailable({
      code: 20,
      message: "Transaction numbers are only allowed on a replica set member or mongos"
    })).toBe(true);
  });

  it("recognizes the transaction-unavailable error code name", () => {
    expect(isTransactionUnavailable({ codeName: "IllegalOperation" })).toBe(true);
  });

  it("does not classify unrelated database errors as transaction configuration failures", () => {
    expect(isTransactionUnavailable(new Error("connection timed out"))).toBe(false);
    expect(isTransactionUnavailable(null)).toBe(false);
  });
});

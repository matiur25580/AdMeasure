export function isTransactionUnavailable(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const candidate = error as { code?: unknown; codeName?: unknown; message?: unknown };
  const message = typeof candidate.message === "string" ? candidate.message : "";
  return candidate.code === 20 || candidate.codeName === "IllegalOperation" ||
    message.includes("Transaction numbers are only allowed on a replica set member or mongos");
}

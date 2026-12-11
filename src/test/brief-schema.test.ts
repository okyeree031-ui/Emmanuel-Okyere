import { describe, expect, it } from "vitest";

import { briefSchema } from "@/lib/brief-schema";

const valid = {
  name: "Ama Mensah",
  email: "ama@example.com",
  company: "",
  interest: "Brand graphics",
  budget: "",
  message: "We launch a new shop in March.",
  trap: "",
};

describe("brief rules", () => {
  it("accepts a brief with name, email, need and a short message", () => {
    expect(briefSchema.safeParse(valid).success).toBe(true);
  });
  it("needs a name of at least 2 characters", () => {
    expect(briefSchema.safeParse({ ...valid, name: "A" }).success).toBe(false);
  });
  it("rejects an email without a domain", () => {
    expect(briefSchema.safeParse({ ...valid, email: "ama@example" }).success).toBe(false);
  });
  it("needs a chosen need from the list", () => {
    expect(briefSchema.safeParse({ ...valid, interest: "" }).success).toBe(false);
    expect(briefSchema.safeParse({ ...valid, interest: "Anything" }).success).toBe(false);
  });
  it("needs a message of at least 12 characters", () => {
    expect(briefSchema.safeParse({ ...valid, message: "Hello there" }).success).toBe(false);
  });
  it("accepts the listed budgets only", () => {
    expect(briefSchema.safeParse({ ...valid, budget: "Month — from GHS 2,400" }).success).toBe(true);
    expect(briefSchema.safeParse({ ...valid, budget: "GHS 1" }).success).toBe(false);
  });
});

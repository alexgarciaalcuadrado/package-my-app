import { describe, expect, it } from "vitest";
import { formatDate, formatDuration } from "@/lib/format";

describe("formatDuration", () => {
  it.each([
    [0, "0s"],
    [45, "45s"],
    [60, "1m"],
    [90, "1m 30s"],
    [3600, "1h"],
    [3660, "1h 1m"],
    [7384, "2h 3m"],
  ])("%i seconds -> %s", (input, expected) => {
    expect(formatDuration(input)).toBe(expected);
  });
});

describe("formatDate", () => {
  it("returns a placeholder when not finished", () => {
    expect(formatDate(null)).toBe("Not finished");
    expect(formatDate("")).toBe("Not finished");
  });

  it("formats an ISO date", () => {
    expect(formatDate("2026-03-05T12:00:00Z")).toMatch(/2026/);
  });
});

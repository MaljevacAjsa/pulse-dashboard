import { describe, it, expect } from "vitest";

describe("Pulse application", () => {
  it("should confirm that the testing environment works", () => {
    expect(2 + 2).toBe(4);
  });

  it("should recognize the application name", () => {
    const appName = "Pulse";

    expect(appName).toBe("Pulse");
  });
});

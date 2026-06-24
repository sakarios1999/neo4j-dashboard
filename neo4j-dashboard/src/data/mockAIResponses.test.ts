import { describe, it, expect } from "vitest";
import { mockAIResponses, defaultResponse } from "./mockAIResponses";

describe("mockAIResponses", () => {
  it("contains responses", () => {
    expect(mockAIResponses.length).toBeGreaterThan(0);
  });

  it("every response has keywords and a response text", () => {
    for (const item of mockAIResponses) {
      expect(item.keywords.length).toBeGreaterThan(0);
      expect(item.response.length).toBeGreaterThan(0);
    }
  });

  it("keywords are lowercase strings", () => {
    for (const item of mockAIResponses) {
      for (const keyword of item.keywords) {
        expect(keyword).toBe(keyword.toLowerCase());
      }
    }
  });

  it("responses are non-empty strings", () => {
    for (const item of mockAIResponses) {
      expect(typeof item.response).toBe("string");
      expect(item.response.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("defaultResponse", () => {
  it("is a non-empty string", () => {
    expect(typeof defaultResponse).toBe("string");
    expect(defaultResponse.length).toBeGreaterThan(0);
  });

  it("mentions NDS3", () => {
    expect(defaultResponse).toContain("NDS3");
  });
});

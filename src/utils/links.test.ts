import { describe, expect, it } from "vitest";
import { isSafeExternalUrl } from "./links";

describe("isSafeExternalUrl", () => {
  it("accepts HTTPS URLs", () => {
    expect(isSafeExternalUrl("https://example.com/profile", "url")).toBe(true);
  });

  it("rejects non-HTTPS URLs", () => {
    expect(isSafeExternalUrl("javascript:alert(1)", "url")).toBe(false);
    expect(isSafeExternalUrl("http://example.com", "url")).toBe(false);
  });

  it("accepts valid mailto URLs only", () => {
    expect(isSafeExternalUrl("mailto:person@example.com", "email")).toBe(true);
    expect(isSafeExternalUrl("mailto:not-an-email", "email")).toBe(false);
  });
});

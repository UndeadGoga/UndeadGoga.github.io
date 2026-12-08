import { describe, expect, it } from "vitest";
import { formatFileSize, mediaFolder, mediaUrl } from "./media";

describe("media utilities", () => {
  it("encodes Unicode and spaces while preserving folder separators", () => {
    expect(mediaUrl("office/добрый день.png", "/portfolio/")).toBe("/portfolio/memes/office/%D0%B4%D0%BE%D0%B1%D1%80%D1%8B%D0%B9%20%D0%B4%D0%B5%D0%BD%D1%8C.png");
  });

  it("returns the parent folder for a media path", () => {
    expect(mediaFolder("cybersecurity/nested/image.webp")).toBe("cybersecurity/nested");
  });

  it("formats file sizes for display", () => {
    expect(formatFileSize(0)).toBe("0 B");
    expect(formatFileSize(1024 * 1024)).toBe("1.0 MB");
  });
});

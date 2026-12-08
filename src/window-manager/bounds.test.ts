import { describe, expect, it } from "vitest";
import { constrainWindowRect, resizeFromBottomRight } from "./bounds";

describe("window bounds", () => {
  it("keeps a window inside the viewport and above minimum dimensions", () => {
    expect(constrainWindowRect({ x: -50, y: -40, width: 10, height: 10 }, 800, 600)).toEqual({
      x: 12,
      y: 12,
      width: 320,
      height: 220,
    });
  });

  it("keeps resizing within the viewport", () => {
    expect(resizeFromBottomRight({ x: 100, y: 100, width: 500, height: 300 }, 500, 500, 800, 600)).toEqual({
      x: 12,
      y: 12,
      width: 776,
      height: 528,
    });
  });
});

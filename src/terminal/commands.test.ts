import { describe, expect, it } from "vitest";
import { executeCommand } from "./commands";

describe("virtual terminal commands", () => {
  it("does not execute host commands", () => {
    const result = executeCommand("rm -rf /", { currentPath: "/" });
    expect(result.lines[0]?.tone).toBe("error");
    expect(result.lines[0]?.text).toContain("command not found");
  });

  it("reads only virtual files", () => {
    const result = executeCommand("cat about.txt", { currentPath: "/" });
    expect(result.lines[0]?.text).toContain("fictional personal security operations workstation");
  });

  it("opens the memes application through an explicit alias", () => {
    expect(executeCommand("open memes", { currentPath: "/" }).openApp).toBe("memes");
  });
});

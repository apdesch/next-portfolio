import { describe, expect, it } from "vitest";
import getQrCodePath from "@/lib/getQrCodePath";

describe("getQrCodePath", () => {
  it("draws a square for each dark module at its column and row", () => {
    expect(
      getQrCodePath([
        [true, false],
        [false, true],
      ]),
    ).toBe("M0 0h1v1h-1zM1 1h1v1h-1z");
  });

  it("draws nothing for an all-light grid", () => {
    expect(getQrCodePath([[false, false]])).toBe("");
  });
});

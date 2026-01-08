import { convert } from "./index";

describe("index", () => {
  describe("when converting arabic to roman numerals", () => {
    describe.each([
      [0, ""],
      [1, "I"],
      [2, "II"],
      [3, "III"],
      [4, "IV"],
      [5, "V"],
      [6, "VI"],
      [7, "VII"],
      [8, "VIII"],
      [9, "IX"],
      [10, "X"],
      [40, "XL"],
      [67, "LXVII"],
      [90, "XC"],
      [400, "CD"],
      [900, "CM"],
      [3949, "MMMCMXLIX"],
    ])("and given %i", (arabic, roman) => {
      it(`should return an '${roman}' string`, () => {
        expect(convert(arabic)).toBe(roman);
      });
    });
  });
});

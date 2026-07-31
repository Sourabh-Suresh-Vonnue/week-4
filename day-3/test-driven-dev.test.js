const formatDateModule = require("./format-date");

describe("Test-Driven development", () => {
  const spyOnFormatDate = jest.spyOn(formatDateModule, "formatDate");
  const formatDateFn = formatDateModule.formatDate;

  beforeEach(() => {
    spyOnFormatDate.mockClear();
  });

  describe("formatDate(date, format)", () => {
    test("format DD/MM/YYYY", () => {
      formatDateFn(new Date("2026-07-15"), "DD/MM/YYYY");
      // const actualReturn = spyOnFormatDate.mock.results[0].value;
      expect(spyOnFormatDate).toHaveReturnedWith("15/07/2026");
    });

    test("format YYYY-MM-DD", () => {
      formatDateFn(new Date("2026-07-15"), "YYYY-MM-DD");
      expect(spyOnFormatDate).toHaveReturnedWith("2026-07-15");
    });

    test("format Month DD, YYYY", () => {
      formatDateFn(new Date("2026-07-15"), "Month DD, YYYY");
      expect(spyOnFormatDate).toHaveReturnedWith("July 15, 2026");
    });

    test("format relative", () => {
      const date = new Date("2026-07-15");
      formatDateFn(date, "relative");
      const diff = new Date() - date;
      const diffInDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      if (diffInDays === 0) {
        expect(spyOnFormatDate).toHaveReturnedWith(`Today`);
      } else if (diffInDays > 0) {
        expect(spyOnFormatDate).toHaveReturnedWith(`${diffInDays} days ago`);
      } else {
        expect(spyOnFormatDate).toHaveReturnedWith(`${-diffInDays} days after`);
      }
    });

    test("leap year", () => {
      formatDateFn(new Date("2024-02-29"), "Month DD, YYYY");
      expect(spyOnFormatDate).toHaveReturnedWith("February 29, 2024");
    });

    test("December 31", () => {
      formatDateFn(new Date("2024-12-31"), "Month DD, YYYY");
      expect(spyOnFormatDate).toHaveReturnedWith("December 31, 2024");
    });

    test("invalid date input", () => {
      // formatDateFn(10/2/2026, 'DD/MM/YYYY');
      expect(() => formatDateFn(10 / 2 / 2026, "DD/MM/YYYY")).toThrow(
        "First argument should be a Date object",
      );
    });

    test("invalid format input", () => {
      // formatDateFn(new Date('2026-07-15'), 'DDMMYYYY');
      expect(() => formatDateFn(new Date("2026-07-15"), "DDMMYYYY")).toThrow(
        "Invalid format",
      );
    });

    test("format relative 2", () => {
      const date = new Date("2126-07-15");
      formatDateFn(date, "relative");
      const diff = new Date() - date;
      const diffInDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      if (diffInDays === 0) {
        expect(spyOnFormatDate).toHaveReturnedWith(`Today`);
      } else if (diffInDays > 0) {
        expect(spyOnFormatDate).toHaveReturnedWith(`${diffInDays} days ago`);
      } else {
        expect(spyOnFormatDate).toHaveReturnedWith(`${-diffInDays} days after`);
      }
    });

    test("format relative", () => {
      const date = new Date();
      formatDateFn(date, "relative");
      const diff = new Date() - date;
      const diffInDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      if (diffInDays === 0) {
        expect(spyOnFormatDate).toHaveReturnedWith(`Today`);
      } else if (diffInDays > 0) {
        expect(spyOnFormatDate).toHaveReturnedWith(`${diffInDays} days ago`);
      } else {
        expect(spyOnFormatDate).toHaveReturnedWith(`${-diffInDays} days after`);
      }
    });
  });
});

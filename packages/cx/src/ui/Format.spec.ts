import { describe, it, beforeEach, afterEach } from "vitest";
import assert from "assert";
import { Format, enableCultureSensitiveFormatting } from "./Format";
import { Culture, getDefaultCulture } from "./Culture";

// The `quarter` formatter is registered eagerly when ui/Format is imported,
// so these tests do not need enableCultureSensitiveFormatting().
describe("Format - quarter", function () {
   it("renders the calendar quarter with the default pattern", function () {
      assert.equal(Format.value(new Date(2020, 0, 15), "quarter"), "Q1 2020");
      assert.equal(Format.value(new Date(2020, 5, 1), "quarter"), "Q2 2020");
      assert.equal(Format.value(new Date(2020, 11, 31), "quarter"), "Q4 2020");
   });

   it("supports custom patterns and the {yy} token", function () {
      assert.equal(Format.value(new Date(2020, 0, 1), "quarter;{yy}Q{q}"), "20Q1");
      assert.equal(Format.value(new Date(2020, 8, 1), "quarter;{q}Q{yyyy}"), "3Q2020");
   });

   it("accepts both lowercase and uppercase placeholders", function () {
      assert.equal(Format.value(new Date(2020, 0, 1), "quarter;{YY}Q{Q}"), "20Q1");
      assert.equal(Format.value(new Date(2020, 0, 1), "quarter;Q{Q} {YYYY}"), "Q1 2020");
   });

   it("treats the input as an exclusive range end with the exclusive flag", function () {
      assert.equal(Format.value(new Date(2021, 0, 1), "quarter;{yy}Q{q};exclusive"), "20Q4");
      assert.equal(Format.value(new Date(2021, 0, 1), "quarter;{yy}Q{q};ex"), "20Q4");
   });

   it("falls back to the default pattern when the pattern argument is empty (quarter;;e)", function () {
      assert.equal(Format.value(new Date(2021, 0, 1), "quarter;;e"), "Q4 2020");
      assert.equal(Format.value(new Date(2020, 0, 1), "quarter;;e"), "Q4 2019");
   });
});

describe("Format - accounting flag", function () {
   beforeEach(function () {
      enableCultureSensitiveFormatting();
      Culture.setCulture("en-US");
   });

   afterEach(function () {
      getDefaultCulture().defaultCurrency = "USD";
      Culture.setCulture("en");
   });

   it("wraps negative currency amounts in parentheses", function () {
      assert.equal(Format.value(-1234.5, "currency;USD;2;2;a"), "($1,234.50)");
      assert.equal(Format.value(1234.5, "currency;USD;2;2;a"), "$1,234.50");
      assert.equal(Format.value(-1234.5, "currency;EUR;0;0;a"), "(€1,235)");
   });

   it("applies to the default currency", function () {
      Culture.setDefaultCurrency("EUR");
      assert.equal(Format.value(-5, "currency;;0;0;a"), "(€5)");
   });

   it("combines with the sign flag", function () {
      assert.equal(Format.value(-5, "currency;USD;0;0;+a"), "($5)");
      assert.equal(Format.value(5, "currency;USD;0;0;+a"), "+$5");
   });

   it("follows the culture's accounting pattern", function () {
      Culture.setCulture("de-DE");
      assert.equal(Format.value(-5, "currency;EUR;0;0;a"), "-5 €");
   });

   it("wraps negative numbers and percentages in parentheses", function () {
      assert.equal(Format.value(-1234.5, "n;2;2;a"), "(1,234.50)");
      assert.equal(Format.value(1234.5, "n;2;2;a"), "1,234.50");
      assert.equal(Format.value(-0.052, "p;1;1;a"), "(5.2%)");
      assert.equal(Format.value(-5.2, "ps;1;1;a"), "(5.2%)");
   });

   it("combines with the sign flag for numbers", function () {
      assert.equal(Format.value(-5, "n;0;0;+a"), "(5)");
      assert.equal(Format.value(5, "n;0;0;+a"), "+5");
   });

   it("shows values that round to zero without a sign", function () {
      assert.equal(Format.value(-0.001, "n;2;2;a"), "0.00");
      assert.equal(Format.value(-0.001, "currency;USD;2;2;a"), "$0.00");
      assert.equal(Format.value(-0.00001, "p;1;1;a"), "0.0%");
      assert.equal(Format.value(-0.005, "n;2;2;a"), "(0.01)");
   });
});

describe("Format - zero flag", function () {
   beforeEach(function () {
      enableCultureSensitiveFormatting();
      Culture.setCulture("en-US");
   });

   afterEach(function () {
      Culture.setCulture("en");
   });

   it("shows zero as null text", function () {
      assert.equal(Format.value(0, "n;2;2;z|-"), "-");
      assert.equal(Format.value(-0, "n;2;2;z|-"), "-");
      assert.equal(Format.value(0, "currency;USD;2;2;z|n/a"), "n/a");
      assert.equal(Format.value(0, "p;0;0;z"), "");
      assert.equal(Format.value(0, "ps;0;0;z|-"), "-");
      assert.equal(Format.value(5, "n;2;2;z|-"), "5.00");
   });

   it("treats values that round to zero at the displayed precision as zero", function () {
      assert.equal(Format.value(0.1 + 0.2 - 0.3, "n;2;2;z|-"), "-");
      assert.equal(Format.value(0.0049999, "n;2;2;z|-"), "-");
      assert.equal(Format.value(0.005, "n;2;2;z|-"), "0.01");
      assert.equal(Format.value(0.00004, "p;2;2;z|-"), "-");
      assert.equal(Format.value(0.00005, "p;2;2;z|-"), "0.01%");
      assert.equal(Format.value(0.004, "ps;2;2;z|-"), "-");
   });

   it("agrees with the displayed value at the rounding boundary", function () {
      for (let digits = 0; digits <= 10; digits++) {
         for (let [format, half] of [
            [`n;${digits};${digits}`, Number(`5e-${digits + 1}`)],
            [`p;${digits};${digits}`, Number(`5e-${digits + 3}`)],
         ] as const) {
            for (let value of [half, half * (1 - 1e-12), half * (1 + 1e-12)]) {
               let displaysZero = /^[0.]+%?$/.test(Format.value(value, format));
               assert.equal(Format.value(value, format + ";z|-") == "-", displaysZero, `${value} with ${format}`);
            }
         }
      }
   });

   it("treats only exact zero as zero with compact notation", function () {
      assert.equal(Format.value(0, "n;0;0;cz|-"), "-");
      assert.equal(Format.value(0.1, "n;0;0;cz|-"), "0");
   });

   it("skips chained formats", function () {
      assert.equal(Format.value(0, "n;2;2;z:wrap;[;]|-"), "-");
      assert.equal(Format.value(5, "n;2;2;z:wrap;[;]|-"), "[5.00]");
   });

   it("combines with the accounting flag", function () {
      assert.equal(Format.value(-0.001, "n;2;2;az|-"), "-");
      assert.equal(Format.value(-5, "n;2;2;az|-"), "(5.00)");
   });
});

describe("Format - significant digits flag", function () {
   beforeEach(function () {
      enableCultureSensitiveFormatting();
      Culture.setCulture("en-US");
   });

   afterEach(function () {
      Culture.setCulture("en");
   });

   it("rounds to the maximum number of significant digits", function () {
      assert.equal(Format.value(1234.5, "n;;3;s"), "1,230");
      assert.equal(Format.value(0.012345, "n;;3;s"), "0.0123");
      assert.equal(Format.value(1.1, "n;;3;s"), "1.1");
   });

   it("keeps trailing zeros up to the minimum number of significant digits", function () {
      assert.equal(Format.value(1.1, "n;3;3;s"), "1.10");
      assert.equal(Format.value(1.1, "n;3;;s"), "1.10");
      assert.equal(Format.value(1.1, "n;2;4;s"), "1.1");
      assert.equal(Format.value(1.23456, "n;2;4;s"), "1.235");
   });

   it("uses exactly three significant digits by default", function () {
      assert.equal(Format.value(1234.5, "n;;;s"), "1,230");
      assert.equal(Format.value(1.1, "n;s"), "1.10");
      assert.equal(Format.value(1000000, "n;cs"), "1.00M");
      assert.equal(Format.value(1000000, "n;3;cs"), "1.00M");
      assert.equal(Format.value(1000000, "n;;3;cs"), "1M");
   });

   it("gives even precision with compact notation", function () {
      let values = [1177515, 894298, 772095, 11340425];
      assert.deepEqual(
         values.map((v) => Format.value(v, "n;;3;cs")),
         ["1.18M", "894K", "772K", "11.3M"],
      );
   });

   it("works with percentages and currencies", function () {
      assert.equal(Format.value(0.123456, "p;;3;s"), "12.3%");
      assert.equal(Format.value(12.3456, "ps;;3;s"), "12.3%");
      assert.equal(Format.value(1234.5, "currency;USD;;3;s"), "$1,230");
      assert.equal(Format.value(1177515, "currency;USD;;3;cs"), "$1.18M");
   });

   it("combines with the other flags", function () {
      assert.equal(Format.value(1234.5, "n;;3;+s"), "+1,230");
      assert.equal(Format.value(-1234.5, "n;;3;as"), "(1,230)");
      assert.equal(Format.value(-1234.5, "currency;USD;;3;as"), "($1,230)");
      assert.equal(Format.value(0, "n;;3;sz|-"), "-");
   });

   it("treats only exact zero as zero", function () {
      assert.equal(Format.value(0.0001234, "n;;3;sz|-"), "0.000123");
      assert.equal(Format.value(-0.0001234, "n;;3;as"), "(0.000123)");
   });
});

describe("Format - flags after the last digit argument", function () {
   beforeEach(function () {
      enableCultureSensitiveFormatting();
      Culture.setCulture("en-US");
   });

   afterEach(function () {
      Culture.setCulture("en");
   });

   it("reads flags in place of the min digits", function () {
      for (let [short, full] of [
         ["n;c", "n;;;c"],
         ["n;cs", "n;;;cs"],
         ["p;a", "p;;;a"],
         ["ps;+", "ps;;;+"],
         ["currency;USD;a", "currency;USD;;;a"],
      ])
         for (let value of [-1234.5, -0.0523, 1177515])
            assert.equal(Format.value(value, short), Format.value(value, full), `${value} with ${short}`);
      assert.equal(Format.value(1177515, "n;cs"), "1.18M");
   });

   it("reads flags in place of the max digits", function () {
      assert.equal(Format.value(1.1, "n;3;s"), "1.10");
      assert.equal(Format.value(-1234.5, "n;2;a"), "(1,234.50)");
      assert.equal(Format.value(-5.2, "ps;1;a"), "(5.2%)");
   });

   it("reads flags after the currency code", function () {
      assert.equal(Format.value(-1234.5, "currency;USD;2;a"), "($1,234.50)");
      assert.equal(Format.value(1177515, "currency;USD;3;cs"), "$1.18M");
      assert.equal(Format.value(105000, "currency;;c"), "$105K");
      assert.equal(Format.value(105000, "currency;EUR;c"), "€105K");
   });

   it("keeps flags at the fixed position", function () {
      assert.equal(Format.value(-1234.5, "n;2;2;a"), "(1,234.50)");
      assert.equal(Format.value(1.1, "n;;3;s"), "1.1");
   });

   it("rejects digits after the flags", function () {
      for (let format of ["n;c;2", "n;s;3", "n;2;c;4", "n;;c;4", "currency;USD;a;2"])
         assert.throws(() => Format.value(-1234.5, format), /must come after the digits/, format);
   });

   it("ignores unknown flags", function () {
      assert.equal(Format.value(-1234.5, "n;2;cx"), Format.value(-1234.5, "n;2;;c"));
      assert.equal(Format.value(-1234.5, "n;2;cx"), "-1.23K");
      assert.equal(Format.value(-1234.5, "n;x"), Format.value(-1234.5, "n;;;x"));
      assert.equal(Format.value(-1234.5, "n;2;2;cx"), "-1.23K");
   });

   it("keeps the null text and chained formats", function () {
      assert.equal(Format.value(0, "n;2;z|-"), "-");
      assert.equal(Format.value(5, "n;0;z:wrap;[;]|-"), "[5]");
   });
});

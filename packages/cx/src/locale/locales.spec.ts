import { readdirSync } from "fs";
import { fileURLToPath } from "url";
import { afterAll, beforeAll, describe, it, vi } from "vitest";
import assert from "assert";
import { StringTemplate } from "../data/StringTemplate";
import { Culture } from "../ui/Culture";
import { enableCultureSensitiveFormatting } from "../ui/Format";
import { Localization } from "../ui/Localization";
import * as widgets from "../widgets";

const cultures = readdirSync(fileURLToPath(new URL(".", import.meta.url)))
   .filter((file) => !file.includes(".spec."))
   .map((file) => file.replace(".ts", ""));

// culture => "Widget.property" => value
const texts: Record<string, Record<string, unknown>> = {};

describe("locales", () => {
   beforeAll(async () => {
      enableCultureSensitiveFormatting();
      let localize = vi.spyOn(Localization, "localize");
      for (let culture of cultures) {
         localize.mockClear();
         await import(`./${culture}.ts`);
         texts[culture] = {};
         for (let [target, key, values] of localize.mock.calls) {
            assert.equal(target, culture);
            for (let name in values) texts[culture][`${key.replace("cx/widgets/", "")}.${name}`] = values[name];
         }
      }
      localize.mockRestore();
   });

   afterAll(() => {
      Culture.setCulture("en-us");
      Culture.setCulture("en");
   });

   it("set only properties that widgets have", () => {
      for (let key in texts["en-us"]) {
         let [widget, property] = key.split(".");
         assert.ok(property in (widgets as any)[widget].prototype, key);
      }
   });

   for (let culture of cultures) {
      it(`${culture} translates all texts and keeps the placeholders`, () => {
         let expected = texts["en-us"];
         assert.deepEqual(Object.keys(texts[culture]).sort(), Object.keys(expected).sort());

         let placeholders = (text: unknown) => (String(text).match(/\{\d[^}]*\}/g) ?? []).sort();
         for (let key in expected) {
            assert.equal(typeof texts[culture][key], typeof expected[key], key);
            assert.deepEqual(placeholders(texts[culture][key]), placeholders(expected[key]), key);
         }
      });

      it(`${culture} texts can be formatted`, () => {
         Culture.setCulture(culture);
         let date = new Date(2026, 11, 24);
         assert.ok(StringTemplate.format(texts[culture]["Calendar.maxValueErrorText"] as string, date).includes("24"));
         assert.ok(StringTemplate.format(texts[culture]["NumberField.maxValueErrorText"] as string, 5).includes("5"));
         let missing = StringTemplate.format(texts[culture]["TextField.minLengthValidationErrorText"] as string, 10, 3);
         assert.ok(missing.includes("7") && !missing.includes("{"), missing);
      });
   }
});

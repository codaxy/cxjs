import { afterEach, describe, it, vi } from "vitest";
import assert from "assert";
import { createModel } from "../data/createAccessorModelProxy";
import { Console } from "../util/Console";
import { Widget } from "./Widget";
import { createFunctionalComponent } from "./createFunctionalComponent";
import { LabelsLeftLayout } from "./layout/LabelsLeftLayout";

describe("createFunctionalComponent layout property", () => {
   const m = createModel<{ layout: string }>();

   const Dashboard = createFunctionalComponent(function Dashboard(props: { layout?: any }) {
      return (
         <cx>
            <div />
         </cx>
      );
   });

   function warnings(layout: any) {
      let warn = vi.spyOn(Console, "warn").mockImplementation(() => {});
      try {
         Widget.create(
            <cx>
               <Dashboard layout={layout} />
            </cx>,
         );
      } catch {
         // unknown aliases cannot be created
      }
      return warn.mock.calls.map((args) => args[0] as string);
   }

   afterEach(() => {
      vi.restoreAllMocks();
   });

   it("warns if the value is not a layout", () => {
      for (let layout of ["compact", 2, { columns: 3 }, () => "compact", m.layout]) {
         let messages = warnings(layout);
         assert.equal(messages.length, 1);
         assert.ok(messages[0].includes('"layout" property of Dashboard'), messages[0]);
         vi.restoreAllMocks();
      }
   });

   it("does not warn if the value is a layout or not set", () => {
      for (let layout of [
         undefined,
         null,
         LabelsLeftLayout,
         { type: LabelsLeftLayout, columns: 2 },
         new LabelsLeftLayout({}),
         "pure-container",
         <cx>
            <LabelsLeftLayout />
         </cx>,
      ])
         assert.deepEqual(warnings(layout), []);
   });
});

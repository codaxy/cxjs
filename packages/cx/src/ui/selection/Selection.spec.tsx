import { describe, it } from "vitest";
import { createModel } from "../../data/createAccessorModelProxy";
import { Grid } from "../../widgets/grid/Grid";
import { KeySelection } from "./KeySelection";
import { PropertySelection } from "./PropertySelection";
import { Selection, SimpleSelection, SimpleSelectionConfig } from "./Selection";

describe("Selection types", () => {
   const m = createModel<{ records: { id: number }[]; selection: any }>();

   it("accept bind only in selections which use it", () => {
      new KeySelection({ bind: m.selection });
      new SimpleSelection({ bind: m.selection });
      new SimpleSelection({ bind: "selection" });

      // @ts-expect-error - the selection is stored in the records
      new PropertySelection({ bind: "selection" });
   });

   it("are accepted by widgets", () => {
      <cx>
         <Grid records={m.records} selection={{ type: KeySelection, bind: m.selection }} />
         <Grid records={m.records} selection={{ type: SimpleSelection, bind: m.selection }} />
         <Grid records={m.records} selection={{ type: PropertySelection, multiple: true }} />
      </cx>;
   });

   it("are checked in widgets", () => {
      <cx>
         {/* @ts-expect-error - bind is not a path */}
         <Grid records={m.records} selection={{ type: KeySelection, bind: 5 }} />
      </cx>;
   });

   it("can be custom", () => {
      interface CustomSelectionConfig extends SimpleSelectionConfig {
         limit?: number;
      }

      class CustomSelection extends Selection {
         constructor(config?: CustomSelectionConfig) {
            super(config);
         }
      }

      <cx>
         <Grid records={m.records} selection={{ type: CustomSelection, bind: "selection", limit: 3 }} />
      </cx>;
   });
});

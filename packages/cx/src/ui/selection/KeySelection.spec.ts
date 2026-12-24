import { describe, it } from "vitest";
import assert from "assert";
import { createModel } from "../../data/createAccessorModelProxy";
import { Store } from "../../data/Store";
import { KeySelection, KeySelectionConfig } from "./KeySelection";

interface Model {
   selection: any;
}

const m = createModel<Model>();
const records = [{ id: 1 }, { id: 2 }, { id: 3 }];

describe("KeySelection", () => {
   const sources: Record<string, (store: Store) => KeySelectionConfig> = {
      "bind as a path": () => ({ bind: "selection" }),
      "bind as an accessor chain": () => ({ bind: m.selection }),
      "bind as a ref": (store) => ({ bind: store.ref(m.selection) }),
      "selection as a binding": () => ({ selection: { bind: "selection" } }),
      "selection as an accessor chain": () => ({ selection: m.selection }),
      "selection as a ref": (store) => ({ selection: store.ref(m.selection) }),
   };

   function setup(source: string, config: KeySelectionConfig = {}) {
      let store = new Store();
      let selection = KeySelection.create(KeySelection, { ...sources[source](store), ...config });
      selection.configureWidget({});
      return {
         store,
         select: (index: number, options?: any) => selection.select(store, records[index], index, options),
         selected: () => records.filter((r, i) => selection.isSelected(store, r, i)).map((r) => r.id),
      };
   }

   for (let source in sources) {
      it(`supports ${source}`, () => {
         let { store, select, selected } = setup(source);
         select(1);
         assert.equal(store.get(m.selection), 2);
         assert.deepEqual(selected(), [2]);

         select(1, { toggle: true });
         assert.equal("selection" in store.getData(), false);
         assert.deepEqual(selected(), []);
      });

      it(`supports ${source} with multiple selection`, () => {
         let { store, select, selected } = setup(source, { multiple: true });
         select(0);
         select(2, { add: true });
         assert.deepEqual(store.get(m.selection), [1, 3]);
         assert.deepEqual(selected(), [1, 3]);

         let hash = setup(source, { multiple: true, storage: "hash" });
         hash.select(1);
         assert.deepEqual(hash.store.get(m.selection), { 2: true });
         assert.deepEqual(hash.selected(), [2]);
      });
   }
});

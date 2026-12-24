import { Selection, SelectionConfig, SelectionOptions } from "./Selection";
import { isArray } from "../../util/isArray";
import { isString } from "../../util/isString";
import { isNonEmptyArray } from "../../util/isNonEmptyArray";
import { shallowEquals } from "../../util/shallowEquals";
import { AccessorChain, isAccessorChain } from "../../data/createAccessorModelProxy";
import { Ref } from "../../data/Ref";
import { View } from "../../data/View";
import { Prop } from "../Prop";

export interface KeySelectionConfig extends Omit<SelectionConfig, "bind"> {
   /** Binding path or a ref for selection state. */
   bind?: string | AccessorChain<any> | Ref<any>;

   /** Name of the field used as a key. Default is `id`. */
   keyField?: string;

   /** Storage format. Can be `array` or `hash`. Default is `array`. */
   storage?: string;

   /** Selection binding or a ref. */
   selection?: Prop<any> | Ref<any>;
}

export class KeySelection extends Selection {
   declare selection: any;
   declare key: any;
   declare keyField: string | false;
   declare keyFields: string[];
   declare initialized: boolean;
   declare storage: string;

   constructor(config?: KeySelectionConfig) {
      super(config as SelectionConfig);
   }

   init(): void {
      let selection = this.selection || this.bind || {};
      this.selection = isString(selection) || isAccessorChain(selection) ? { bind: selection } : selection;

      if (isArray(this.keyFields)) this.keyField = false;

      this.initialized = true;
   }

   getKey(record: any): any {
      if (this.key != null) return this.key;

      if (!record) return null;

      if (this.keyField) return record[this.keyField];

      var key: any = {};
      this.keyFields!.forEach((k) => {
         key[k] = record[k];
      });
      return key;
   }

   areKeysEqual(key1: any, key2: any): boolean {
      if (this.keyField) return key1 === key2 && key1 != null;

      if (!key1 || !key2) return false;

      return !this.keyFields!.some((k) => key1[k] !== key2[k]);
   }

   declareData(...args: any[]): any {
      return super.declareData(
         {
            $selection: { structured: true },
         },
         ...args,
      );
   }

   configureWidget(widget: any): any {
      if (!this.initialized) this.init();

      widget.$selection = Object.assign(widget.$selection || {}, {
         keys: this.selection,
      });

      return super.configureWidget(widget);
   }

   getSelectionRef(store: View): Ref | null {
      if (this.selection.isRef) return this.selection;
      if (this.selection.bind) return store.ref(this.selection.bind);
      return null;
   }

   selectMultiple(store: View, records: any[], indexes: any[], { toggle, add }: SelectionOptions = {}): any {
      let ref = this.getSelectionRef(store);
      if (!ref) return false;

      if (this.toggle) toggle = true;

      if (!isNonEmptyArray(records)) {
         if (!toggle && !add) return ref.delete();
         return false;
      }

      var keys = records.map((record) => this.getKey(record));
      var selection = ref.get();
      if (!this.multiple) {
         let key = keys[0];
         if (!toggle || !this.areKeysEqual(selection, key)) ref.set(key);
         else ref.delete();
      } else {
         if (this.storage == "array") {
            if (!isArray(selection) || (!toggle && !add)) this.updateSelectionWithShallowEqualsCheck(ref, keys);
            else {
               let newSelection = [...selection];
               keys.forEach((key) => {
                  let exists = selection.some((x: any) => this.areKeysEqual(x, key));
                  if (!exists) newSelection.push(key);
                  else if (toggle) newSelection = newSelection.filter((x: any) => !this.areKeysEqual(x, key)); //TODO: optimize
               });
               this.updateSelectionWithShallowEqualsCheck(ref, newSelection);
            }
         } else if (this.storage == "hash") {
            let newSelection = toggle ? { ...selection } : {};
            keys.forEach((key) => {
               newSelection[key] = !newSelection[key];
            });
            this.updateSelectionWithShallowEqualsCheck(ref, newSelection);
         }
      }
   }

   updateSelectionWithShallowEqualsCheck(ref: Ref, newSelection: any): void {
      ref.update((data: any) => (shallowEquals(data, newSelection) ? data : newSelection));
   }

   getIsSelectedDelegate(store: View): (record: any, index: any) => boolean {
      let ref = this.getSelectionRef(store);
      if (!ref) return () => false;

      var selection = ref.get();

      if (this.multiple) {
         if (this.storage == "array") {
            selection = selection || [];
            return (record, index) => selection.some((k: any) => this.areKeysEqual(this.getKey(record), k));
         } else {
            selection = selection || {};
            return (record, index) => selection[this.getKey(record)];
         }
      } else return (record, index) => this.areKeysEqual(selection, this.getKey(record));
   }

   isSelected(store: View, record: any, index: any): boolean {
      return this.getIsSelectedDelegate(store)(record, index);
   }
}

KeySelection.prototype.multiple = false;
KeySelection.prototype.keyField = "id";
KeySelection.prototype.storage = "array";
(KeySelection as any).autoInit = true;

Selection.alias("key", KeySelection);

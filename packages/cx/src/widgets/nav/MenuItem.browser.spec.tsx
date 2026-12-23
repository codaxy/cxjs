import { assert, describe, expect, it } from "vitest";
import { Store } from "../../data/Store";
import { createModel } from "../../data/createAccessorModelProxy";
import { render, settle } from "../../util/test/render";
import { Menu } from "./Menu";
import { MenuItem } from "./MenuItem";
import { Submenu } from "./Submenu";

describe("MenuItem", () => {
   it("renders HTML attributes set on it", async () => {
      const screen = await render(
         <cx>
            <Menu horizontal>
               <MenuItem
                  role="button"
                  aria-label="Add tab"
                  aria-haspopup="menu"
                  renderDataAttributes
                  data-testid="add-tab"
               >
                  +
                  <Menu putInto="dropdown" role="menu">
                     <MenuItem>New</MenuItem>
                  </Menu>
               </MenuItem>
            </Menu>
         </cx>,
      );

      const el = screen.getByRole("button", { name: "Add tab" }).element();
      assert.ok(el.classList.contains("cxb-menuitem"));
      assert.equal(el.getAttribute("aria-haspopup"), "menu");
      assert.equal(el.getAttribute("data-testid"), "add-tab");
      assert.equal(el.tabIndex, 0);
   });

   it("does not render data attributes by default", async () => {
      const screen = await render(
         <cx>
            <MenuItem role="button" data-testid="add-tab">
               Add
            </MenuItem>
         </cx>,
      );

      const el = screen.container.querySelector(".cxb-menuitem")!;
      assert.equal(el.getAttribute("role"), "button");
      assert.ok(!el.hasAttribute("data-testid"));
   });

   it("updates bound attributes", async () => {
      interface Model {
         label: string;
      }
      const m = createModel<Model>();
      const store = new Store<Model>({ data: { label: "Add" } });

      const screen = await render(
         <cx>
            <MenuItem aria-label={m.label} renderDataAttributes data-label={m.label} onClick={() => {}}>
               +
            </MenuItem>
         </cx>,
         { store },
      );

      const el = screen.container.querySelector(".cxb-menuitem")!;
      assert.equal(el.getAttribute("aria-label"), "Add");

      await settle(() => store.set(m.label, "Add tab"));
      assert.equal(el.getAttribute("aria-label"), "Add tab");
      assert.equal(el.getAttribute("data-label"), "Add tab");
   });

   it("keeps its own class, style, tabIndex and handlers", async () => {
      let clicks = 0;
      const screen = await render(
         <cx>
            <MenuItem
               className="custom"
               style="color: red"
               attrs={{ className: "other", style: "color: blue", tabIndex: 5, onClick: () => {} }}
               onClick={() => clicks++}
            >
               Save
            </MenuItem>
         </cx>,
      );

      const el = screen.container.querySelector(".cxb-menuitem") as HTMLElement;
      assert.ok(el.classList.contains("custom"));
      assert.ok(!el.classList.contains("other"));
      assert.equal(el.style.color, "red");
      assert.equal(el.tabIndex, 0);

      await settle(() => screen.getByText("Save").click());
      await expect.poll(() => clicks).toBe(1);
   });

   it("does not render its own configuration as attributes", async () => {
      const screen = await render(
         <cx>
            <MenuItem arrow icon="check" hoverToOpen autoClose disabled placement="down" onClick={() => {}}>
               Item
            </MenuItem>
         </cx>,
      );

      const el = screen.container.querySelector(".cxb-menuitem")!;
      const attributes = Array.from(el.attributes, (a) => a.name).sort();
      assert.deepEqual(attributes, ["class"]);
   });
});

describe("MenuItem ARIA states", () => {
   function ariaAttributes(el: Element) {
      return Object.fromEntries(
         Array.from(el.attributes)
            .filter((a) => a.name.startsWith("aria-"))
            .map((a) => [a.name, a.value]),
      );
   }

   async function renderItem(widget: any, data: any = {}) {
      const store = new Store({ data });
      const screen = await render(widget, { store });
      return { store, el: screen.container.querySelector(".cxb-menuitem") as HTMLElement };
   }

   it("are not set on items without a role", async () => {
      const { el } = await renderItem(
         <cx>
            <Submenu disabled checked={false}>
               File
               <Menu putInto="dropdown" role="menu">
                  <MenuItem>New</MenuItem>
               </Menu>
            </Submenu>
         </cx>,
      );
      assert.deepEqual(ariaAttributes(el), {});
   });

   it("are not set on items with a presentational role", async () => {
      const { el } = await renderItem(
         <cx>
            <MenuItem role="none" disabled>
               File
            </MenuItem>
         </cx>,
      );
      assert.deepEqual(ariaAttributes(el), {});
   });

   it("include aria-expanded, which follows the dropdown, and aria-haspopup with the role of the dropdown", async () => {
      const { el } = await renderItem(
         <cx>
            <Submenu role="menuitem">
               File
               <Menu putInto="dropdown" role="menu">
                  <MenuItem role="menuitem" onClick={() => {}}>
                     New
                  </MenuItem>
               </Menu>
            </Submenu>
         </cx>,
      );
      assert.deepEqual(ariaAttributes(el), { "aria-expanded": "false", "aria-haspopup": "menu" });

      await settle(() => el.focus());
      await expect.poll(() => el.getAttribute("aria-expanded")).toBe("true");
      assert.ok(el.querySelector("[role=menu]"), "the dropdown is not open");

      await settle(() => el.blur());
      await expect.poll(() => el.getAttribute("aria-expanded")).toBe("false");
   });

   it("support dropdowns given through the dropdown property", async () => {
      const { el } = await renderItem(
         <cx>
            <MenuItem role="button" text="Pick" dropdown={<div role="dialog">Content</div>} />
         </cx>,
      );
      assert.deepEqual(ariaAttributes(el), { "aria-expanded": "false", "aria-haspopup": "dialog" });
   });

   it("do not include aria-haspopup if the dropdown has no role", async () => {
      const { el } = await renderItem(
         <cx>
            <Submenu role="button">
               Links
               <Menu putInto="dropdown">
                  <MenuItem>New</MenuItem>
               </Menu>
            </Submenu>
         </cx>,
      );
      assert.deepEqual(ariaAttributes(el), { "aria-expanded": "false" });
   });

   it("include aria-disabled if the item is disabled", async () => {
      const m = createModel<{ disabled: boolean }>();
      const { el, store } = await renderItem(
         <cx>
            <MenuItem role="menuitem" disabled={m.disabled} onClick={() => {}}>
               Save
            </MenuItem>
         </cx>,
         { disabled: true },
      );
      assert.deepEqual(ariaAttributes(el), { "aria-disabled": "true" });

      await settle(() => store.set(m.disabled, false));
      assert.deepEqual(ariaAttributes(el), {});
   });

   it("include aria-checked if the role supports it", async () => {
      const m = createModel<{ checked: boolean }>();
      const { el, store } = await renderItem(
         <cx>
            <MenuItem role="menuitemcheckbox" checked={m.checked}>
               Wrap
            </MenuItem>
         </cx>,
      );
      assert.deepEqual(ariaAttributes(el), { "aria-checked": "false" });

      await settle(() => el.click());
      assert.equal(store.get(m.checked), true);
      assert.deepEqual(ariaAttributes(el), { "aria-checked": "true" });
   });

   it("do not include aria-checked for other roles", async () => {
      const { el } = await renderItem(
         <cx>
            <MenuItem role="menuitem" checked={true}>
               Wrap
            </MenuItem>
         </cx>,
      );
      assert.deepEqual(ariaAttributes(el), {});
   });

   it("can be overridden", async () => {
      const { el } = await renderItem(
         <cx>
            <Submenu role="button" aria-haspopup="true" aria-expanded="true">
               File
               <Menu putInto="dropdown" role="menu">
                  <MenuItem>New</MenuItem>
               </Menu>
            </Submenu>
         </cx>,
      );
      assert.deepEqual(ariaAttributes(el), { "aria-haspopup": "true", "aria-expanded": "true" });
   });
});

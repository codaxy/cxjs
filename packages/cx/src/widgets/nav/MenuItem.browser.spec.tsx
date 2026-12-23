import { assert, describe, expect, it } from "vitest";
import { Store } from "../../data/Store";
import { createModel } from "../../data/createAccessorModelProxy";
import { render, settle } from "../../util/test/render";
import { Menu } from "./Menu";
import { MenuItem } from "./MenuItem";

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
                  <Menu putInto="dropdown">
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

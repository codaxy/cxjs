import "../../index.scss";
import { assert, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { Menu } from "./Menu";
import { Submenu } from "./Submenu";
import { MenuItem } from "./MenuItem";
import { MenuSpacer } from "./MenuSpacer";
import { createModel } from "../../data/createAccessorModelProxy";
import { Store } from "../../data/Store";
import { render, RenderResult, settle } from "../../util/test/render";

describe("Menu keyboard navigation", () => {
   async function setup() {
      let clicked: string[] = [];
      let item = (text: string) => (
         <MenuItem onClick={() => clicked.push(text)} autoClose>
            {text}
         </MenuItem>
      );
      let screen = await render(
         <cx>
            <Menu horizontal>
               <Submenu arrow>
                  File
                  <Menu putInto="dropdown">
                     {item("New")}
                     <Submenu arrow>
                        Recent
                        <Menu putInto="dropdown">
                           {item("Report")}
                           {item("Budget")}
                        </Menu>
                     </Submenu>
                  </Menu>
               </Submenu>
               {item("Help")}
            </Menu>
         </cx>,
      );
      return { screen, clicked };
   }

   function menuItem(screen: RenderResult, text: string) {
      return screen.getByText(text, { exact: true }).element().closest(".cxb-menuitem") as HTMLElement;
   }

   // menu items with a dropdown open it on focus (openOnFocus), so the keys must also work when it is already open
   it("moves the focus into submenus with the arrow keys (#994)", async () => {
      let { screen, clicked } = await setup();
      menuItem(screen, "File").focus();

      await userEvent.keyboard("{ArrowDown}");
      await expect.poll(() => document.activeElement).toBe(menuItem(screen, "New"));

      await userEvent.keyboard("{ArrowDown}");
      await expect.poll(() => document.activeElement).toBe(menuItem(screen, "Recent"));

      await userEvent.keyboard("{ArrowRight}");
      await expect.poll(() => document.activeElement).toBe(menuItem(screen, "Report"));

      await userEvent.keyboard("{ArrowDown}");
      await expect.poll(() => document.activeElement).toBe(menuItem(screen, "Budget"));

      await userEvent.keyboard("{Enter}");
      await expect.poll(() => clicked).toEqual(["Budget"]);
   });

   it("moves the focus back to the parent item with the opposite arrow key", async () => {
      let { screen } = await setup();
      menuItem(screen, "File").focus();

      await userEvent.keyboard("{ArrowDown}");
      await userEvent.keyboard("{ArrowDown}");
      await userEvent.keyboard("{ArrowRight}");
      await expect.poll(() => document.activeElement).toBe(menuItem(screen, "Report"));

      await userEvent.keyboard("{ArrowLeft}");
      await expect.poll(() => document.activeElement).toBe(menuItem(screen, "Recent"));

      await userEvent.keyboard("{ArrowUp}");
      await expect.poll(() => document.activeElement).toBe(menuItem(screen, "New"));

      await userEvent.keyboard("{ArrowUp}");
      await expect.poll(() => document.activeElement).toBe(menuItem(screen, "File"));
   });
});

describe("Menu attributes", () => {
   function listItemRoles(screen: RenderResult) {
      return Array.from(screen.container.querySelectorAll("li"), (el) => el.getAttribute("role"));
   }

   it("renders role, aria-* and other HTML attributes", async () => {
      const m = createModel<{ label: string }>();
      const store = new Store({ data: { label: "Main" } });
      const screen = await render(
         <cx>
            <Menu horizontal role="menubar" aria-label={m.label} id="main" class="custom">
               <MenuItem role="menuitem">File</MenuItem>
               <MenuSpacer />
               <MenuItem role="menuitem">Help</MenuItem>
            </Menu>
         </cx>,
         { store },
      );

      const el = screen.getByRole("menubar", { name: "Main" }).element();
      assert.equal(el.tagName, "UL");
      assert.equal(el.id, "main");
      assert.ok(el.classList.contains("cxb-menu"));
      assert.ok(el.classList.contains("custom"));

      await settle(() => store.set(m.label, "Application"));
      assert.equal(el.getAttribute("aria-label"), "Application");
   });

   it.each(["menu", "menubar"])("hides list items from the accessibility tree if the role is %s", async (role) => {
      const screen = await render(
         <cx>
            <Menu horizontal role={role}>
               <MenuItem role="menuitem">File</MenuItem>
               <MenuSpacer />
               <MenuItem role="menuitem">Help</MenuItem>
            </Menu>
         </cx>,
      );
      assert.deepEqual(listItemRoles(screen), ["none", "none", "none"]);
   });

   it("does not set any roles by default", async () => {
      const screen = await render(
         <cx>
            <Menu>
               <MenuItem>File</MenuItem>
            </Menu>
         </cx>,
      );
      assert.equal(screen.container.querySelectorAll("[role]").length, 0);
   });

   it("keeps the list item semantics for other roles", async () => {
      const screen = await render(
         <cx>
            <Menu role="list">
               <MenuItem>File</MenuItem>
            </Menu>
         </cx>,
      );
      assert.deepEqual(listItemRoles(screen), [null]);
   });

   it("does not render its own configuration as attributes", async () => {
      const screen = await render(
         <cx>
            <Menu horizontal itemPadding="large" icons overflow overflowIcon="drop-down" autoFocus>
               <MenuItem>File</MenuItem>
            </Menu>
         </cx>,
      );
      const el = screen.container.querySelector(".cxb-menu")!;
      assert.deepEqual(
         Array.from(el.attributes, (a) => a.name),
         ["class"],
      );
   });
});

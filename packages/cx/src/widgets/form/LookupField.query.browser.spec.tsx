// Opening the dropdown, searching and loading further pages. The list scrolls within the dropdown,
// so the styles are loaded.
import "../../index.scss";
import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { createModel } from "../../data/createAccessorModelProxy";
import { Store } from "../../data/Store";
import { bind } from "../../ui/bind";
import { render, settle } from "../../util/test/render";
import { LookupField, LookupFieldConfig } from "./LookupField";

interface Model {
   id: number;
   text: string;
}

interface Option {
   id: number;
   text: string;
}

interface PageRequest {
   query: string;
   page: number;
   resolve: (options: Option[]) => Promise<void>;
   reject: () => Promise<void>;
}

const m = createModel<Model>();

// a page is longer than two heights of the list, so further pages are requested only after scrolling
const PAGE_SIZE = 100;

// options are named after the query which returned them, e.g. "a 51"
function options(query: string, count: number, start = 0): Option[] {
   return Array.from({ length: count }, (_, i) => ({ id: start + i + 1, text: `${query} ${start + i + 1}` }));
}

const page = (query: string, number: number) => options(query, PAGE_SIZE, (number - 1) * PAGE_SIZE);

const queryInput = () => document.querySelector<HTMLInputElement>(".cxe-lookupfield-query")!;
const list = () => document.querySelector<HTMLElement>(".cxe-lookupfield-scroll-container")!;
const items = () => Array.from(document.querySelectorAll(".cxb-list .cxe-list-item"), (el) => el.textContent);
const selectedItem = () => document.querySelector<HTMLElement>(".cxb-list .cxe-list-item.cxs-selected");
const errorMessage = () => document.querySelector(".cxe-lookupfield-message.cxs-error");

async function open(props: Record<string, any>, data: Record<string, any> = {}) {
   let store = new Store({ data });
   let screen = await render(
      <cx>
         <LookupField {...({ value: m.id, text: m.text, queryDelay: 0, ...props } as LookupFieldConfig<any, any>)} />
      </cx>,
      { store },
   );
   await userEvent.click(screen.container.querySelector(".cxe-lookupfield-input")!);
   await expect.poll(queryInput).not.toBeNull();
   return store;
}

// waits until timers, scroll events and scrolling the selection into view are done
async function waitForList() {
   for (let i = 0; i < 3; i++) {
      await new Promise((resolve) => setTimeout(resolve, 30));
      await settle();
   }
}

async function scrollList(top: number) {
   list().scrollTop = top;
   await waitForList();
}

function isInView(item: HTMLElement) {
   let i = item.getBoundingClientRect();
   let l = list().getBoundingClientRect();
   return i.top >= l.top - 1 && i.bottom <= l.bottom + 1;
}

// page requests which the test answers one by one, in any order
function pendingPages() {
   let requests: PageRequest[] = [];
   return {
      requests: () => requests.map((r) => `${r.query}:${r.page}`),
      onQueryPage: ({ query, page }: { query: string; page: number }) =>
         new Promise<Option[]>((resolve, reject) => {
            requests.push({
               query,
               page,
               resolve: (options) => settle(() => resolve(options)),
               reject: () => settle(() => reject(new Error("Page failed."))),
            });
         }),
      last: () => requests[requests.length - 1],
      async request(query: string, page: number) {
         let find = () => requests.find((r) => r.query == query && r.page == page);
         await expect.poll(find).toBeDefined();
         return find()!;
      },
   };
}

describe("LookupField queries", () => {
   describe("scroll position", () => {
      // "item" matches all options, so the list stays as long as it was
      let all = options("item", 200);

      const sources: Record<string, Record<string, any>> = {
         onQuery: { onQuery: async (query: string) => options(query || "all", 200) },
         "fetchAll and cacheAll": { onQuery: async () => all, fetchAll: true, cacheAll: true },
         "fetchAll without cacheAll": { onQuery: async () => all, fetchAll: true },
         options: { options: all },
      };

      for (let name in sources)
         it(`starts at the top of new search results with ${name}`, async () => {
            await open(sources[name]);
            await expect.poll(() => items().length).toBe(200);
            await scrollList(1000);
            expect(list().scrollTop).toBe(1000);

            await userEvent.fill(queryInput(), "item");
            await waitForList();
            expect(items()[0]).toBe("item 1");
            expect(items().length).toBe(200);
            expect(list().scrollTop).toBe(0);
         });

      for (let name in sources)
         it(`moves the cursor to the first of new search results with ${name}`, async () => {
            let store = await open(sources[name]);
            await expect.poll(() => items().length).toBe(200);
            await userEvent.keyboard("{ArrowDown>60/}");
            await waitForList();
            expect(list().scrollTop).toBeGreaterThan(0);

            await userEvent.fill(queryInput(), "item");
            await waitForList();
            await userEvent.keyboard("{ArrowDown}{Enter}");
            await expect.poll(() => store.get(m.text)).toBe("item 2");
         });

      it("stays the same when options are selected in multiple mode", async () => {
         let store = await open({
            value: undefined,
            text: undefined,
            multiple: true,
            closeOnSelect: false,
            records: bind("records"),
            options: all,
         });
         await userEvent.fill(queryInput(), "item");
         await scrollList(1000);
         let visible = Array.from(document.querySelectorAll<HTMLElement>(".cxe-list-item")).find(
            (el) => el.getBoundingClientRect().top > list().getBoundingClientRect().top + 20,
         )!;
         await userEvent.click(visible);
         await waitForList();
         expect(store.get("records")).toHaveLength(1);
         expect(list().scrollTop).toBe(1000);
      });

      it("scrolls to the selected option when opening the dropdown", async () => {
         let store = new Store({ data: { id: 150, text: "item 150" } });
         let screen = await render(
            <cx>
               <LookupField value={m.id} text={m.text} options={all} queryDelay={0} />
            </cx>,
            { store },
         );
         await userEvent.click(screen.container.querySelector(".cxe-lookupfield-input")!);
         await expect.poll(queryInput).not.toBeNull();
         await expect.poll(() => items().length).toBe(200);
         await waitForList();

         let container = list();
         let selected = document.querySelector<HTMLElement>(".cxe-list-item.cxs-selected");
         expect(selected).not.toBeNull();
         expect(container.scrollTop).toBeGreaterThan(0);

         let cr = container.getBoundingClientRect();
         let sr = selected!.getBoundingClientRect();
         expect(sr.top).toBeGreaterThanOrEqual(cr.top);
         expect(sr.bottom).toBeLessThanOrEqual(cr.bottom);
      });

      it("requests only the first page of a new search in infinite mode", async () => {
         let requests: string[] = [];
         await open({
            infinite: true,
            pageSize: PAGE_SIZE,
            onQueryPage: async ({ query, page: number }: { query: string; page: number }) => {
               requests.push(`${query}:${number}`);
               return page(query || "all", number);
            },
         });
         await expect.poll(() => items().length).toBe(PAGE_SIZE);
         await scrollList(list().scrollHeight);
         expect(requests).toEqual([":1", ":2"]);

         await userEvent.fill(queryInput(), "a");
         await expect.poll(() => items()[0]).toBe("a 1");
         await waitForList();
         expect(requests).toEqual([":1", ":2", "a:1"]);
         expect(list().scrollTop).toBe(0);
      });
   });

   describe("opening with a selected option", () => {
      let all = options("item", 200);
      let selected = { id: 150, text: "item 150" };
      let multiple = { value: undefined, text: undefined, multiple: true, values: bind("values"), options: all };

      const sources: Record<string, Record<string, any>> = {
         onQuery: { onQuery: async () => all },
         "fetchAll and cacheAll": { onQuery: async () => all, fetchAll: true, cacheAll: true },
         "fetchAll without cacheAll": { onQuery: async () => all, fetchAll: true },
         options: { options: all },
         "infinite mode": {
            infinite: true,
            pageSize: 200,
            onQueryPage: async ({ page }: { page: number }) => (page == 1 ? all : []),
         },
         "multiple mode": multiple,
      };

      for (let name in sources)
         it(`scrolls to the selected option with ${name}`, async () => {
            await open(sources[name], { ...selected, values: [150, 180] });
            await expect.poll(() => items().length).toBe(200);
            await waitForList();
            expect(selectedItem()!.textContent).toBe("item 150");
            expect(isInView(selectedItem()!)).toBe(true);
         });

      it("scrolls to the selected option when opened again after a search", async () => {
         await open({ onQuery: async () => all, fetchAll: true, cacheAll: true }, selected);
         await expect.poll(() => items().length).toBe(200);
         await userEvent.fill(queryInput(), "item 2");
         await expect.poll(() => items().length).toBeLessThan(200);
         await userEvent.keyboard("{Escape}");
         await expect.poll(queryInput).toBeNull();

         await userEvent.click(document.querySelector(".cxe-lookupfield-input")!);
         await expect.poll(() => items().length).toBe(200);
         await waitForList();
         expect(isInView(selectedItem()!)).toBe(true);
      });

      it("starts at the top of search results", async () => {
         await open({ options: all }, selected);
         await waitForList();
         await userEvent.fill(queryInput(), "item");
         await waitForList();
         expect(items().length).toBe(200);
         expect(list().scrollTop).toBe(0);
      });

      it("starts at the top of results of a search typed before the options are loaded", async () => {
         let pages = pendingPages();
         await open({ onQuery: (query: string) => pages.onQueryPage({ query, page: 1 }) }, selected);
         await pages.request("", 1);
         await userEvent.fill(queryInput(), "item");
         await (await pages.request("item", 1)).resolve(all);
         await waitForList();
         expect(items().length).toBe(200);
         expect(list().scrollTop).toBe(0);
      });

      it("does not scroll when the selection changes while the dropdown is open", async () => {
         await open({ ...multiple, closeOnSelect: false }, { values: [5, 150] });
         await waitForList();
         await scrollList(0);
         // the first selected option is far below afterwards
         await userEvent.click(selectedItem()!);
         await waitForList();
         expect(selectedItem()!.textContent).toBe("item 150");
         expect(list().scrollTop).toBe(0);
      });
   });

   it("ignores a late failure of the previous search", async () => {
      let pages = pendingPages();
      await open({ onQuery: (query: string) => pages.onQueryPage({ query, page: 1 }) });
      let first = await pages.request("", 1);
      await userEvent.fill(queryInput(), "b");
      await (await pages.request("b", 1)).resolve(options("b", 3));

      await first.reject();
      await waitForList();
      expect(errorMessage()).toBeNull();
      expect(items()).toEqual(["b 1", "b 2", "b 3"]);
   });

   it("ignores results of the previous search which arrive before the new one is sent", async () => {
      let pages = pendingPages();
      await open({ infinite: true, pageSize: PAGE_SIZE, queryDelay: 500, onQueryPage: pages.onQueryPage });
      let first = await pages.request("", 1);
      await userEvent.fill(queryInput(), "b");
      await first.resolve(page("all", 1));
      expect(pages.requests()).toEqual([":1"]);
      expect(items()).toEqual([]);

      await (await pages.request("b", 1)).resolve(options("b", 3));
      expect(items()).toEqual(["b 1", "b 2", "b 3"]);
   });

   it("shows an error when the last search fails", async () => {
      let pages = pendingPages();
      await open({ onQuery: (query: string) => pages.onQueryPage({ query, page: 1 }) });
      await (await pages.request("", 1)).reject();
      await expect.poll(errorMessage).not.toBeNull();
   });

   describe("infinite mode", () => {
      async function openWithPendingSecondPage() {
         let pages = pendingPages();
         await open({ infinite: true, pageSize: PAGE_SIZE, onQueryPage: pages.onQueryPage });
         await (await pages.request("", 1)).resolve(page("all", 1));
         await scrollList(list().scrollHeight);
         return { pages, second: await pages.request("", 2) };
      }

      it("appends further pages", async () => {
         let { pages, second } = await openWithPendingSecondPage();
         await second.resolve(page("all", 2));
         expect(items()).toEqual(options("all", 2 * PAGE_SIZE).map((o) => o.text));

         await scrollList(list().scrollHeight);
         await (await pages.request("", 3)).resolve(options("all", 1, 2 * PAGE_SIZE));
         expect(items().length).toBe(2 * PAGE_SIZE + 1);

         // the third page was not full, so there is nothing more to load
         await scrollList(list().scrollHeight);
         expect(pages.requests()).toEqual([":1", ":2", ":3"]);
      });

      it("ignores a late page of the previous search", async () => {
         let { pages, second } = await openWithPendingSecondPage();
         await userEvent.fill(queryInput(), "b");
         await (await pages.request("b", 1)).resolve(options("b", 3));
         expect(items()).toEqual(["b 1", "b 2", "b 3"]);

         await second.resolve(page("all", 2));
         await waitForList();
         expect(items()).toEqual(["b 1", "b 2", "b 3"]);
      });

      it("ignores a late page of the same search made again", async () => {
         let { pages, second } = await openWithPendingSecondPage();
         await userEvent.fill(queryInput(), "b");
         await (await pages.request("b", 1)).resolve(options("b", 3));
         await userEvent.fill(queryInput(), "");
         await expect.poll(() => pages.requests()).toEqual([":1", ":2", "b:1", ":1"]);
         await pages.last().resolve(page("new", 1));
         await scrollList(list().scrollHeight);
         expect(pages.requests()).toEqual([":1", ":2", "b:1", ":1", ":2"]);

         await second.resolve(page("all", 2));
         expect(items()).toEqual(options("new", PAGE_SIZE).map((o) => o.text));

         await pages.last().resolve(page("new", 2));
         expect(items()).toEqual(options("new", 2 * PAGE_SIZE).map((o) => o.text));
      });

      it("ignores a late failure of a page of the previous search", async () => {
         let { pages, second } = await openWithPendingSecondPage();
         await userEvent.fill(queryInput(), "b");
         await (await pages.request("b", 1)).resolve(options("b", 3));

         await second.reject();
         await waitForList();
         expect(errorMessage()).toBeNull();
         expect(items()).toEqual(["b 1", "b 2", "b 3"]);
      });
   });
});

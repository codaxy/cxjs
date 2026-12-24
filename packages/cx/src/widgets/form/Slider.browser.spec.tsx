import "../../index.scss";
import { describe, it } from "vitest";
import { commands, userEvent } from "vitest/browser";
import assert from "assert";
import { createModel } from "../../data/createAccessorModelProxy";
import { Store } from "../../data/Store";
import { render, settle, RenderResult } from "../../util/test/render";
import { Slider } from "./Slider";

interface Model {
   $page: {
      boundObject?: number;
      chain?: number;
   };
}

// Renders the slider into the DOM. `wheel` scrolls the mouse wheel over the slider's root element,
// where Slider attaches its wheel listener on mount.
async function renderSlider(store: Store, widget: any) {
   let screen = await render(widget, { store });
   let slider = screen.container.querySelector<HTMLElement>(".cxb-slider")!;

   return {
      screen,
      handleLeft: () => {
         let handles = screen.container.querySelectorAll<HTMLElement>("[class*='slider-handle']");
         assert.strictEqual(handles.length, 1);
         return handles[0].style.left;
      },
      wheel: async (deltaY: number) => {
         await settle(() => userEvent.wheel(slider, { delta: { y: deltaY } }));
      },
   };
}

// Slider declares `from: 0` and `to: 0` (a `value` binding is moved to `to`).
// That default is written to the store when the slider initializes, whether the
// value is bound with a binding object or an accessor chain, so the handle
// position and wheel steps start from 0 (#1337).
describe("Slider value binding initialization", () => {
   const m = createModel<Model>();

   it("seeds 0 and places the handle at the start for a {bind} object", async () => {
      let store = new Store();
      let { handleLeft } = await renderSlider(store, <Slider value={{ bind: "$page.boundObject" }} />);
      assert.strictEqual(store.get("$page.boundObject"), 0);
      assert.strictEqual(handleLeft(), "0%");
   });

   it("seeds 0 and places the handle at the start for an accessor-chain binding", async () => {
      let store = new Store();
      let { handleLeft } = await renderSlider(store, <Slider value={m.$page.chain} />);
      assert.strictEqual(store.get(m.$page.chain), 0);
      assert.strictEqual(handleLeft(), "0%");
   });

   it("steps from 0 on mouse wheel for a {bind} object", async () => {
      let store = new Store();
      let { wheel } = await renderSlider(store, <Slider value={{ bind: "$page.boundObject" }} wheel />);
      await wheel(1);
      assert.strictEqual(store.get("$page.boundObject"), 1);
   });

   it("steps from 0 on mouse wheel for an accessor-chain binding", async () => {
      let store = new Store();
      let { wheel } = await renderSlider(store, <Slider value={m.$page.chain} wheel />);
      await wheel(1);
      assert.strictEqual(store.get(m.$page.chain), 1);
   });

   it("keeps an existing value for an accessor-chain binding", async () => {
      let store = new Store({ data: { $page: { chain: 40 } } });
      let { handleLeft } = await renderSlider(store, <Slider value={m.$page.chain} />);
      assert.strictEqual(store.get(m.$page.chain), 40);
      assert.strictEqual(handleLeft(), "40%");
   });
});

interface RangeModel {
   from: number;
   to: number;
   distance?: number;
   value: number;
}

// Points on the axis of a slider from 0 to 100, for gestures with the mouse. The axis and the handles get their
// size from the styles imported above.
function axis(screen: RenderResult) {
   let space = screen.container.querySelector(".cxe-slider-space")!.getBoundingClientRect();
   return {
      x: (value: number) => space.left + (space.width * value) / 100,
      y: space.top + space.height / 2,
   };
}

// Drags the handle at the start value to the end value.
async function dragHandle(screen: RenderResult, start: number, end: number) {
   let { x, y } = axis(screen);
   await commands.mouse([
      { move: { x: x(start), y } },
      { down: true },
      { move: { x: x(end), y, steps: 10 } },
      { up: true },
   ]);
}

async function clickAxis(screen: RenderResult, value: number) {
   let { x, y } = axis(screen);
   await commands.mouse([{ move: { x: x(value), y } }, { down: true }, { up: true }]);
}

describe("Slider range", () => {
   const m = createModel<RangeModel>();

   function range(store: Store) {
      return [store.get(m.from), store.get(m.to)];
   }

   it("pushes the other handle along when the handles meet", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} />, { store });
      await dragHandle(screen, 20, 60);
      assert.deepEqual(range(store), [60, 60]);
   });

   it("keeps the handles minDistance apart when the from handle is dragged", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} minDistance={10} />, { store });
      await dragHandle(screen, 20, 60);
      assert.deepEqual(range(store), [60, 70]);
   });

   it("stops the to handle where the pushed from handle reaches the start of the slider", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} minDistance={10} />, { store });
      await dragHandle(screen, 40, 5);
      assert.deepEqual(range(store), [0, 10]);
   });

   it("stops the from handle where the pushed to handle reaches the end of the slider", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} minDistance={10} />, { store });
      await dragHandle(screen, 20, 100);
      assert.deepEqual(range(store), [90, 100]);
   });

   it("pulls the other handle along to keep the handles at most maxDistance apart", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} maxDistance={30} />, { store });

      await dragHandle(screen, 40, 80);
      assert.deepEqual(range(store), [50, 80]);

      await settle();
      await dragHandle(screen, 50, 10);
      assert.deepEqual(range(store), [10, 40]);
   });

   it("moves the handle closer to the click instead of moving both handles to it", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} />, { store });

      await clickAxis(screen, 80);
      assert.deepEqual(range(store), [20, 80]);

      await settle();
      await clickAxis(screen, 10);
      assert.deepEqual(range(store), [10, 80]);
   });

   it("keeps the handles minDistance apart when the axis is clicked", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} minDistance={15} />, { store });
      await clickAxis(screen, 28);
      assert.deepEqual(range(store), [28, 43]);
   });

   it("does not apply minDistance to a slider with a single handle", async () => {
      let store = new Store({ data: { value: 50 } });
      let screen = await render(<Slider value={m.value} step={1} minDistance={10} />, { store });
      await dragHandle(screen, 50, 5);
      assert.equal(store.get(m.value), 5);
   });

   it("treats a value cleared from the store as the start of the slider", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} />, { store });

      await settle(() => store.delete(m.to));
      await dragHandle(screen, 20, 60);
      assert.deepEqual(range(store), [60, 60]);

      await settle(() => {
         store.delete(m.from);
         store.delete(m.to);
      });
      await clickAxis(screen, 30);
      assert.deepEqual(range(store), [0, 30]);
   });

   it("keeps the last position when a handle is moved back before the slider is rendered", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(<Slider from={m.from} to={m.to} step={1} />, { store });
      let { x, y } = axis(screen);
      let handle = screen.container.querySelector(".cxe-slider-handle")!;
      let fire = (target: EventTarget, type: string, value: number) =>
         target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x(value), clientY: y }));

      // userEvent and commands.mouse let the slider render between the moves
      fire(handle, "mousedown", 20);
      fire(document, "mousemove", 30);
      fire(document, "mousemove", 20);
      fire(document, "mouseup", 20);
      assert.deepEqual(range(store), [20, 40]);
   });

   it("ignores bound distances without a value", async () => {
      let store = new Store({ data: { from: 20, to: 40 } });
      let screen = await render(
         <Slider from={m.from} to={m.to} step={1} minDistance={m.distance} maxDistance={m.distance} />,
         { store },
      );
      await dragHandle(screen, 20, 60);
      assert.deepEqual(range(store), [60, 60]);
   });

   it("moves the handle of a slider with a single handle to the click", async () => {
      let store = new Store({ data: { value: 50, from: 50 } });
      let screen = await render(<Slider value={m.value} step={1} />, { store });
      await clickAxis(screen, 80);
      assert.equal(store.get(m.value), 80);

      screen = await render(<Slider from={m.from} step={1} />, { store });
      await clickAxis(screen, 30);
      assert.equal(store.get(m.from), 30);
   });
});

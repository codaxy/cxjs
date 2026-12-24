import { describe, it } from "vitest";
import assert from "assert";
import { Store } from "../data/Store";
import { RenderingContext } from "../ui/RenderingContext";
import { Svg } from "../svg/Svg";
import { render } from "../util/test/render";
import { PieChart, PieSlice } from "./PieChart";

// Svg renders its children only after measuring its DOM element, and the test
// containers have no set size. A fixed size makes the chart render on mount.
class FixedSizeSvg extends Svg {
   initState(context: RenderingContext, instance: any) {
      instance.state = { size: { width: 200, height: 200 } };
   }
}

async function slicePath(props: { r: number; r0: number; percentageRadius?: boolean }) {
   let screen = await render(
      <cx>
         <FixedSizeSvg>
            <PieChart angle={180}>
               <PieSlice value={1} {...props} />
            </PieChart>
         </FixedSizeSvg>
      </cx>,
      { store: new Store() },
   );
   return screen.container.querySelector("path")!.getAttribute("d");
}

describe("PieSlice", () => {
   it("limits r0 to r", async () => {
      assert.equal(await slicePath({ r: 50, r0: 80 }), await slicePath({ r: 50, r0: 50 }));
      assert.equal(
         await slicePath({ r: 50, r0: 80, percentageRadius: false }),
         await slicePath({ r: 50, r0: 50, percentageRadius: false }),
      );
      assert.notEqual(await slicePath({ r: 80, r0: 50 }), await slicePath({ r: 80, r0: 80 }));
   });
});

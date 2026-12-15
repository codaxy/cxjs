import { describe, it } from "vitest";
import assert from "assert";
import { render } from "../../util/test/render";
import "../icons/search";
import { UploadButton } from "./UploadButton";

async function rootClassList(widget: any): Promise<DOMTokenList> {
   let screen = await render(widget);
   let root = screen.container.querySelector<HTMLElement>(".cxb-uploadbutton");
   assert.ok(root, "UploadButton is rendered");
   return root.classList;
}

// The icon-only (`cxs-empty`) state applies only when the button has neither `text` nor children;
// otherwise the label gets icon-only padding and the icon overlaps it (#1391).
describe("UploadButton icon state", () => {
   it("is not empty when the label is set with text", async () => {
      let classList = await rootClassList(<UploadButton icon="search" text="Choose files" url="#" />);
      assert.ok(classList.contains("cxs-icon"));
      assert.ok(!classList.contains("cxs-empty"), classList.value);
   });

   it("is not empty when the label is passed as children", async () => {
      let classList = await rootClassList(
         <UploadButton icon="search" url="#">
            Choose files
         </UploadButton>,
      );
      assert.ok(classList.contains("cxs-icon"));
      assert.ok(!classList.contains("cxs-empty"), classList.value);
   });

   it("is empty when there is only an icon", async () => {
      let classList = await rootClassList(<UploadButton icon="search" url="#" />);
      assert.ok(classList.contains("cxs-icon"));
      assert.ok(classList.contains("cxs-empty"), classList.value);
   });
});

import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import assert from "assert";
import { render } from "../../util/test/render";
import { Button } from "../Button";
import { enableMsgBoxAlerts, MsgBox } from "./MsgBox";
import "../icons/check";

// MsgBox opens its window in a root of its own, so the tests look it up in the document.
async function openedWindow(): Promise<HTMLElement> {
   await expect.poll(() => document.querySelector(".cxb-window")).toBeTruthy();
   return document.querySelector<HTMLElement>(".cxb-window")!;
}

function footerButtons(dialog: HTMLElement): HTMLButtonElement[] {
   return Array.from(dialog.querySelectorAll<HTMLButtonElement>(".cxe-window-footer button"));
}

async function clickAndWaitForClose(button: HTMLElement) {
   await userEvent.click(button);
   await expect.poll(() => document.querySelector(".cxb-window")).toBeNull();
}

function hasIcon(button: HTMLElement) {
   return button.querySelector("svg.cxe-button-icon") != null;
}

const prototypeDefaults = {
   buttonMod: MsgBox.prototype.buttonMod,
   okText: MsgBox.prototype.okText,
   okButton: MsgBox.prototype.okButton,
   yesButton: MsgBox.prototype.yesButton,
   noButton: MsgBox.prototype.noButton,
};

afterEach(() => {
   Object.assign(MsgBox.prototype, prototypeDefaults);
});

describe("MsgBox.alert", () => {
   it("renders the OK button with the default text", async () => {
      let result = MsgBox.alert("Saved.");
      let [ok] = footerButtons(await openedWindow());
      assert.equal(ok.textContent, "OK");
      assert.ok(!hasIcon(ok));
      await clickAndWaitForClose(ok);
      await result;
   });

   it("applies the okButton config to the OK button", async () => {
      let result = MsgBox.alert({
         message: "Saved.",
         okButton: { mod: "primary", icon: "check", className: "ok-button" },
      });
      let buttons = footerButtons(await openedWindow());
      assert.equal(buttons.length, 1);
      let [ok] = buttons;
      assert.equal(ok.textContent, "OK");
      assert.ok(ok.classList.contains("cxm-primary"));
      assert.ok(ok.classList.contains("ok-button"));
      assert.ok(hasIcon(ok));
      await clickAndWaitForClose(ok);
      await result;
   });

   it("prefers okText over the text of the okButton config", async () => {
      MsgBox.alert({ message: "Saved.", okText: "Got it", okButton: { text: "Close" } });
      let [ok] = footerButtons(await openedWindow());
      assert.equal(ok.textContent, "Got it");
      await clickAndWaitForClose(ok);
   });

   it("takes the default OK text from the prototype, so it can be localized", async () => {
      MsgBox.prototype.okText = "U redu";
      MsgBox.alert("Saved.");
      let [ok] = footerButtons(await openedWindow());
      assert.equal(ok.textContent, "U redu");
      await clickAndWaitForClose(ok);
   });

   it("applies className to the window", async () => {
      MsgBox.alert({ message: "Saved.", className: "custom-alert" });
      let dialog = await openedWindow();
      assert.ok(dialog.classList.contains("custom-alert"));
      assert.ok(dialog.classList.contains("cxm-alert"));
      await clickAndWaitForClose(footerButtons(dialog)[0]);
   });
});

describe("MsgBox.yesNo", () => {
   it("applies the yesButton and noButton configs to the buttons", async () => {
      let result = MsgBox.yesNo({
         message: "Delete the record?",
         yesButton: { mod: "danger", icon: "check" },
         noButton: { mod: "hollow", className: "no-button" },
      });
      let [yes, no] = footerButtons(await openedWindow());

      assert.equal(yes.textContent, "Yes");
      assert.ok(yes.classList.contains("cxm-danger"));
      assert.ok(hasIcon(yes));

      assert.equal(no.textContent, "No");
      assert.ok(no.classList.contains("cxm-hollow"));
      assert.ok(no.classList.contains("no-button"));
      assert.ok(!hasIcon(no));

      await clickAndWaitForClose(no);
      assert.equal(await result, "no");
   });

   it("prefers yesText, noText, yesButtonMod and noButtonMod over the button configs", async () => {
      let result = MsgBox.yesNo({
         message: "Delete the record?",
         yesText: "Delete",
         yesButtonMod: "danger",
         yesButton: { text: "Remove", mod: "primary", icon: "check" },
         noText: "Keep",
         noButtonMod: "hollow",
         noButton: { text: "Cancel", mod: "primary" },
      });
      let [yes, no] = footerButtons(await openedWindow());

      assert.equal(yes.textContent, "Delete");
      assert.ok(yes.classList.contains("cxm-danger"));
      assert.ok(!yes.classList.contains("cxm-primary"));
      assert.ok(hasIcon(yes));

      assert.equal(no.textContent, "Keep");
      assert.ok(no.classList.contains("cxm-hollow"));
      assert.ok(!no.classList.contains("cxm-primary"));

      await clickAndWaitForClose(yes);
      assert.equal(await result, "yes");
   });

   it("applies the button configs set on the prototype, which the options override", async () => {
      MsgBox.prototype.buttonMod = "hollow";
      MsgBox.prototype.yesButton = { mod: "primary", icon: "check" };
      MsgBox.prototype.noButton = { className: "no-button" };

      MsgBox.yesNo({ message: "Delete the record?", yesButton: { mod: "danger" } });
      let [yes, no] = footerButtons(await openedWindow());

      assert.ok(yes.classList.contains("cxm-danger"));
      assert.ok(!yes.classList.contains("cxm-primary"));
      assert.ok(hasIcon(yes));

      assert.ok(no.classList.contains("cxm-hollow"));
      assert.ok(no.classList.contains("no-button"));

      await clickAndWaitForClose(no);
   });

   it("applies className to the window", async () => {
      MsgBox.yesNo({ message: "Delete the record?", className: "custom-confirm" });
      let dialog = await openedWindow();
      assert.ok(dialog.classList.contains("custom-confirm"));
      await clickAndWaitForClose(footerButtons(dialog)[1]);
   });
});

describe("Button confirm", () => {
   it("passes the button configs to the confirmation dialog", async () => {
      enableMsgBoxAlerts();
      let deleted = false;
      let screen = await render(
         <Button
            confirm={{
               message: "Delete the record?",
               yesText: "Delete",
               yesButton: { mod: "danger", icon: "check" },
            }}
            onClick={() => {
               deleted = true;
            }}
         >
            Delete
         </Button>,
      );
      await userEvent.click(screen.container.querySelector("button")!);

      let [yes] = footerButtons(await openedWindow());
      assert.equal(yes.textContent, "Delete");
      assert.ok(yes.classList.contains("cxm-danger"));
      assert.ok(hasIcon(yes));

      await clickAndWaitForClose(yes);
      assert.ok(deleted);
   });
});

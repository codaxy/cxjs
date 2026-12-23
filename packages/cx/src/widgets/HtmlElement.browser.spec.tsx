import { afterEach, describe, it } from "vitest";
import { Store } from "../data/Store";
import assert from "assert";
import { render, settle, markup } from "../util/test/render";
import { bind } from "../ui/bind";
import { VDOM } from "../ui/Widget";
import { Instance } from "../ui/Instance";
import { Button } from "./Button";
import { HtmlElement } from "./HtmlElement";

describe("HtmlElement", () => {
  it("renders textual content provided through the text property", async () => {
    let widget = (
      <cx>
        <div text={bind("text")} />
      </cx>
    );

    let store = new Store({
      data: {
        text: "Test",
      },
    });

    const screen = await render(widget, { store });

    assert.equal(screen.html(), "<div>Test</div>");
  });

  it("allows spread bindings", async () => {
    let store = new Store({
      data: {
        title: "title",
      },
    });

    const screen = await render(
      <cx>
        <a href="#" {...{ title: { bind: "title" } }}>
          Link
        </a>
      </cx>,
      { store },
    );

    assert.equal(screen.html(), '<a href="#" title="title">Link</a>');
  });

  it("renders data attributes if renderDataAttributes is set", async () => {
    let store = new Store({ data: { id: 7 } });

    const screen = await render(
      <cx>
        <div renderDataAttributes data-testid="box" data-id={bind("id")} />
      </cx>,
      { store },
    );

    assert.equal(screen.html(), '<div data-testid="box" data-id="7"></div>');
  });

  it("renders data attributes of elements created from a configuration object", async () => {
    const screen = await render(HtmlElement.create({ tag: "div", renderDataAttributes: true, "data-testid": "box" } as any));
    assert.equal(screen.html(), '<div data-testid="box"></div>');
  });

  it("makes data attributes and the data prop available to event handlers", async () => {
    let received: any;

    const screen = await render(
      <cx>
        <div
          data-id={bind("id")}
          data={{ kind: "card" }}
          text="Test"
          onClick={(e, instance) => {
            received = instance.data.data;
          }}
        />
      </cx>,
      { store: new Store({ data: { id: 7 } }) },
    );

    assert.equal(screen.html(), "<div>Test</div>");
    await settle(() => screen.getByText("Test").click());
    assert.deepEqual(received, { id: 7, kind: "card" });
  });

  it("does not add attributes to attrs and data objects shared with other elements", async () => {
    let attrs = { title: "shared" };
    let data = { kind: "card" };

    const screen = await render(
      <cx>
        <div>
          <div attrs={attrs} data={data} id="first" data-id="1" renderDataAttributes />
          <div attrs={attrs} data={data} renderDataAttributes />
        </div>
      </cx>,
    );

    assert.equal(
      screen.html(),
      markup`
        <div>
           <div title="shared" id="first" data-id="1"></div>
           <div title="shared"></div>
        </div>
      `,
    );
    assert.deepEqual(attrs, { title: "shared" });
    assert.deepEqual(data, { kind: "card" });
  });

  describe("renderDataAttributes", () => {
    afterEach(() => {
      HtmlElement.prototype.renderDataAttributes = false;
    });

    it("is off by default", async () => {
      const screen = await render(
        <cx>
          <div data-id="7" role="note" aria-label="Note" />
        </cx>,
      );

      assert.equal(screen.html(), '<div role="note" aria-label="Note"></div>');
    });

    it("can be turned on for the whole app and off for an element", async () => {
      HtmlElement.prototype.renderDataAttributes = true;

      const screen = await render(
        <cx>
          <div>
            <div data-id="1" />
            <div data-id="2" renderDataAttributes={false} />
            <Button data-id="3" text="Save" />
          </div>
        </cx>,
      );

      const ids = Array.from(screen.container.querySelectorAll("[data-id]"), (el) => el.getAttribute("data-id"));
      assert.deepEqual(ids, ["1", "3"]);
    });
  });

  it("supports SVG elements with camelCase attributes", async () => {
    let store = new Store();

    const screen = await render(
      <cx>
        <svg>
          <path
            d="M200,176V64a23.9,23.9,0,0,0-24-24H40"
            fill="none"
            stroke="#343434"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="12"
          />
        </svg>
      </cx>,
      { store },
    );

    // camelCase props are rendered as the corresponding SVG attributes
    let path =
      '<path d="M200,176V64a23.9,23.9,0,0,0-24-24H40" fill="none" stroke="#343434" ' +
      'stroke-linecap="round" stroke-linejoin="round" stroke-width="12"></path>';
    assert.equal(screen.html(), markup`
      <svg>
         ${path}
      </svg>
    `);
  });

  it("infers event handler parameter types", async () => {
    type ClickArgs = {
      event: React.MouseEvent<HTMLButtonElement>;
      instance: Instance;
    };
    let clickedWith: ClickArgs | null = null;

    let store = new Store();

    const screen = await render(
      <cx>
        <button
          onClick={(e, instance) => {
            // TypeScript should infer e as React.MouseEvent<HTMLButtonElement> and instance as Instance
            clickedWith = { event: e, instance };
          }}
        >
          Click me
        </button>
      </cx>,
      { store },
    );

    assert.equal(screen.html(), "<button>Click me</button>");

    await settle(() => screen.getByRole("button", { name: "Click me" }).click());
    assert.ok(clickedWith, "onClick should be called");
    // clickedWith is assigned in the callback, which TypeScript's control flow analysis doesn't see
    let { event, instance } = clickedWith as unknown as ClickArgs;
    assert.equal(event.type, "click");
    assert.equal(event.target, screen.container.querySelector("button"));
    assert.ok(instance && instance.widget, "onClick should receive the widget instance");
  });
});

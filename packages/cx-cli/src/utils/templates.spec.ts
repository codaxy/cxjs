import { mkdtemp, readFile, readdir, rm } from "fs/promises";
import os from "os";
import path from "path";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { extractZipTemplate } from "./templates.js";

describe("extractZipTemplate", () => {
  let dir: string;

  beforeEach(async () => {
    dir = await mkdtemp(path.join(os.tmpdir(), "cx-cli-"));
  });

  afterEach(async () => {
    await rm(dir, { recursive: true, force: true });
  });

  function zip(files: Record<string, string>) {
    return zipSync(
      Object.fromEntries(
        Object.entries(files).map(([name, text]) => [name, strToU8(text)])
      )
    );
  }

  it("extracts the files of the source folder to the target directory", async () => {
    const target = path.join(dir, "my-app");
    await extractZipTemplate(
      zip({
        "template-master/": "",
        "template-master/package.json": "{}",
        "template-master/src/index.tsx": "// čćž",
        "other/file.txt": "other",
      }),
      target,
      "template-master"
    );

    expect(await readdir(dir)).toEqual(["my-app"]);
    expect((await readdir(target)).sort()).toEqual(["package.json", "src"]);
    expect(await readFile(path.join(target, "src", "index.tsx"), "utf-8")).toBe("// čćž");
  });

  it("rejects paths outside of the target directory without writing any files", async () => {
    for (const name of ["../evil.txt", "src/../../evil.txt", "../my-app-2/evil.txt"]) {
      await expect(
        extractZipTemplate(
          zip({ "template-master/ok.txt": "ok", [`template-master/${name}`]: "evil" }),
          path.join(dir, "my-app"),
          "template-master"
        )
      ).rejects.toThrow("Invalid file path in ZIP");
      expect(await readdir(dir)).toEqual([]);
    }
  });

  it("reports a missing source folder", async () => {
    await expect(
      extractZipTemplate(zip({ "other/file.txt": "" }), path.join(dir, "my-app"), "template-master")
    ).rejects.toThrow('Expected folder "template-master" not found in ZIP');
  });
});

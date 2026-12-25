import path from "path";
import fs from "fs-extra";
import { unzipSync } from "fflate";
import { fileURLToPath } from "url";
import type { TemplatesManifest } from "../types/templates.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Load template configuration from app-templates.json
 */
export async function loadTemplateConfig(): Promise<TemplatesManifest> {
  // In bundled code, __dirname is dist/, so we go up one level to project root
  const configPath = path.join(__dirname, "..", "app-templates.json");
  const content = await fs.readFile(configPath, "utf-8");
  return JSON.parse(content);
}

/**
 * Download template from URL using native fetch API
 */
export async function downloadTemplate(url: string): Promise<Uint8Array> {
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(30000), // 30s timeout
  });

  if (!response.ok) {
    throw new Error(
      `Failed to download template: ${response.status} ${response.statusText}`
    );
  }

  return new Uint8Array(await response.arrayBuffer());
}

/**
 * Extract the files of srcFolder from a ZIP template to target directory
 */
export async function extractZipTemplate(
  zip: Uint8Array,
  targetDir: string,
  srcFolder: string
): Promise<void> {
  const root = path.resolve(targetDir);
  const prefix = srcFolder + "/";

  const entries = Object.entries(
    unzipSync(zip, {
      filter: ({ name }) => name.startsWith(prefix) && !name.endsWith("/"),
    })
  ).map(([name, content]) => ({
    name,
    content,
    filePath: path.resolve(root, name.slice(prefix.length)),
  }));

  if (entries.length === 0) {
    throw new Error(`Expected folder "${srcFolder}" not found in ZIP`);
  }

  // Check all paths before writing, so nothing is created from an invalid ZIP
  for (const { name, filePath } of entries) {
    if (!filePath.startsWith(root + path.sep)) {
      throw new Error(`Invalid file path in ZIP: ${name}`);
    }
  }

  for (const { filePath, content } of entries) {
    await fs.outputFile(filePath, content);
  }
}

/**
 * Read package.json scripts from project directory
 */
export async function readPackageScripts(
  projectPath: string
): Promise<Record<string, string> | null> {
  try {
    const pkgPath = path.join(projectPath, "package.json");
    const pkg = await fs.readJson(pkgPath);
    return pkg.scripts || null;
  } catch {
    return null;
  }
}

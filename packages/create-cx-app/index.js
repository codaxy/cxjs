#!/usr/bin/env node

const { spawnSync } = require("child_process");
const path = require("path");

const packagePath = require.resolve("cx-cli/package.json");
const cli = path.join(path.dirname(packagePath), require(packagePath).bin.cx);

const { status } = spawnSync(process.execPath, [cli, "create", ...process.argv.slice(2)], { stdio: "inherit" });

process.exit(status ?? 1);

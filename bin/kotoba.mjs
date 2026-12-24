#!/usr/bin/env node
// The command line: `kotoba`. All of it is `runCli`, a function in the
// package; these lines hand it the real process.
import process from "node:process";

import { runCli } from "../dist/cli.js";

const result = await runCli(process.argv.slice(2), {
  env: process.env,
  locale: Intl.DateTimeFormat().resolvedOptions().locale,
});
// A reader that has had enough (`kotoba list | head -1`) closes the pipe: that is not a fault.
// A shell's pipe gives EPIPE. A pipe that another program opened may give either of the others.
process.stdout.on("error", (error) => {
  if (!["EPIPE", "ENOTCONN", "ECONNRESET"].includes(error.code)) throw error;
});
if (result.out !== "") process.stdout.write(result.out);
if (result.err !== "") process.stderr.write(result.err);
process.exitCode = result.code;

import { Command } from "@effect/cli";
import { BunContext, BunRuntime } from "@effect/platform-bun";

import { Console, Effect } from "effect";
import pkg from "../package.json" with { type: "json" };

const command = Command.make("aicg", {}, ({}) => {
	return Console.log("num num");
});

const cli = Command.run(command, {
	name: "aicg",
	version: pkg.version,
});

cli(process.argv).pipe(Effect.provide(BunContext.layer), BunRuntime.runMain);

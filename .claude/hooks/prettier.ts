/* eslint-disable unicorn/no-process-exit -- This is a CLI script */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { z } from "zod";

const FORMATTABLE_EXTENSIONS = new Set([
	".json",
	".md",
	".css",
	".html",
	".yaml",
	".yml",
	".vue",
	".ts",
]);

const inputSchema = z.object({
	tool_input: z.object({
		file_path: z.string(),
	}),
});

const payload = inputSchema.safeParse(parseJson(await readStdin()));
if (!payload.success) {
	process.exit(0);
}

const filePath = payload.data.tool_input.file_path;
if (!FORMATTABLE_EXTENSIONS.has(path.extname(filePath).toLowerCase())) {
	process.exit(0);
}

const projectDir = process.env["CLAUDE_PROJECT_DIR"];
if (projectDir === undefined) {
	process.exit(0);
}

const relativePath = path.relative(projectDir, filePath);
if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
	process.exit(0);
}
if (relativePath.split(path.sep).includes("node_modules")) {
	process.exit(0);
}

// Missing prettier (e.g. fresh clone before `pnpm install`) is not the hook's problem.
const prettier = await import("prettier").catch(() => undefined);
if (prettier === undefined) {
	process.exit(0);
}

const source = await readFile(filePath, "utf8").catch(() => undefined);
if (source === undefined) {
	process.exit(0);
}

try {
	const config = await prettier.resolveConfig(filePath, { editorconfig: true });
	const formatted = await prettier.format(source, {
		...config,
		filepath: filePath,
	});
	if (formatted !== source) {
		await writeFile(filePath, formatted, "utf8");
	}
} catch (error) {
	const message = error instanceof Error ? error.message : String(error);
	console.error(`prettier failed on ${relativePath}: ${message.split("\n")[0]}`);
	process.exit(2);
}

function parseJson(raw: string): unknown {
	try {
		return JSON.parse(raw);
	} catch {
		return undefined;
	}
}

async function readStdin(): Promise<string> {
	let data = "";
	process.stdin.setEncoding("utf8");
	for await (const chunk of process.stdin) {
		if (typeof chunk === "string") {
			data += chunk;
		}
	}
	return data;
}

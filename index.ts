/**
 * pi-vi-exit — Vim-style exit commands for Pi.
 *
 *   :q              quit without saving
 *   :wq [name]      set the session name (prompted if not given), then quit
 *   /exit           same as :q
 *   /exit-and-save  same as :wq
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

/** Minimal context surface shared by input handlers and command handlers. */
type ExitContext = {
	ui: {
		input(title: string, placeholder?: string): Promise<string | undefined>;
		notify(message: string, level: "info" | "warning" | "error"): void;
	};
	shutdown(): void;
	hasUI: boolean;
};

/**
 * `:wq` / `/exit-and-save`: name the session (from the argument, or via a
 * prompt when no name was given and a UI is available), then shut down.
 * Cancelling the prompt still exits, like vim.
 */
async function saveAndShutdown(
	pi: ExtensionAPI,
	ctx: ExitContext,
	nameArg?: string,
): Promise<void> {
	let name = nameArg?.trim();

	if (!name && ctx.hasUI) {
		const current = pi.getSessionName();
		const typed = await ctx.ui.input("Session name:", current ?? "");
		name = typed?.trim();
	}

	if (name) {
		pi.setSessionName(name);
		ctx.ui.notify(`Session saved as "${name}". Exiting...`, "info");
	}

	ctx.shutdown();
}

export default function (pi: ExtensionAPI) {
	// Vim-style `:q` and `:wq`, intercepted before the agent sees the input.
	pi.on("input", async (event, ctx) => {
		const text = event.text.trim();

		if (text === ":q") {
			ctx.shutdown();
			return { action: "handled" };
		}

		if (text === ":wq" || text.startsWith(":wq ")) {
			const name = text === ":wq" ? undefined : text.slice(":wq".length).trim();
			await saveAndShutdown(pi, ctx, name);
			return { action: "handled" };
		}

		return { action: "continue" };
	});

	pi.registerCommand("exit", {
		description: "Quit Pi (same as vim's :q)",
		handler: async (_args, ctx) => {
			ctx.shutdown();
		},
	});

	pi.registerCommand("exit-and-save", {
		description: "Set the session name, then quit (same as vim's :wq)",
		handler: async (args, ctx) => {
			await saveAndShutdown(pi, ctx, args);
		},
	});
}
# ClawForge

ClawForge is a Bun-based command line and terminal UI assistant that can work in multiple modes. It starts from a banner-driven wakeup screen, then lets you choose between CLI workflows or a Telegram-oriented flow.

## What it does

- Shows a startup banner and mode picker in the terminal.
- Offers CLI sub-modes for agent, plan, and ask workflows.
- Supports a Telegram entry point for chat-driven interaction.
- Uses AI models through OpenRouter for agent execution.
- Includes a plan runner that can generate steps, let you pick what to execute, and then apply approved actions.

## Requirements

- Bun 1.3 or newer.
- A modern Node-compatible environment for TypeScript tooling.
- An OpenRouter API key for AI-backed agent features.

## Installation

```bash
bun install
```

## Configuration

The AI layer reads these environment variables:

- `OPENROUTER_API_KEY` - your OpenRouter API key.
- `OPENROUTER_DEFAULT_MODEL` - the model identifier to use for agent requests.

If you plan to use Telegram mode, you will also need the Telegram-related credentials defined by the Telegram integration files in this project.

## Running the app

The package exposes a `clawforge` binary and a `wakeup` command.

```bash
bun run clawforge wakeup
```

If you prefer to run the entry file directly:

```bash
bun index.ts wakeup
```

## Main flow

1. `wakeup` displays the banner and asks whether you want CLI or Telegram mode.
2. CLI mode lets you choose between:
	- Agent mode
	- Plan mode
	- Ask mode
3. Plan mode can generate a plan from your goal, let you select steps, and then execute approved work through the agent tool loop.

## Project structure

- `index.ts` - command entry point.
- `tui/` - terminal UI helpers, including the startup banner.
- `modes/cli.ts` - CLI mode selector.
- `modes/plan/` - plan generation, step selection, and execution orchestration.
- `modes/agent/` - agent execution, tools, approval, and action tracking.
- `modes/ask/` - ask-mode orchestration.
- `modes/telegram/` - Telegram-specific orchestration and handlers.
- `ai/` - AI provider configuration.

## Development notes

- The codebase is written in TypeScript and runs with Bun.
- The project currently uses `commander` for the CLI command definition.
- The startup banner is rendered with `figlet` and `chalk`.

## Useful commands

```bash
bun install
bun run clawforge wakeup
```

## Status

This repository starts as a local project workspace. If you want the first GitHub repository created and pushed, the next step is to initialize git locally, create the remote repository, and push the first commit.

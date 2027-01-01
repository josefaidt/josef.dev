#!/usr/bin/env bash
# Installs dependencies and generates Astro's types, which a fresh worktree starts without. Runs when
# a session starts and when it enters a worktree, and takes about a second when nothing changed.
set -euo pipefail

# the session's own directory, since CLAUDE_PROJECT_DIR stays on the original checkout after
# EnterWorktree
cwd="$(jq -r '.cwd // empty')"
cd "$(git -C "${cwd:-$CLAUDE_PROJECT_DIR}" rev-parse --show-toplevel)"

# what a SessionStart hook prints to stdout lands in Claude's context
{ bun ci && bun x astro sync; } >&2

# Repository Agent Guide

This repository contains parent-agent skills, shared research, and operational
notes used to coordinate agent behavior.

## Directory Architecture

- `AGENTS.md`: repository-level instructions for agents working here.
- `Human.md`: single source of truth for human-facing requests, decisions, and
  required follow-up, such as API key updates or approval notes.
- `research/`: background research, analysis, and source material for future
  skill or workflow changes.
- `.omx/`: local runtime state and logs. Do not treat this as source material or
  commit generated contents.

Add new top-level directories only when they represent a durable category of
source material. Prefer focused subdirectories under `research/` for exploratory
work.

## Python

- Use `uv` instead of vanilla `python` or `pip` workflows.
- Prefer project-local commands and configuration before introducing new tooling.

## Required CLI Tools

Use these tools when working in this repository:

| Tool | Purpose | Evaluation command | Current status |
| --- | --- | --- | --- |
| `git` | Repository status, diffs, staging, and commits. | `git --version` | Working: `git version 2.54.0` |
| `rg` | Fast source and documentation search. | `rg --version` | Working: `ripgrep 15.1.0` |
| `uv` | Python command, dependency, and environment workflows. | `uv --version` | Working: `uv 0.8.13` |
| `omx` | Local agent runtime coordination when OMX workflows are used. | `omx --version` | Working: `oh-my-codex v0.15.1` |

If a required CLI tool is missing or fails its evaluation command, record the
issue in `Human.md` with the failing command, observed error, and requested
human action.

## Workflows

- Prefer parallel workflows with subagents when tasks can be split cleanly.
- Keep changes scoped to the requested skill, workflow, or documentation area.
- Do not refactor unrelated files while updating docs or agent instructions.

## Settings

- Agents may update skills, MCP configuration, and hooks without asking for
  permission when the change is needed for the current task.
- Keep durable configuration in source-controlled files when appropriate; avoid
  committing local runtime state, generated logs, secrets, caches, or backups.

## Human Intervention

- Record all human-required communication in `Human.md`.
- Use `Human.md` for API key updates, external account actions, unresolved
  decisions, approvals, and handoff notes.
- Keep `Human.md` actionable: include the request, owner if known, date, and
  current status.

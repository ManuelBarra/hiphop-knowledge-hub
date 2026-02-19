# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**hiphop-knowledge-hub** is a knowledge base and reference hub for hip-hop culture, history, artists, lyrics, and related metadata. The project is in its initial bootstrapping phase — no source files exist yet.

> When source files, a framework, or tooling are added, update the Commands and Architecture sections below to reflect the actual setup.

## Commands

_No build, test, or lint commands exist yet. Add them here once the stack is chosen._

## Architecture

_No source code exists yet. Document the high-level structure here once files are added._

## Git Conventions

**Branch prefixes:**

| Prefix | Purpose |
|---|---|
| `main` | Stable, production-ready code |
| `claude/` | Branches created by AI assistants |
| `feature/<name>` | New features |
| `fix/<name>` | Bug fixes |
| `chore/<name>` | Maintenance, dependency updates, tooling |
| `docs/<name>` | Documentation-only changes |

**Commits** follow [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<scope>): <summary>` — subject line under 72 characters, imperative mood, issue reference in footer (`Closes #42`).

Types: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `style`, `perf`

## Domain Terminology

Use these terms consistently in variable names, API routes, and schemas:

- **Artists / MCs** — rappers and vocalists
- **Producers / Beatmakers** — creators of instrumentals
- **Labels** — record labels
- **Albums / Projects / EPs / Mixtapes / Singles** — release types
- **Tracks / Songs / Cuts** — individual pieces of music
- **Eras / Movements** — e.g., Golden Age, Gangsta Rap, Trap, Drill, Boom Bap
- **Regions / Scenes** — e.g., East Coast, West Coast, Southern, Midwest, UK
- **Lyrics / Bars / Verses / Hooks / Bridges** — song structure elements
- **Features / Collabs** — guest appearances on tracks
- **Samples** — music borrowed or interpolated from other songs

## File Naming

- Source files: `kebab-case` (e.g., `artist-service.ts`)
- Test files: named `<original>.test.<ext>`, co-located or in a mirrored `tests/` directory
- Data files: `snake_case` JSON/CSV (e.g., `artist_discography.json`)

## Changelog

| Date | Change |
|---|---|
| 2026-02-19 | Rewrote to /init format; removed placeholder content |
| 2026-02-18 | Initial CLAUDE.md created |

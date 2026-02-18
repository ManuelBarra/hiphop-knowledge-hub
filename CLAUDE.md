# CLAUDE.md — Hip-Hop Knowledge Hub

This file is the primary reference for AI assistants (Claude and others) working in this repository. Keep it up to date as the project evolves.

---

## Project Overview

**hiphop-knowledge-hub** is a knowledge base and reference hub for hip-hop culture, history, artists, lyrics, and related metadata. The project is currently in its initial bootstrapping phase — no source files exist yet.

> **Note for AI assistants:** This repository was empty at the time this file was created (February 2026). As files are added, update the relevant sections below to reflect the actual stack, structure, and conventions.

---

## Repository Status

| Item | Status |
|---|---|
| Source code | Not yet added |
| Package manager | Not yet determined |
| Framework/runtime | Not yet determined |
| Tests | Not yet set up |
| CI/CD | Not yet set up |
| Database/storage | Not yet determined |

---

## Codebase Structure

_To be filled in once source files are added. Typical structure might look like:_

```
hiphop-knowledge-hub/
├── CLAUDE.md          # This file
├── README.md          # User-facing documentation
├── src/               # Application source code
├── tests/             # Test suites
├── data/              # Static data files (artists, lyrics, metadata)
├── docs/              # Extended documentation
└── scripts/           # Utility/maintenance scripts
```

Update this section when the actual directory layout is established.

---

## Development Workflows

### First-time Setup

_Document setup steps here once the stack is chosen. Example placeholders:_

```bash
# Clone the repository
git clone <repo-url>
cd hiphop-knowledge-hub

# Install dependencies (update command for the chosen package manager)
# npm install | pip install -r requirements.txt | cargo build | etc.

# Copy environment template (if applicable)
cp .env.example .env
```

### Running the Application

_Add the start command once the framework is decided._

```bash
# Example — replace with actual command
npm run dev
```

### Running Tests

_Add test commands once a test framework is set up._

```bash
# Example — replace with actual command
npm test
```

### Linting and Formatting

_Add lint/format commands here._

```bash
# Example — replace with actual commands
npm run lint
npm run format
```

### Building for Production

```bash
# Example — replace with actual command
npm run build
```

---

## Branching and Git Conventions

### Branch Naming

| Prefix | Purpose |
|---|---|
| `main` | Stable, production-ready code |
| `claude/` | Branches created and used by AI assistants |
| `feature/<name>` | New features |
| `fix/<name>` | Bug fixes |
| `chore/<name>` | Maintenance, dependency updates, tooling |
| `docs/<name>` | Documentation-only changes |

### Commit Message Style

Use the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <short summary>

[optional body]

[optional footer]
```

**Types:** `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `style`, `perf`

**Examples:**
```
feat(artists): add Tupac discography data
fix(search): correct fuzzy match for artist aliases
docs(api): document lyrics endpoint parameters
chore(deps): upgrade dependencies to latest patch versions
```

- Keep the subject line under 72 characters
- Use imperative mood ("add", not "added" or "adds")
- Reference issue numbers in the footer: `Closes #42`

### Pull Request Guidelines

- Title should follow the same Conventional Commits format
- Include a summary of what changed and why
- Link to relevant issues
- Ensure tests pass and linting is clean before requesting review

---

## Key Conventions for AI Assistants

### General Rules

1. **Read before modifying.** Always read a file before editing it. Never assume its contents.
2. **Minimal changes.** Only change what is directly requested or clearly necessary. Do not refactor, add comments, or clean up surrounding code unless asked.
3. **No invented dependencies.** Do not add libraries, frameworks, or tools without explicit instruction.
4. **No placeholders.** Never leave `TODO`, `FIXME`, or placeholder values in committed code.
5. **No secrets.** Never commit credentials, API keys, tokens, or `.env` files containing real values.
6. **Test coverage.** Add or update tests whenever new logic is introduced.
7. **Idiomatic code.** Write code that matches the style and patterns already present in the codebase.

### Domain Knowledge Notes

This project is about hip-hop culture. Common domain concepts:

- **Artists / MCs** — rappers and vocalists
- **Producers / Beatmakers** — creators of instrumentals
- **Labels** — record labels associated with releases
- **Albums / Projects / EPs / Mixtapes / Singles** — release types
- **Tracks / Songs / Cuts** — individual pieces of music
- **Eras / Movements** — e.g., Golden Age, Gangsta Rap, Trap, Drill, Boom Bap, Lo-fi
- **Regions / Scenes** — e.g., East Coast, West Coast, Southern, Midwest, UK, Afrobeats crossover
- **Lyrics / Bars / Verses / Hooks / Bridges** — song structure elements
- **Features / Collabs** — guest appearances on tracks
- **Samples** — music borrowed/interpolated from other songs

Use these terms consistently when naming variables, types, API routes, and database schemas.

### Code Style

_Update this section with specifics once the stack is chosen._

- Prefer clarity over cleverness
- Keep functions small and focused on a single responsibility
- Use descriptive names that reflect domain terminology (see above)
- Avoid abbreviations unless they are universally understood (e.g., `id`, `url`)

### File Naming

- Source files: `kebab-case` (e.g., `artist-service.ts`, `search-utils.js`)
- Test files: co-located with source or in a mirrored `tests/` directory, named `<original>.test.<ext>`
- Data files: `snake_case` JSON/CSV (e.g., `artist_discography.json`)

---

## Environment Variables

_Document required environment variables here as they are introduced. Example:_

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | Connection string for the primary database |
| `API_PORT` | No | Port the server listens on (default: 3000) |
| `LOG_LEVEL` | No | Logging verbosity: `debug`, `info`, `warn`, `error` |

Never commit real values. Use `.env.example` with dummy/placeholder values.

---

## Testing Strategy

_Fill in once a framework is chosen._

- **Unit tests** — pure functions, utilities, data transformers
- **Integration tests** — database queries, external API clients
- **End-to-end tests** — user-facing flows (if applicable)

Run all tests before committing. CI must be green before merging to `main`.

---

## Maintenance Notes

- Update this file whenever a significant architectural or tooling decision is made.
- Keep the "Repository Status" table current.
- Add a dated changelog entry at the bottom when major sections are revised.

---

## Changelog

| Date | Change |
|---|---|
| 2026-02-18 | Initial CLAUDE.md created for empty repository bootstrap |

# Project Agents

This repository now includes a repo-local agent layer in `.agents/`.

What it gives you:

- A fixed list of specialist agents for this project
- Clear write scopes for each agent
- Allowed command prefixes per agent
- Reusable prompt files for each role
- A local guard script that can validate file ownership before an AI edits anything

Important:

- This is a repo governance layer, not an OS sandbox by itself.
- Real enforcement depends on the AI tool or wrapper that you use.
- The guard script is the practical safety net in this repo.

## Structure

- `.agents/registry.json`: source of truth for permissions and role ownership
- `.agents/prompts/*.md`: per-agent operating instructions
- `scripts/agent-guard.mjs`: validates file and command scope

## Current Agents

- `orchestrator`: planning, routing, and final integration
- `frontend-builder`: UI, components, pages, styles, navigation
- `seo-content`: metadata, structured data, route copy, manifest, robots
- `ops-config`: tooling, scripts, Vite, public files, docs
- `quality-reviewer`: read-only review and verification

## Usage

List all agents:

```bash
npm run agents:list
```

Show one agent:

```bash
npm run agents:show -- frontend-builder
```

Check whether an agent is allowed to edit files:

```bash
npm run agents:check -- frontend-builder src/App.jsx src/pages/IntroPage.jsx
```

Check whether an agent is allowed to run a command:

```bash
npm run agents:check-command -- quality-reviewer "npm run build"
```

## Suggested Workflow

1. Pick the agent for the task.
2. Load the matching prompt from `.agents/prompts/`.
3. Validate the intended files with `agents:check`.
4. Validate the intended command with `agents:check-command`.
5. Let the AI work only inside that lane.

## Notes

- If you want stricter control later, the next step is wiring `scripts/agent-guard.mjs` into your AI runner, CI, or pre-commit flow.
- If you want, this system can be extended with approval levels, reviewer chains, or branch naming rules.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const registryPath = path.join(repoRoot, ".agents", "registry.json");

function loadRegistry() {
  const raw = fs.readFileSync(registryPath, "utf8");
  return JSON.parse(raw);
}

function getAgent(registry, agentId) {
  return registry.agents.find((agent) => agent.id === agentId);
}

function normalizeRepoPath(inputPath) {
  const resolved = path.resolve(repoRoot, inputPath);
  const relative = path.relative(repoRoot, resolved);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    return null;
  }

  return relative.replace(/\\/g, "/");
}

function normalizeScope(scope) {
  return scope === "./" ? "" : scope.replace(/\\/g, "/");
}

function matchesScope(filePath, scope) {
  const normalizedScope = normalizeScope(scope);

  if (!normalizedScope) {
    return true;
  }

  if (normalizedScope.endsWith("/")) {
    return filePath.startsWith(normalizedScope);
  }

  return filePath === normalizedScope;
}

function isCommandBlocked(agent, commandLine) {
  return (agent.blockedCommandPrefixes ?? []).some(
    (prefix) => commandLine === prefix || commandLine.startsWith(`${prefix} `)
  );
}

function isCommandAllowed(agent, commandLine) {
  if (isCommandBlocked(agent, commandLine)) {
    return false;
  }

  return (agent.allowedCommandPrefixes ?? []).some(
    (prefix) => commandLine === prefix || commandLine.startsWith(`${prefix} `)
  );
}

function printUsage() {
  console.log("Usage:");
  console.log("  node scripts/agent-guard.mjs list");
  console.log("  node scripts/agent-guard.mjs show <agent-id>");
  console.log("  node scripts/agent-guard.mjs check <agent-id> <file...>");
  console.log('  node scripts/agent-guard.mjs check-command <agent-id> "<command>"');
}

function printAgent(agent) {
  console.log(`${agent.id} (${agent.displayName})`);
  console.log(`Mission: ${agent.mission}`);
  console.log(`Write scopes: ${agent.writeScopes.length ? agent.writeScopes.join(", ") : "read-only"}`);
  console.log(
    `Allowed commands: ${
      agent.allowedCommandPrefixes.length ? agent.allowedCommandPrefixes.join(", ") : "none"
    }`
  );
}

function exitWithError(message) {
  console.error(message);
  process.exit(1);
}

const registry = loadRegistry();
const [command, agentId, ...rest] = process.argv.slice(2);

if (!command) {
  printUsage();
  process.exit(1);
}

if (command === "list") {
  for (const agent of registry.agents) {
    console.log(`${agent.id}: ${agent.mission}`);
  }
  process.exit(0);
}

if (!agentId) {
  exitWithError("Missing <agent-id>.");
}

const agent = getAgent(registry, agentId);

if (!agent) {
  exitWithError(`Unknown agent: ${agentId}`);
}

if (command === "show") {
  printAgent(agent);
  process.exit(0);
}

if (command === "check") {
  if (!rest.length) {
    exitWithError("Missing file list.");
  }

  const failures = [];

  for (const rawPath of rest) {
    const normalized = normalizeRepoPath(rawPath);

    if (!normalized) {
      failures.push(`${rawPath}: outside repository root`);
      continue;
    }

    const allowed = agent.writeScopes.some((scope) => matchesScope(normalized, scope));

    if (!allowed) {
      failures.push(`${normalized}: not in write scope for ${agent.id}`);
    }
  }

  if (failures.length) {
    console.error(`Denied for ${agent.id}:`);
    for (const failure of failures) {
      console.error(`- ${failure}`);
    }
    process.exit(1);
  }

  console.log(`Allowed: ${agent.id} can edit the requested files.`);
  process.exit(0);
}

if (command === "check-command") {
  const commandLine = rest.join(" ").trim();

  if (!commandLine) {
    exitWithError("Missing command string.");
  }

  if (!isCommandAllowed(agent, commandLine)) {
    exitWithError(`Denied: ${agent.id} cannot run "${commandLine}".`);
  }

  console.log(`Allowed: ${agent.id} can run "${commandLine}".`);
  process.exit(0);
}

printUsage();
process.exit(1);

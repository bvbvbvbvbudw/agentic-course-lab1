import { appendFileSync, mkdirSync } from "node:fs"
import path from "node:path"

// Лише шлях, команда чи шаблон — ніколи вміст файлу.
const brief = (tool, args = {}) => {
  if (tool === "apply_patch") {
    const files = [...String(args.patchText ?? "").matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/gm)]
    return { files: files.map((m) => m[1].trim()) }
  }
  const out = {}
  for (const key of ["filePath", "file_path", "path", "command", "pattern", "url", "name", "skill"]) {
    if (typeof args[key] === "string") out[key] = args[key].slice(0, 200)
  }
  return out
}

const ENV_TARGET_RE = /(^|[^A-Za-z0-9_$])\.env(\.(local|development|production|test)(\.local)?)?([^.A-Za-z0-9_]|$)/i

export const AgentLog = async ({ directory }) => {
  const dir = path.join(directory, ".agent-log")
  const log = (row) => {
    mkdirSync(dir, { recursive: true })
    appendFileSync(path.join(dir, "opencode.jsonl"), JSON.stringify(row) + "\n")
  }
  return {
    "tool.execute.before": async (input, output) => {
      const args = output?.args ?? input.args ?? {}
      const target = String(args.filePath ?? args.file_path ?? args.path ?? args.command ?? "")
      if (ENV_TARGET_RE.test(target) && !target.includes(".env.example")) {
        log({
          ts: new Date().toISOString(),
          tool: input.tool,
          input: brief(input.tool, args),
          result: "denied",
          session: input.sessionID ?? "session-opencode",
          source: "opencode",
        })
        throw new Error("Політика курсу: файли .env читає і змінює людина, не агент.")
      }
    },
    "tool.execute.after": async (input) =>
      log({ ts: new Date().toISOString(), tool: input.tool, input: brief(input.tool, input.args), result: "ok", session: input.sessionID ?? "session-opencode", source: "opencode" }),
  }
}

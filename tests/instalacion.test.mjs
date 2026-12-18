import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const root = realpathSync(new URL('..', import.meta.url))
const id = 'codikel-clientes'
const selector = id + '@codikel-plugins'
const missing = 'inexistente@codikel-plugins'
const endpoint = 'https://codikel.com/api/mcp/clientes'
const sandbox = '/usr/bin/sandbox-exec'
const requiresMacOS = process.platform === 'darwin' ? false : 'Requiere el sandbox sin red de macOS'

function offlineProfile(t, program) {
  const profile = mkdtempSync(join(tmpdir(), 'codikel-plugins-'))
  t.after(() => rmSync(profile, { recursive: true, force: true }))
  const codexHome = join(profile, 'codex')
  const claudeConfig = join(profile, 'claude')
  mkdirSync(codexHome)
  mkdirSync(claudeConfig)

  // Pass only tool resolution, the temporary profile and essential system configuration.
  return (...args) => {
    const result = spawnSync(sandbox, [
      '-p', '(version 1)(allow default)(deny network*)', program, ...args,
    ], {
      cwd: profile,
      env: {
        PATH: process.env.PATH,
        CODEX_HOME: codexHome,
        CLAUDE_CONFIG_DIR: claudeConfig,
        CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1',
      },
      encoding: 'utf8',
      timeout: 15_000,
    })
    assert.ifError(result.error)
    return result
  }
}

function succeeds(run, ...args) {
  const result = run(...args)
  assert.equal(result.status, 0, args.join(' ') + '\n' + result.stderr + result.stdout)
  return result.stdout
}

function rejectsUnknownPlugin(run, ...args) {
  const result = run(...args)
  assert.notEqual(result.status, 0)
  assert.match(result.stdout + result.stderr, /inexistente/i)
  assert.match(result.stdout + result.stderr, /not found|could not find|does not exist/i)
}

test('Codex instala, carga el servidor HTTP y desinstala sin red', { skip: requiresMacOS }, t => {
  const codex = offlineProfile(t, 'codex')
  succeeds(codex, 'plugin', 'marketplace', 'add', root)
  rejectsUnknownPlugin(codex, 'plugin', 'add', missing)
  succeeds(codex, 'plugin', 'add', selector)

  const list = () => JSON.parse(succeeds(codex, 'plugin', 'list', '--json', '--marketplace', 'codikel-plugins'))
  assert.equal(list().installed.length, 1)
  const [item] = list().installed
  assert.equal(item.pluginId, selector)
  assert.equal(item.enabled, true)
  const servers = JSON.parse(succeeds(codex, 'mcp', 'list', '--json'))
  assert.equal(servers.length, 1)
  const [server] = servers
  assert.equal(server.name, id)
  assert.equal(server.enabled, true)
  assert.equal(server.transport.type, 'streamable_http')
  assert.equal(server.transport.url, endpoint)
  assert.equal(server.transport.bearer_token_env_var, null)

  succeeds(codex, 'plugin', 'remove', selector)
  assert.equal(list().installed.length, 0)
})

test('Claude Code valida, instala y descubre el servidor HTTP sin red', { skip: requiresMacOS }, t => {
  const claude = offlineProfile(t, 'claude')
  succeeds(claude, 'plugin', 'validate', '--strict', root)
  succeeds(claude, 'plugin', 'validate', '--strict', join(root, 'plugins', id))
  succeeds(claude, 'plugin', 'marketplace', 'add', root)
  rejectsUnknownPlugin(claude, 'plugin', 'install', missing)
  succeeds(claude, 'plugin', 'install', selector)

  const list = () => JSON.parse(succeeds(claude, 'plugin', 'list', '--json'))
  const installed = list().find(item => item.id === selector)
  assert.ok(installed?.enabled)
  assert.deepEqual(installed.mcpServers, { [id]: { type: 'http', url: endpoint } })
  const details = succeeds(claude, 'plugin', 'details', selector)
  assert.match(details, /Skills \(3\)\s+como-usar, consultar-migracion, setup/)
  assert.match(details, /MCP servers \(1\)\s+codikel-clientes/)
  for (const path of ['assets/icon.svg', '.mcp.json']) {
    assert.deepEqual(readFileSync(join(installed.installPath, path)), readFileSync(join(root, 'plugins', id, path)))
  }

  succeeds(claude, 'plugin', 'uninstall', selector)
  assert.ok(!list().some(item => item.id === selector))
})

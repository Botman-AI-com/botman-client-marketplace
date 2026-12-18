import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const root = realpathSync(new URL('..', import.meta.url))
const marketplace = 'codikel-plugins'
const paquetes = [
  { id: 'codikel-clientes', endpoint: 'https://codikel.com/api/mcp/clientes', skill: 'consultar-migracion' },
  { id: 'discord-clientes', endpoint: 'https://codikel.com/api/mcp/discord', skill: 'leer-mensajes' },
]
const selector = id => id + '@' + marketplace
const missing = selector('inexistente')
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

test('Codex instala ambos plugins y conserva una conexión cuando se desinstala la otra', { skip: requiresMacOS }, t => {
  const codex = offlineProfile(t, 'codex')
  succeeds(codex, 'plugin', 'marketplace', 'add', root)
  rejectsUnknownPlugin(codex, 'plugin', 'add', missing)
  for (const { id } of paquetes) succeeds(codex, 'plugin', 'add', selector(id))

  const list = () => JSON.parse(succeeds(codex, 'plugin', 'list', '--json', '--marketplace', marketplace)).installed
  const servers = () => JSON.parse(succeeds(codex, 'mcp', 'list', '--json'))
  assert.deepEqual(list().map(({ pluginId, enabled }) => [pluginId, enabled]).sort(),
    paquetes.map(({ id }) => [selector(id), true]))
  assert.deepEqual(servers().map(({ name }) => name).sort(), paquetes.map(({ id }) => id))
  for (const { id, endpoint } of paquetes) {
    const server = servers().find(({ name }) => name === id)
    assert.equal(server.enabled, true)
    assert.equal(server.transport.type, 'streamable_http')
    assert.equal(server.transport.url, endpoint)
    assert.equal(server.transport.bearer_token_env_var, null)

    succeeds(codex, 'plugin', 'remove', selector(id))
    assert.ok(!list().some(({ pluginId }) => pluginId === selector(id)))
    assert.ok(!servers().some(({ name }) => name === id))
  }
  assert.equal(list().length, 0)
  assert.equal(servers().length, 0)
})

test('Claude Code valida, instala y descubre los dos servidores y sus skills sin red', { skip: requiresMacOS }, t => {
  const claude = offlineProfile(t, 'claude')
  succeeds(claude, 'plugin', 'validate', '--strict', root)
  for (const { id } of paquetes) succeeds(claude, 'plugin', 'validate', '--strict', join(root, 'plugins', id))
  succeeds(claude, 'plugin', 'marketplace', 'add', root)
  rejectsUnknownPlugin(claude, 'plugin', 'install', missing)
  for (const { id } of paquetes) succeeds(claude, 'plugin', 'install', selector(id))

  const list = () => JSON.parse(succeeds(claude, 'plugin', 'list', '--json'))
    .filter(plugin => plugin.id.endsWith('@' + marketplace))
  assert.deepEqual(list().map(item => item.id).sort(), paquetes.map(({ id }) => selector(id)))
  for (const { id, endpoint, skill } of paquetes) {
    const installed = list().find(item => item.id === selector(id))
    assert.ok(installed?.enabled)
    assert.deepEqual(installed.mcpServers, { [id]: { type: 'http', url: endpoint } })
    const details = succeeds(claude, 'plugin', 'details', selector(id))
    assert.ok(details.includes('como-usar, ' + skill + ', setup'))
    assert.match(details, /MCP servers \(1\)/)
    assert.ok(details.includes(id))
    for (const path of ['assets/icon.svg', '.mcp.json', 'skills/' + skill + '/SKILL.md']) {
      assert.deepEqual(readFileSync(join(installed.installPath, path)), readFileSync(join(root, 'plugins', id, path)))
    }

    succeeds(claude, 'plugin', 'uninstall', selector(id))
    assert.ok(!list().some(item => item.id === selector(id)))
  }
  assert.equal(list().length, 0)
})

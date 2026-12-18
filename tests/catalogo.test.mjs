import assert from 'node:assert/strict'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (path, base = import.meta.url) => readFileSync(new URL(path, base), 'utf8')
const json = (path, base) => JSON.parse(read(path, base))
const id = 'codikel-clientes'
const marketplace = 'codikel-plugins'
const source = './plugins/codikel-clientes'
const plugin = new URL('../plugins/codikel-clientes/', import.meta.url)

test('los dos catálogos identifican la misma instalación local', () => {
  const codex = json('../.agents/plugins/marketplace.json')
  const claude = json('../.claude-plugin/marketplace.json')
  assert.equal(codex.name, marketplace)
  assert.equal(claude.name, marketplace)
  assert.equal(codex.interface.displayName, 'Codikel')
  assert.equal(claude.description, 'Codikel')
  assert.equal(claude.owner.name, 'Codikel')
  assert.deepEqual(codex.plugins, [{
    name: id,
    source: { source: 'local', path: source },
    policy: { installation: 'AVAILABLE', authentication: 'ON_USE' },
    category: 'Productivity',
  }])
  assert.equal(claude.plugins.length, 1)
  assert.equal(claude.plugins[0].source, source)
  assert.equal(claude.plugins[0].name, id)
  assert.equal(claude.plugins[0].displayName, 'Codikel Clientes')
})

test('ambos paquetes registran solo el MCP HTTPS de lectura, sin credenciales', () => {
  const url = 'https://codikel.com/api/mcp/clientes'
  assert.deepEqual(json('mcp.json', plugin), {
    $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
    mcpServers: { [id]: { type: 'streamable-http', url } },
  })
  assert.deepEqual(json('.mcp.json', plugin), {
    mcpServers: { [id]: { type: 'http', url } },
  })
  assert.deepEqual(readdirSync(plugin).sort(), [
    '.claude-plugin', '.mcp.json', 'assets', 'mcp.json', 'plugin.json', 'skills',
  ])
})

test('la ficha coincide entre clientes y referencia el icono de marca incluido', () => {
  const codex = json('plugin.json', plugin)
  const claude = json('.claude-plugin/plugin.json', plugin)
  const extension = codex.extensions['com.openai']
  const ui = extension.interface
  for (const manifest of [codex, claude]) {
    assert.equal(manifest.name, id)
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/)
    assert.deepEqual(manifest.author, { name: 'Codikel' })
  }
  assert.equal(codex.version, claude.version)
  assert.equal(codex.description, claude.description)
  assert.equal(ui.displayName, claude.displayName)
  assert.equal(ui.privacyPolicyURL, 'https://codikel.com/privacidad')
  assert.equal(claude.privacyPolicyUrl, ui.privacyPolicyURL)
  assert.deepEqual(ui.capabilities, ['Read'])
  assert.equal(extension.onboardingSkill, './skills/setup/SKILL.md')
  assert.equal(ui.defaultPrompt.length, 3)
  assert.equal(new Set(ui.defaultPrompt).size, 3)
  assert.deepEqual([ui.logo, ui.composerIcon, claude.icon], Array(3).fill('./assets/icon.svg'))
  assert.ok(lstatSync(new URL(ui.logo, plugin)).isFile())
  const icon = read(ui.logo, plugin)
  assert.match(icon, /viewBox="0 0 (\d+) \1"/)
  assert.doesNotMatch(icon, /<\s*(script|image|foreignObject)\b|\bhref\s*=|\bon\w+\s*=/i)
})

test('las guías instaladas enlazan entre sí y citan el contrato de lectura', () => {
  const expectedSkills = ['como-usar', 'consultar-migracion', 'setup']
  assert.deepEqual(readdirSync(new URL('./skills/', plugin)).sort(), expectedSkills)
  for (const name of expectedSkills) {
    const base = new URL('./skills/' + name + '/SKILL.md', plugin)
    const skill = readFileSync(base, 'utf8')
    assert.match(skill, new RegExp('^---\\nname: ' + name + '\\ndescription: .+\\n---'))
    const links = [...skill.matchAll(/\]\((\.\.\/[^)]+)\)/g)]
    assert.ok(links.length > 0, 'La skill debe enlazar a una guía relacionada')
    for (const [, link] of links) assert.ok(lstatSync(new URL(link, base)).isFile(), link)
  }

  const docs = read('./skills/consultar-migracion/SKILL.md', plugin)
  assert.deepEqual([...new Set(docs.match(/\bcodikel_[a-z_]+\b/g))].sort(), [
    'codikel_modules_list', 'codikel_projects_list', 'codikel_ticket_get', 'codikel_tickets_list',
  ])
  const setup = read('./skills/setup/SKILL.md', plugin)
  assert.match(setup, /codex mcp login codikel-clientes/)
  assert.match(setup, /codikel:read/)
})

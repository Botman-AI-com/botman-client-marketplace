import assert from 'node:assert/strict'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

const read = (path, base = import.meta.url) => readFileSync(new URL(path, base), 'utf8')
const json = (path, base) => JSON.parse(read(path, base))
const marketplace = 'botman-client-marketplace'
const paquetes = [
  {
    id: 'codikel-clientes',
    nombre: 'Codikel',
    version: '2.1.0',
    herramientas: ['codikel_approve', 'codikel_components', 'codikel_projects', 'codikel_summary', 'codikel_ticket',
      'codikel_ticket_create', 'codikel_ticket_update', 'codikel_tickets', 'codikel_upload_link'],
  },
]

test('los dos catálogos enumeran las mismas instalaciones y nadie comparte el servidor', () => {
  const codex = json('../.agents/plugins/marketplace.json')
  const claude = json('../.claude-plugin/marketplace.json')
  assert.equal(codex.name, marketplace)
  assert.equal(claude.name, marketplace)
  assert.equal(codex.interface.displayName, 'Botman · Clientes')
  assert.equal(claude.owner.name, 'Botman')
  assert.deepEqual(codex.plugins, paquetes.map(({ id }) => ({
    name: id,
    source: { source: 'local', path: './plugins/' + id },
    policy: { installation: 'AVAILABLE', authentication: 'ON_USE' },
    category: 'Productivity',
  })))
  assert.deepEqual(claude.plugins, paquetes.map(({ id, nombre }) => ({
    name: id,
    displayName: nombre,
    description: json('../plugins/' + id + '/plugin.json').description,
    source: './plugins/' + id,
  })))
})

for (const { id, nombre, version, herramientas } of paquetes) {
  const plugin = new URL('../plugins/' + id + '/', import.meta.url)

  test(id + ' conserva versión, marca, tres pedidos y una ficha equivalente en ambos clientes', () => {
    const codex = json('plugin.json', plugin)
    const claude = json('.claude-plugin/plugin.json', plugin)
    const extension = codex.extensions['com.openai']
    const ui = extension.interface
    for (const manifest of [codex, claude]) {
      assert.equal(manifest.name, id)
      assert.equal(manifest.version, version)
      assert.deepEqual(manifest.author, { name: 'Codikel' })
    }
    assert.equal(codex.description, claude.description)
    assert.equal(ui.shortDescription, codex.description)
    assert.equal(ui.displayName, nombre)
    assert.equal(claude.displayName, nombre)
    assert.equal(ui.privacyPolicyURL, 'https://app.codikel.com/privacidad')
    assert.equal(claude.privacyPolicyUrl, ui.privacyPolicyURL)
    assert.deepEqual(ui.capabilities, ['Read', 'Write'])
    assert.equal(extension.onboardingSkill, './skills/setup/SKILL.md')
    assert.equal(ui.defaultPrompt.length, 3)
    assert.equal(new Set(ui.defaultPrompt).size, 3)
    assert.deepEqual([ui.logo, ui.composerIcon, claude.icon], Array(3).fill('./assets/icon.svg'))
    assert.ok(lstatSync(new URL(ui.logo, plugin)).isFile())
    const icon = read(ui.logo, plugin)
    assert.match(icon, /viewBox="0 0 (\d+) \1"/)
    assert.doesNotMatch(icon, /<\s*(script|image|foreignObject)\b|\bhref\s*=|\bon\w+\s*=/i)
  })

  test(id + ' documenta sus herramientas y sus guías enlazan dentro del paquete', () => {
    const skills = ['como-usar', 'setup']
    assert.deepEqual(readdirSync(new URL('./skills/', plugin)).sort(), skills)
    for (const name of skills) {
      const base = new URL('./skills/' + name + '/SKILL.md', plugin)
      const skill = readFileSync(base, 'utf8')
      assert.match(skill, new RegExp('^---\\nname: ' + name + '\\ndescription: .+\\n---'))
      const links = [...skill.matchAll(/\]\((\.\.\/[^)]+)\)/g)]
      assert.ok(links.length > 0, 'La skill debe enlazar a una guía relacionada')
      for (const [, link] of links) {
        const target = new URL(link, base)
        assert.ok(target.href.startsWith(plugin.href), link)
        assert.ok(lstatSync(target).isFile(), link)
      }
    }

    const docs = read('./skills/como-usar/SKILL.md', plugin)
    assert.deepEqual([...new Set(docs.match(/\b(?:codikel|discord)_[a-z_]+\b/g))].sort(), herramientas)
    const setup = read('./skills/setup/SKILL.md', plugin)
    assert.ok(setup.includes('codex mcp login ' + id))
    assert.ok(setup.includes('claude mcp login plugin:' + id + ':' + id))
    assert.match(setup, /organización/)
    assert.match(setup, /proyectos concretos/)
  })
}

test('el README ofrece instalación, conexión y ayuda para los dos clientes', () => {
  const readme = read('../README.md')
  for (const { id } of paquetes) {
    assert.ok(readme.includes('codex plugin add ' + id + '@' + marketplace))
    assert.ok(readme.includes('claude plugin install ' + id + '@' + marketplace))
    assert.ok(readme.includes('codex mcp login ' + id))
    assert.ok(readme.includes('claude mcp login plugin:' + id + ':' + id))
    assert.ok(readme.includes('plugins/' + id + '/skills/setup/SKILL.md'))
  }
  for (const [, path] of readme.matchAll(/(?:\]\(|src=")(plugins\/[^)"]+)/g)) {
    assert.ok(lstatSync(new URL('../' + path, import.meta.url)).isFile(), path)
  }
})

// Even unpublished packages are visible in a public checkout.
test('cada carpeta pública contiene solo guías, iconos y el MCP remoto del producto', () => {
  const endpoints = {
    'codikel-clientes': 'https://app.codikel.com/api/mcp/clientes',
    'discord-clientes': 'https://codikel.com/api/mcp/discord',
  }
  const root = new URL('../plugins/', import.meta.url)
  assert.deepEqual(readdirSync(root).filter(id => id !== '.DS_Store').sort(), Object.keys(endpoints).sort())
  for (const [id, url] of Object.entries(endpoints)) {
    const dir = new URL(id + '/', root)
    assert.ok(lstatSync(dir).isDirectory())
    assert.deepEqual(readdirSync(dir).filter(file => file !== '.DS_Store').sort(), [
      '.claude-plugin', '.mcp.json', 'assets', 'mcp.json', 'plugin.json', 'skills',
    ])
    for (const file of readdirSync(dir, { recursive: true })) {
      const entry = lstatSync(join(fileURLToPath(dir), file))
      assert.ok(!entry.isSymbolicLink(), file)
      if (entry.isDirectory() || file.endsWith('.DS_Store')) continue
      const relative = file.replaceAll('\\', '/')
      assert.match(relative, /^(?:\.claude-plugin\/plugin\.json|plugin\.json|\.?mcp\.json|assets\/icon\.svg|skills\/[a-z0-9-]+\/(?:SKILL\.md|agents\/openai\.yaml))$/)
    }
    const schema = 'https://agent-plugins.org/schemas/1.0.0/'
    assert.equal(json('plugin.json', dir).$schema, schema + 'plugin.schema.json')
    assert.deepEqual(json('mcp.json', dir), {
      $schema: schema + 'mcp.schema.json',
      mcpServers: { [id]: { type: 'streamable-http', url } },
    })
    assert.deepEqual(json('.mcp.json', dir), { mcpServers: { [id]: { type: 'http', url } } })
    for (const file of ['plugin.json', '.claude-plugin/plugin.json']) {
      const manifest = json(file, dir)
      assert.equal(manifest.name, id)
      for (const key of ['hooks', 'mcpServers', 'lspServers', 'dependencies']) assert.ok(!(key in manifest), id + ': ' + key)
    }
  }
})

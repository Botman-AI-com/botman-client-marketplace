# Codikel Plugins

Catálogo público de plugins de lectura para Codex y Claude Code.

- Codex descubre los paquetes en `.agents/plugins/marketplace.json`. Claude Code los descubre en `.claude-plugin/marketplace.json`. Cada paquete se instala desde `plugins/<id>/` y conserva sus guías e icono locales.
- Conserva el selector `<id>@codikel-plugins`, la versión y los recursos equivalentes en ambos manifiestos. `mcp.json` y `.mcp.json` apuntan al mismo servidor remoto del paquete.
- La API de Codikel aplica OAuth y los permisos de lectura por organización y proyecto. Mantén fuera del catálogo credenciales, datos de clientes y dependencias ejecutables.
- Comprueba cada icono a 32 × 32 px en fondo claro y oscuro.

```sh
node --test tests/*.test.mjs
```

La suite comprueba ambos catálogos, valida los manifiestos de Claude en modo estricto y prueba la instalación de cada plugin con ambos clientes en perfiles temporales sin red en macOS. Autorizar y leer datos reales requiere una cuenta de prueba y los endpoints habilitados.

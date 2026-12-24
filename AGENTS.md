# Codikel Plugins

Catálogo público de Codikel para Codex y Claude Code.

- Codex lee `.agents/plugins/marketplace.json` y Claude Code `.claude-plugin/marketplace.json`. Cada paquete vive en `plugins/<id>/` con sus guías e icono.
- El ID `codikel-clientes@codikel-plugins` es estable aunque el nombre visible sea «Codikel». Versión y textos coinciden en ambos manifiestos, y `mcp.json` y `.mcp.json` apuntan al mismo servidor.
- La URL tiene que ser la del origen donde vive la sesión (`app.codikel.com`): los clientes rechazan un servidor de otro origen.
- El servidor está en el repositorio de Codikel (`docs/codikel-mcp.md`). Los permisos se aplican ahí. Aquí no van credenciales, datos de clientes ni código ejecutable.
- `plugins/discord-clientes` está fuera del catálogo hasta que su servidor esté en producción.

```sh
node --test tests/*.test.mjs
```

La suite valida los catálogos y manifiestos e instala el plugin con ambos clientes en perfiles temporales sin red (macOS).

# Botman Client Marketplace

Catálogo **público** de plugins de productos de Botman para clientes, en Codex y Claude Code. El del equipo es otro repositorio, privado: `botman-marketplace`.

- Codex lee `.agents/plugins/marketplace.json` y Claude Code `.claude-plugin/marketplace.json`. Cada paquete vive en `plugins/<id>/` con sus guías e icono.
- Los ID `<producto>-clientes@botman-client-marketplace` son estables aunque el nombre visible sea el del producto. Versión y textos coinciden en ambos manifiestos, y `mcp.json` y `.mcp.json` apuntan al mismo servidor.
- La URL tiene que ser la del origen donde vive la sesión (`app.codikel.com` en Codikel): los clientes rechazan un servidor de otro origen.
- El servidor de Codikel está en su repositorio (`docs/codikel-mcp.md`).

## Qué puede entrar

1. Un servidor en producción, con OAuth del propio producto y cuentas de cliente. Cada servidor aplica sus permisos: instalar no da acceso.
2. Nada interno: ni credenciales, ni datos de clientes, ni código ejecutable, ni rutas o servicios del equipo.
3. Ningún plugin usa el servidor ni la sesión de otro.
4. Registrá el endpoint público en la prueba de todas las carpetas, incluso si el plugin todavía está fuera del catálogo.
5. Sus dos guías (`como-usar` y `setup`), su fila en el README y su entrada en `paquetes` de los dos tests.

`plugins/discord-clientes` está fuera del catálogo hasta que su servidor esté en producción.

```sh
node --test tests/*.test.mjs
```

La suite valida los catálogos y manifiestos e instala cada plugin con ambos clientes en perfiles temporales sin red (macOS).

## Formatos

[Codex](https://developers.openai.com/plugins/build/plugins) usa el manifiesto portable de [Agent Plugins](https://agent-plugins.org/specification) en `plugin.json` y `mcp.json` con `streamable-http`. Mantené el esquema 1.0.0 por compatibilidad con Codex 0.177.3. [Claude Code](https://code.claude.com/docs/en/plugins/manifest-reference) usa `.claude-plugin/plugin.json` y `.mcp.json` con `http`. Los dos catálogos apuntan al mismo directorio local por producto.

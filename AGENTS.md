# Codikel Plugins

Este catálogo distribuye Codikel Clientes para Codex y Claude Code.

- Codex descubre el paquete en `.agents/plugins/marketplace.json`. Claude Code lo descubre en `.claude-plugin/marketplace.json`. Ambos instalan `plugins/codikel-clientes/`.
- Conserva el selector `codikel-clientes@codikel-plugins`, la versión y los recursos equivalentes en ambos manifiestos. Las skills viven en el paquete y funcionan desde la instalación.
- `mcp.json` y `.mcp.json` describen el mismo servidor remoto. La API de Codikel verifica OAuth y aplica los permisos de lectura. Mantén fuera del catálogo credenciales, datos de clientes, dependencias ejecutables y recursos privados.
- El icono del paquete es el arte de marca de Codikel. Comprueba los cambios a 32 × 32 px en fondo claro y oscuro.

```sh
node --test tests/*.test.mjs
claude plugin validate --strict .
claude plugin validate --strict plugins/codikel-clientes
```

Ejecuta la prueba de instalación en perfiles temporales mediante `node --test tests/instalacion.test.mjs` en macOS con los dos clientes instalados. Comprueba el registro sin red. La autorización y una lectura real requieren una cuenta de prueba con acceso a Codikel.

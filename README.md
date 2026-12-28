# Botman · Marketplace para clientes

Conecta Codex o Claude Code con los productos de Botman que usa tu empresa. Preguntas en tus palabras y tu asistente responde con tus datos.

```
botman-client-marketplace
└─ codikel-clientes ── tu usuario de Codikel ──> tus proyectos
```

| Plugin | Para qué | Entras con |
| --- | --- | --- |
| [Codikel](#codikel) | Tickets, avance y aprobaciones de tus migraciones | Tu usuario de [Codikel](https://app.codikel.com) |

Cada plugin se instala por separado y pide el usuario de su propio producto. Instalar uno no da acceso a ningún dato.

## Agregar el marketplace

Una sola vez. No hace falta VPN.

```sh
claude plugin marketplace add Botman-AI-com/botman-client-marketplace   # Claude Code
codex plugin marketplace add Botman-AI-com/botman-client-marketplace    # Codex
```

## <img src="plugins/codikel-clientes/assets/icon.svg" width="24" height="24" alt=""> Codikel

- «Codikel, ¿cuántos tickets tenemos y de qué tipo son?»
- «Crea un ticket: el recibo sale en blanco. Usa esta captura.»
- «¿Qué puedo aprobar hoy por negocio?»

**Claude Code**

```sh
claude plugin install codikel-clientes@botman-client-marketplace
claude mcp login plugin:codikel-clientes:codikel-clientes
```

**Codex**

```sh
codex plugin add codikel-clientes@botman-client-marketplace
codex mcp login codikel-clientes
```

El último comando abre el navegador. Entras con tu usuario, eliges los proyectos y decides si el asistente puede hacer cambios o solo consultar. Después abre una sesión nueva y pregunta.

| Consultar | Cambiar |
| --- | --- |
| Cantidad y tipo de tickets | Crear tickets, con capturas o PDF |
| Detalle de cada ticket y su solución | Corregir, cerrar o reabrir |
| Avance por módulo y componente | Aprobar por tus áreas (negocio, técnica, etc.) |

Ve solo los proyectos que eliges y actúa con tu nombre y tus permisos. Antes de cada cambio te muestra una vista previa. Para cortar el acceso, cierra tu sesión en Codikel.

[Ayuda con la conexión](plugins/codikel-clientes/skills/setup/SKILL.md) · [Privacidad](https://app.codikel.com/privacidad)

## Si ya usabas `codikel-plugins`

Este marketplace lo reemplaza. Quita el anterior, sigue los pasos de arriba y vuelve a conectar.

```sh
claude plugin marketplace remove codikel-plugins
codex plugin remove codikel-clientes@codikel-plugins && codex plugin marketplace remove codikel-plugins
```

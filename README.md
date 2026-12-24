# <img src="plugins/codikel-clientes/assets/icon.svg" width="32" height="32" alt=""> Codikel

Tus migraciones en Codikel, desde Codex o Claude Code. Preguntas en tus palabras y tu asistente responde con los datos de tus proyectos.

- «Codikel, ¿cuántos tickets tenemos y de qué tipo son?»
- «Crea un ticket: el recibo sale en blanco. Usa esta captura.»
- «¿Qué puedo aprobar hoy por negocio?»

## Instalar

Necesitas tu usuario de [Codikel](https://app.codikel.com). No hace falta VPN.

**Claude Code**

```sh
claude plugin marketplace add Botman-AI-com/codikel-plugins
claude plugin install codikel-clientes@codikel-plugins
claude mcp login plugin:codikel-clientes:codikel-clientes
```

**Codex**

```sh
codex plugin marketplace add Botman-AI-com/codikel-plugins
codex plugin add codikel-clientes@codikel-plugins
codex mcp login codikel-clientes
```

El último comando abre el navegador. Entras con tu usuario, eliges los proyectos y decides si el asistente puede hacer cambios o solo consultar. Después abre una sesión nueva y pregunta.

## Qué puede hacer

| Consultar | Cambiar |
| --- | --- |
| Cantidad y tipo de tickets | Crear tickets, con capturas o PDF |
| Detalle de cada ticket y su solución | Corregir, cerrar o reabrir |
| Avance por módulo y componente | Aprobar por tus áreas (negocio, técnica, etc.) |

Ve solo los proyectos que eliges y actúa con tu nombre y tus permisos. Antes de cada cambio te muestra una vista previa. Para cortar el acceso, cierra tu sesión en Codikel.

[Ayuda con la conexión](plugins/codikel-clientes/skills/setup/SKILL.md) · [Privacidad](https://app.codikel.com/privacidad)

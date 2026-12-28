---
name: setup
description: Conecta Discord Clientes con tu cuenta de Codikel y verifica los proyectos y canales autorizados.
---

# Conecta Discord Clientes

El inicio de sesión y las consultas requieren que Codikel active el endpoint de Discord para clientes.

1. Si falta el catálogo, añade `Botman-AI-com/botman-client-marketplace` con `codex plugin marketplace add` o `claude plugin marketplace add`. Si tienes una copia local, puedes usar la ruta absoluta de su raíz. Luego ejecuta `codex plugin add discord-clientes@botman-client-marketplace` o `claude plugin install discord-clientes@botman-client-marketplace`.
2. En Codex, comprueba el registro con `codex mcp list` e inicia OAuth con `codex mcp login discord-clientes`. En Claude Code, selecciona el servidor de Discord Clientes en `/mcp` dentro de una sesión nueva o ejecuta `claude mcp login plugin:discord-clientes:discord-clientes`.
3. Pide al usuario que complete el flujo en el navegador con su cuenta de Codikel. El usuario elige una organización, marca los proyectos concretos que quiere compartir y revisa la autorización de lectura.
4. Abre una sesión nueva si todavía faltan las herramientas. Usa `discord_channels_list({})` y confirma con el usuario que reconoce sus proyectos y canales publicados.

## Recupera la conexión

- **Sesión vencida o alcance distinto.** Vuelve a autorizar el servidor incluido en el plugin y elige la organización y los proyectos correctos.
- **Proyecto o canal ausente.** Comprueba la selección en Codikel y que el canal esté publicado para ese proyecto. Una lista vacía puede ser el resultado esperado.
- **Herramientas ausentes.** Comprueba que el plugin esté habilitado en la sesión y selecciona el servidor incluido en el plugin si hay conexiones duplicadas.
- **Límite alcanzado.** Espera el tiempo indicado si la respuesta lo incluye. Reconectar o cambiar de proyecto conserva la misma cuota de usuario.

Sigue con [las consultas de ejemplo](../como-usar/SKILL.md) y [el contrato de lectura](../leer-mensajes/SKILL.md).

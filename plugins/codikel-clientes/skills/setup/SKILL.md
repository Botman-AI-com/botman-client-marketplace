---
name: setup
description: Conecta Codikel con tu usuario y resuelve problemas de acceso.
---

# Conecta Codikel

1. Verifica que esté instalado `codikel-clientes@botman-client-marketplace`. Si falta, agrega el catálogo `Botman-AI-com/botman-client-marketplace` con `codex plugin marketplace add` o `claude plugin marketplace add`, e instálalo con `codex plugin add codikel-clientes@botman-client-marketplace` o `claude plugin install codikel-clientes@botman-client-marketplace`.
2. Inicia la conexión:
   - Codex: `codex mcp login codikel-clientes`
   - Claude Code: `claude mcp login plugin:codikel-clientes:codikel-clientes`, o `/mcp` en una sesión nueva.
3. En el navegador, la persona entra con su usuario de Codikel, elige la organización, marca los proyectos concretos y decide entre **Permitir consultas y cambios** o **Solo consultas**. Nunca pidas su contraseña ni el enlace de retorno en el chat.
4. Abre una sesión nueva y comprueba el acceso con `codikel_projects`.

## Si algo falla

- **Pide volver a entrar.** La conexión dura lo que dura la sesión de Codikel que la autorizó, y vence tras 7 días sin uso. Repite el paso 2.
- **Falta un proyecto o no aparecen las herramientas para hacer cambios.** Repite el paso 2 y marca el proyecto o elige **Permitir consultas y cambios**.
- **La cuenta no pertenece a una organización.** La persona tiene que aceptar la invitación de su equipo en Codikel.
- **Límite de uso.** Espera lo que indica la respuesta antes de seguir.

Para cortar el acceso, cierra la sesión en [app.codikel.com](https://app.codikel.com). Sigue con [las consultas y los cambios](../como-usar/SKILL.md).

---
name: setup
description: Conecta Codikel Clientes por OAuth y verifica la organización y los proyectos autorizados.
---

# Conecta Codikel Clientes

El inicio de sesión y las consultas requieren que Codikel active el endpoint de migraciones para clientes.

1. Verifica que esté instalado y habilitado `codikel-clientes@codikel-plugins`. Si falta, añade el catálogo `Botman-AI-com/codikel-plugins` con `codex plugin marketplace add` o `claude plugin marketplace add`. Si trabajas desde una copia local, usa la ruta absoluta de su raíz. Instala con `codex plugin add codikel-clientes@codikel-plugins` o `claude plugin install codikel-clientes@codikel-plugins`.
2. Usa el servidor incluido en el plugin. En Codex, comprueba el registro con `codex mcp list` e inicia OAuth con `codex mcp login codikel-clientes`. En Claude Code, abre una sesión nueva y selecciona en `/mcp` el servidor `codikel-clientes` del plugin. También puedes ejecutar `claude mcp login plugin:codikel-clientes:codikel-clientes`.
3. Pide al usuario que complete el flujo en el navegador con su cuenta verificada de Codikel. El usuario elige una organización, marca los proyectos concretos que quiere compartir y revisa los permisos antes de conceder `codikel:read`. Si solicita `offline_access`, este permiso permite renovar el acceso mientras la sesión siga activa. Mantén las credenciales y el enlace de retorno dentro del flujo del cliente y de Codikel.
4. Abre una sesión nueva si el cliente aún no muestra las herramientas. Usa `codikel_projects_list` y confirma que la lista muestra los proyectos autorizados. Instalar registra el servidor. La primera lectura comprueba el alcance concedido.

## Recupera la conexión

- **Sesión vencida o cambio de alcance.** Repite OAuth en tu cliente y elige la organización y los proyectos correctos.
- **Proyecto ausente o acceso denegado.** Verifica la selección durante el consentimiento y el acceso actual a ese proyecto en Codikel.
- **Servidor o herramientas ausentes.** Revisa el catálogo, el plugin habilitado y la sesión. Si hay conexiones duplicadas, selecciona la que incluye el plugin.

Sigue con [las consultas de ejemplo](../como-usar/SKILL.md) y [el flujo de lectura](../consultar-migracion/SKILL.md).

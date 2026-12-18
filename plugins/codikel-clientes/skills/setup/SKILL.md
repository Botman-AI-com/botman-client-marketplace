---
name: setup
description: Configura Codikel Clientes, verifica su instalación y recupera el acceso de lectura por OAuth.
---

# Conecta Codikel Clientes

1. Verifica que está instalado y habilitado `codikel-clientes@codikel-plugins`. Si falta, añade el catálogo `Botman-AI-com/codikel-plugins` con `codex plugin marketplace add` o `claude plugin marketplace add`. Si trabajas desde una copia local, usa la ruta absoluta de su raíz. Instala con `codex plugin add codikel-clientes@codikel-plugins` o `claude plugin install codikel-clientes@codikel-plugins`.
2. Usa el servidor que incluye el plugin. En Codex, comprueba el registro con `codex mcp list` e inicia OAuth con `codex mcp login codikel-clientes`. En Claude Code, abre una sesión nueva y selecciona en `/mcp` el servidor `codikel-clientes` del plugin. También puedes ejecutar `claude mcp login plugin:codikel-clientes:codikel-clientes` en la terminal.
3. Pide al usuario que complete el flujo de Codikel en su navegador con su cuenta verificada. El usuario elige una organización y concede `codikel:read`. El permiso `offline_access` permite renovar el acceso mientras la sesión siga activa. Mantén las credenciales y el enlace de retorno dentro del flujo del cliente y de Codikel.
4. Abre una sesión nueva si el cliente aún no muestra las herramientas. Usa `codikel_projects_list` y confirma qué proyectos son visibles para la cuenta. La instalación confirma el registro del servidor. La primera lectura confirma el acceso.

## Recupera la conexión

- **Sesión vencida o cerrada.** Repite el inicio de sesión OAuth en tu cliente. Para cambiar de organización, cierra la conexión y vuelve a autorizar eligiendo la otra organización.
- **Acceso denegado.** Verifica la organización elegida y que tu cuenta tenga acceso al proyecto en Codikel.
- **Servidor o herramientas ausentes.** Revisa el catálogo, el plugin habilitado y la sesión. Si hay otra conexión del mismo servicio, conserva la del plugin para evitar ambigüedad.
- **Fallo de conexión.** Comprueba si puedes abrir Codikel y volver a conectar desde tu cliente.

Sigue con [las consultas de ejemplo](../como-usar/SKILL.md).

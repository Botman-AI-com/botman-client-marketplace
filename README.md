# <img src="plugins/codikel-clientes/assets/icon.svg" width="32" height="32" alt=""> Codikel Plugins

Consulta el avance de tus migraciones y las conversaciones de sus canales publicados desde Codex o Claude Code. En cada conexión eliges una organización y los proyectos que el asistente puede consultar.

| Plugin | Qué puedes consultar | Primera consulta |
| --- | --- | --- |
| <img src="plugins/codikel-clientes/assets/icon.svg" width="24" height="24" alt=""> **Codikel Clientes** | Proyectos, avance por módulo y tickets de migración. | «¿Qué proyectos activos de migración puedo consultar?» |
| <img src="plugins/discord-clientes/assets/icon.svg" width="24" height="24" alt=""> **Discord Clientes** | Mensajes recientes de canales publicados explícitamente para cada proyecto. | «¿Qué canales de Discord están publicados para mis proyectos?» |

> Puedes instalar ambos plugins. El inicio de sesión y las consultas estarán disponibles cuando Codikel active los endpoints para clientes.

## Instalar y conectar

Añade el catálogo una vez. Instala los plugins que quieras usar.

**Codex**

```sh
codex plugin marketplace add Botman-AI-com/codikel-plugins
codex plugin add codikel-clientes@codikel-plugins
codex plugin add discord-clientes@codikel-plugins
```

**Claude Code**

```sh
claude plugin marketplace add Botman-AI-com/codikel-plugins
claude plugin install codikel-clientes@codikel-plugins
claude plugin install discord-clientes@codikel-plugins
```

Cuando Codikel active el acceso, abre una sesión nueva y sigue la guía del plugin para iniciar OAuth. Inicia sesión con tu cuenta de Codikel, elige la organización, marca los proyectos concretos y revisa los permisos antes de autorizarlos. Si instalaste ambos plugins, autoriza cada conexión por separado.

- **Codikel Clientes** · [Conexión y recuperación](plugins/codikel-clientes/skills/setup/SKILL.md) · [Consultas y filtros](plugins/codikel-clientes/skills/consultar-migracion/SKILL.md)
- **Discord Clientes** · [Conexión y recuperación](plugins/discord-clientes/skills/setup/SKILL.md) · [Canales, mensajes y límites](plugins/discord-clientes/skills/leer-mensajes/SKILL.md)

## Consultar un mismo proyecto con ambos plugins

«En mi proyecto Renovación, lista los tickets abiertos que se actualizaron desde el lunes y resume los acuerdos de los últimos cinco días en su canal de seguimiento. Dime qué viene de cada fuente y si el resumen de mensajes es parcial».

El proyecto debe estar autorizado en las dos conexiones. El asistente verifica que el UUID coincida antes de combinar los resultados y usa el alias de canal devuelto para ese proyecto. Si solo una conexión lo incluye, puede responder con esa fuente e indicar qué falta. Las respuestas con mensajes se comparten con el asistente que realiza la consulta.

[Privacidad de Codikel](https://codikel.com/privacidad) · [Icono de Discord](https://github.com/simple-icons/simple-icons/blob/16.0.0/icons/discord.svg) · [CC0 de Simple Icons](https://github.com/simple-icons/simple-icons/blob/16.0.0/LICENSE.md) · [Pautas de marca de Discord](https://discord.com/branding)

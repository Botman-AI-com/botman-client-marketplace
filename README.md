# <img src="plugins/codikel-clientes/assets/icon.svg" width="32" height="32" alt=""> Codikel

Consulta tus proyectos de migración, módulos y tickets de Codikel desde Codex o Claude Code. Elige una organización al iniciar sesión. El permiso `codikel:read` permite consultar sus datos. Con `offline_access` el asistente puede renovar el acceso mientras tu sesión siga activa.

```text
Codex o Claude Code → Codikel Clientes → Proyectos, módulos y tickets de tu organización
```

## Instalar

> **Disponibilidad** · Puedes instalar el plugin. El inicio de sesión y las consultas requieren que Codikel habilite la conexión de clientes en tu entorno. Si aún no está disponible, conserva la instalación y espera la habilitación.

**Codex**

```sh
codex plugin marketplace add Botman-AI-com/codikel-plugins
codex plugin add codikel-clientes@codikel-plugins
codex mcp login codikel-clientes
```

**Claude Code**

```sh
claude plugin marketplace add Botman-AI-com/codikel-plugins
claude plugin install codikel-clientes@codikel-plugins
claude mcp login plugin:codikel-clientes:codikel-clientes
```

En Claude Code también puedes iniciar sesión desde `/mcp` en una conversación nueva. En ambos clientes, completa el inicio de sesión en Codikel con tu cuenta verificada y elige la organización que quieres consultar. Cada conexión queda asociada a la organización elegida y termina cuando cierras la sesión de Codikel que la autorizó.

El servidor admite hasta 60 solicitudes por minuto y por usuario. Comparte nombres de proyectos y módulos, progreso, identificadores, estados, gravedad y fechas. El asistente recibe las respuestas. Evita incluir información sensible en tus preguntas.

## Primera consulta

Pregunta «¿Qué proyectos de migración puedo consultar en Codikel?». Recibirás la lista de proyectos visibles para tu cuenta en la organización elegida. Puedes continuar con «¿Qué módulos y tickets abiertos tiene mi proyecto de migración?».

[Configurar o recuperar la conexión](plugins/codikel-clientes/skills/setup/SKILL.md) · [Ver más consultas](plugins/codikel-clientes/skills/como-usar/SKILL.md)

[Política de privacidad de Codikel](https://codikel.com/privacidad)

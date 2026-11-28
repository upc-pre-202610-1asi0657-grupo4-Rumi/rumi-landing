# Rumi Landing

Landing page oficial de Rumi, una plataforma de monitoreo estructural sísmico de Kuntur Labs.

## Flujo de trabajo

- `main` contiene las versiones publicadas y `develop` integra los cambios en desarrollo.
- Las ramas `feature/*` salen de `develop` y se integran por pull request hacia `develop`.
- Las ramas `release/*` salen de `develop`. Se integran en `main` y de vuelta en `develop`.
- Las ramas `hotfix/*` salen de `main` y se integran en `main` y `develop`.
- Escribe los mensajes de commit en inglés con [Conventional Commits](https://www.conventionalcommits.org/).

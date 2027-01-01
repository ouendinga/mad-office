# Bitácora

Qué se hizo, cuándo y por qué (lo más nuevo, al final).

## 2026-12-24 (noche) · Dependencias altas: lo que se arregla sin cambiar de serie

Aviso del repaso diario del NAS (`casa-aldia`): 16 altas. `npm audit fix --package-lock-only --before=2026-12-17`
(versiones de hace ≥ 7 días), solo los lockfiles:
- **backend** (lo que corre de verdad): `engine.io` 6.6.13, `ws` 8.23.3 y una dependencia más. 0 vulnerabilidades;
  141/141 pruebas.
- **frontend**: `engine.io-client` 6.6.9, `ws` 8.23.3 y 7.5.15, `http-proxy-middleware` 2.0.12 y otras menores.
  `react-scripts build` en verde.
- **Quedan, a propósito:** las de `react-scripts` 5 (`svgo` 1, `postcss` 7, `nth-check` 1, `serialize-javascript`,
  `webpack-dev-middleware`, `domutils`). Solo piden `--force`, que cambia de serie y rompe CRA; son de compilar y del
  servidor de desarrollo, no llegan a lo publicado. Se van si algún día se pasa el frontend de CRA a Vite.
- `underscore` 1.13.6 lo fija `jsonpath` (dentro de react-scripts): `overrides` a 1.13.8 (19-02-2026, parche). Build en
  verde.

## 2026-12-24 · Dependencias críticas parcheadas (aviso de casa-aldia)

- **Qué:** en `frontend/`, cross-spawn 7.0.6 → 7.1.2 y websocket-driver 0.7.5 → 0.8.3 (GHSA-7487-9gcw-9w8w) con un `overrides` en `package.json`: sockjs pide `^0.7.4` y no tiene versión que lo arrastre. Viene de webpack-dev-server (react-scripts), que por defecto usa `ws`, no sockjs: ese código ni se ejecuta; el override solo quita el aviso sin riesgo.
- **Por qué:** `casa-aldia` (NAS, 24-12) las marcó CRÍTICAS en OSV. Versiones auditadas con `auditar-dep` (más de 7 días,
  mismo autor; el único script nuevo de cross-spawn es `prepare: husky`, que no corre al instalarla como dependencia) y su
  código comparado: arreglos del escapado en Windows (cross-spawn) y del almacenamiento de fragmentos vacíos (websocket-driver).
- **Comprobado:** `npm run build` compila; sockjs y faye-websocket cargan con 0.8.3.

## 2027-01-01 · El despliegue manual ya no borra la base

- `.github/workflows/deploy.yml` hacía `docker compose down -v`, que borra los volúmenes (la base) en cada despliegue. Ahora
  `down` a secas. Lo vio la auditoría de despliegues (`sistemas/docs/despliegue-en-caliente.md`).

## 2027-01-01 — Repo público, a propósito

- Álvaro: «mad-office, público, ya lo dije». Queda escrito en el README para que nadie vuelva a proponer pasarlo a
  privado. Lo sensible (claves, base) no entra en el repo.

## 2027-01-01 · CI en cada subida, y no se publica sin ella

- `.github/workflows/ci.yml`: backend (`npm test`, 141) y e2e con la pila entera en Docker: Playwright (escenas,
  empresas, recorrido de alta y humo de la portada en móvil 360 px y escritorio, nuevo: `tests/e2e/z-humo.spec.js`) y
  `tests/puerta-y-pruebas.sh` contra una segunda pila con la puerta encendida. Claves al azar en cada ejecución.
- **Runners de GitHub (`ubuntu-24.04`), no los de casa:** el repo es público y el PR de un desconocido ejecutaría
  código en el NAS.
- El reloj de la pila de pruebas arranca en un lunes por la mañana (`CLOCK_START`).
- `deploy/publicar.sh` pasa `ci-verde` antes de hacer nada.
- `deploy.yml` (manual, sin usar) sigue como estaba: no pasa por la CI.

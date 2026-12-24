# Bitácora

Qué se hizo, cuándo y por qué (lo más nuevo, al final).

## 2026-12-24 · Dependencias críticas parcheadas (aviso de casa-aldia)

- **Qué:** en `frontend/`, cross-spawn 7.0.6 → 7.1.2 y websocket-driver 0.7.5 → 0.8.3 (GHSA-7487-9gcw-9w8w) con un `overrides` en `package.json`: sockjs pide `^0.7.4` y no tiene versión que lo arrastre. Viene de webpack-dev-server (react-scripts), que por defecto usa `ws`, no sockjs: ese código ni se ejecuta; el override solo quita el aviso sin riesgo.
- **Por qué:** `casa-aldia` (NAS, 24-12) las marcó CRÍTICAS en OSV. Versiones auditadas con `auditar-dep` (más de 7 días,
  mismo autor; el único script nuevo de cross-spawn es `prepare: husky`, que no corre al instalarla como dependencia) y su
  código comparado: arreglos del escapado en Windows (cross-spawn) y del almacenamiento de fragmentos vacíos (websocket-driver).
- **Comprobado:** `npm run build` compila; sockjs y faye-websocket cargan con 0.8.3.

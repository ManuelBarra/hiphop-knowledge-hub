# Pipeline de técnicas de hip hop

## Objetivo
Extraer, agrupar y sintetizar las técnicas de producción de un canal de YouTube (por defecto `@Verysickbeats`) para generar un manual de técnicas en Markdown y un guion para YouTube. Vive en el repo `hiphop-knowledge-hub` (la app principal está en la raíz, `..`).

## Stack
Python 3.12 con venv en `venv/`. YouTube Data API v3 y `youtube-transcript-api` para la ingesta, DeepSeek (cliente `openai`) para extraer y redactar, `sentence-transformers` (`all-MiniLM-L6-v2`, local) y scikit-learn para agrupar.

## Comandos (Windows)
- `venv\Scripts\activate`
- `pip install -r requirements.txt`
- `python src/pipeline.py`: se puede reanudar; cada fase guarda en `data/`.

## Código
`src/pipeline.py` orquesta `ingest.py` → `synthesize.py` → `assemble.py`. La configuración está en `src/config.py`.
Salidas: `data/05_output/manual_tecnicas.md` y `data/05_output/guion_youtube.txt`.

## Reglas
- Las claves (`YOUTUBE_API_KEY`, `DEEPSEEK_API_KEY`) van en `.env`: nunca leerlo, mostrarlo ni subirlo.
- Si aparece `CERTIFICATE_VERIFY_FAILED`, ya está resuelto con `pip-system-certs`.

## Estado
Código completo, pero no se ha ejecutado todavía (no existe `data/`). Crea el venv dentro de esta carpeta; `venv/`, `.env` y `data/` están en su .gitignore.

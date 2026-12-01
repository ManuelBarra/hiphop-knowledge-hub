# Pipeline de Síntesis de Técnicas de Hip Hop

Extrae, agrupa y sintetiza las técnicas de producción explicadas en un canal
de YouTube (por defecto `@Verysickbeats`), eliminando las repeticiones entre
videos, y genera:

- `data/05_output/manual_tecnicas.md` — manual estructurado por categoría
  (baterías, bajos, samples...) con enlace directo al timestamp de cada video
  de origen.
- `data/05_output/guion_youtube.txt` — guion narrativo (gancho / desarrollo /
  CTA) listo para grabar, basado en las técnicas ya sintetizadas.

## Fases

1. **Ingesta** (`src/ingest.py`): YouTube Data API para listar los videos del
   canal + `youtube-transcript-api` para descargar las transcripciones con
   timestamps.
2. **Síntesis** (`src/synthesize.py`): DeepSeek extrae "técnicas" de cada
   transcripción, un modelo de embeddings local las agrupa por similitud
   (para que "chopping de samples" y "cortar muestras" caigan en el mismo
   clúster), y DeepSeek redacta una explicación maestra por clúster.
3. **Ensamblaje** (`src/assemble.py`): genera el manual en Markdown y el
   guion de YouTube a partir de las síntesis.

(No incluye captura de fotogramas de video — se descartó por complejidad
adicional frente al valor que aportaba.)

## 1. Instalar Python

No tienes Python instalado todavía. Instálalo desde
[python.org/downloads](https://www.python.org/downloads/) (marca la casilla
"Add python.exe to PATH" durante la instalación). Verifica después:

```bash
python --version
```

## 2. Crear entorno virtual e instalar dependencias

Desde esta carpeta (`hiphop-technique-pipeline`):

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

## 3. Conseguir las claves de API

### YouTube Data API v3 (gratuita, con cuota diaria)
1. Ve a [console.cloud.google.com](https://console.cloud.google.com/).
2. Crea un proyecto nuevo (o usa uno existente).
3. En "APIs & Services" → "Library", busca "YouTube Data API v3" y actívala.
4. En "APIs & Services" → "Credentials", crea una "API key".

### DeepSeek API (tiene capa gratuita)
1. Ve a [platform.deepseek.com](https://platform.deepseek.com/).
2. Regístrate y entra en "API keys".
3. Crea una clave nueva.

## 4. Configurar el `.env`

Copia `.env.example` a `.env`:

```bash
copy .env.example .env
```

Y rellena `YOUTUBE_API_KEY` y `DEEPSEEK_API_KEY` con tus claves reales.

## 5. Ejecutar el pipeline

```bash
python src/pipeline.py
```

La primera vez descargará también el modelo de embeddings local
(`all-MiniLM-L6-v2`, ~90MB) — no necesita clave de API, se ejecuta en tu
máquina.

Cada fase guarda su progreso en `data/` (transcripciones, técnicas
extraídas, clústeres, síntesis), así que si el proceso se interrumpe puedes
volver a lanzar `python src/pipeline.py` y no repetirá el trabajo ya hecho.

## Notas

- Ya te dejé creados el entorno virtual (`venv/`), las dependencias instaladas
  y el archivo `.env` (copiado de `.env.example`, solo falta que pegues tus
  claves reales dentro).
- Si al ejecutar ves un error `SSLError` / `CERTIFICATE_VERIFY_FAILED` al
  descargar el modelo de embeddings, es por el antivirus/proxy de tu Windows
  interceptando el tráfico HTTPS. Ya está solucionado instalando
  `pip-system-certs` (incluido en `requirements.txt`), que hace que Python use
  el almacén de certificados de Windows en vez del suyo propio.

## Estructura de carpetas

```
data/
  01_transcripts/   transcripciones crudas por video (JSON, con timestamps)
  02_techniques/    técnicas extraídas por video (JSON)
  03_clusters/      técnicas agrupadas por similitud
  04_synthesis/     explicación maestra por clúster (una por técnica única)
  05_output/        manual.md y guion.txt finales
```

"""Fase 2: Motor de agrupación y síntesis.

1. extract_techniques_from_video: un LLM (DeepSeek) lee la transcripción y extrae
   "técnicas" discretas (nombre, descripción, categoría, timestamp de origen).
2. cluster_techniques: embeddings locales (sentence-transformers) + clustering
   por similitud para agrupar técnicas equivalentes contadas por autores/videos
   distintos (ej. "chopping de samples" == "cortar muestras").
3. write_master_explanation: el LLM redacta una única explicación definitiva por
   clúster, combinando los mejores detalles de cada fuente.
"""
import json
from pathlib import Path

import numpy as np
from openai import OpenAI
from sklearn.cluster import AgglomerativeClustering
from sentence_transformers import SentenceTransformer
from tqdm import tqdm

from config import (
    DEEPSEEK_API_KEY,
    DEEPSEEK_BASE_URL,
    DEEPSEEK_MODEL,
    EMBEDDING_MODEL_NAME,
    TRANSCRIPTS_DIR,
    TECHNIQUES_DIR,
    CLUSTERS_DIR,
    SYNTHESIS_DIR,
)

client = OpenAI(api_key=DEEPSEEK_API_KEY, base_url=DEEPSEEK_BASE_URL)

CHUNK_SECONDS = 180  # ventana de transcripción por llamada al LLM

EXTRACTION_PROMPT = """Eres un analista experto en producción musical de hip hop.
A continuación tienes un fragmento de la transcripción de un tutorial de YouTube,
con marcas de tiempo en segundos antes de cada línea.

Identifica cada TÉCNICA DE PRODUCCIÓN concreta que se explique en este fragmento
(ej. swing, sample chopping, sidechain compression, layering de kicks, etc.).
Ignora saludos, promoción del canal o relleno sin contenido técnico.

Para cada técnica que encuentres, devuelve un objeto con:
- "technique_name": nombre corto y normalizado de la técnica (en español)
- "category": una de ["baterías", "bajos", "samples", "mezcla", "melodía", "arreglo", "otro"]
- "description": la explicación tal como la da el autor, resumida pero fiel (2-4 frases)
- "start_time_seconds": el timestamp (número) de la línea donde empieza la explicación
- "source_quote": una cita textual corta (máx 25 palabras) del fragmento

Responde ÚNICAMENTE con un JSON: {{"techniques": [...]}}. Si no hay ninguna
técnica en el fragmento, responde {{"techniques": []}}.

FRAGMENTO:
{chunk_text}
"""

SYNTHESIS_PROMPT = """Eres un redactor técnico experto en producción de hip hop.
Tienes varias explicaciones de la MISMA técnica, dadas por distintos productores
en distintos videos. Tu trabajo es escribir UNA única explicación maestra,
definitiva, que combine los mejores detalles de cada fuente y descarte el relleno
y las repeticiones.

Nombre de la técnica: {technique_name}
Categoría: {category}

Explicaciones de origen:
{sources_block}

Devuelve ÚNICAMENTE un JSON con este formato:
{{
  "technique_name": "nombre final normalizado",
  "category": "categoría",
  "master_explanation": "explicación definitiva de 4-8 frases, en español, clara y accionable",
  "best_source_index": <índice (0-based) de la explicación de origen más completa, útil como referencia de timestamp>
}}
"""


def _call_llm_json(prompt: str) -> dict:
    resp = client.chat.completions.create(
        model=DEEPSEEK_MODEL,
        messages=[{"role": "user", "content": prompt}],
        response_format={"type": "json_object"},
        temperature=0.2,
    )
    return json.loads(resp.choices[0].message.content)


def _chunk_transcript(transcript: list[dict]) -> list[list[dict]]:
    chunks, current, current_start = [], [], 0.0
    for line in transcript:
        if current and line["start"] - current_start > CHUNK_SECONDS:
            chunks.append(current)
            current, current_start = [], line["start"]
        if not current:
            current_start = line["start"]
        current.append(line)
    if current:
        chunks.append(current)
    return chunks


def extract_techniques_from_video(video_json: dict) -> list[dict]:
    transcript = video_json["transcript"]
    techniques = []
    for chunk in _chunk_transcript(transcript):
        chunk_text = "\n".join(f"[{line['start']:.0f}s] {line['text']}" for line in chunk)
        try:
            result = _call_llm_json(EXTRACTION_PROMPT.format(chunk_text=chunk_text))
        except Exception as exc:
            print(f"  aviso: fallo extrayendo técnicas de {video_json['video_id']}: {exc}")
            continue
        for tech in result.get("techniques", []):
            tech["video_id"] = video_json["video_id"]
            tech["video_title"] = video_json["title"]
            techniques.append(tech)
    return techniques


def run_extraction() -> list[dict]:
    """Fase 2.1: recorre todas las transcripciones descargadas y extrae técnicas."""
    all_techniques = []
    for path in tqdm(sorted(TRANSCRIPTS_DIR.glob("*.json")), desc="Extrayendo técnicas"):
        out_path = TECHNIQUES_DIR / f"{path.stem}.json"
        if out_path.exists():
            all_techniques.extend(json.loads(out_path.read_text(encoding="utf-8")))
            continue
        video_json = json.loads(path.read_text(encoding="utf-8"))
        techniques = extract_techniques_from_video(video_json)
        out_path.write_text(json.dumps(techniques, ensure_ascii=False, indent=2), encoding="utf-8")
        all_techniques.extend(techniques)
    return all_techniques


def run_clustering(all_techniques: list[dict], distance_threshold: float = 0.35) -> list[list[dict]]:
    """Fase 2.2: agrupa técnicas equivalentes usando embeddings + clustering aglomerativo."""
    if not all_techniques:
        return []

    model = SentenceTransformer(EMBEDDING_MODEL_NAME)
    texts = [f"{t['technique_name']}. {t['description']}" for t in all_techniques]
    embeddings = model.encode(texts, normalize_embeddings=True, show_progress_bar=True)

    clustering = AgglomerativeClustering(
        n_clusters=None,
        distance_threshold=distance_threshold,
        metric="cosine",
        linkage="average",
    )
    labels = clustering.fit_predict(embeddings)

    clusters: dict[int, list[dict]] = {}
    for technique, label in zip(all_techniques, labels):
        clusters.setdefault(int(label), []).append(technique)

    cluster_list = list(clusters.values())
    (CLUSTERS_DIR / "clusters.json").write_text(
        json.dumps(cluster_list, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return cluster_list


def run_master_synthesis(clusters: list[list[dict]]) -> list[dict]:
    """Fase 2.3: por cada clúster, el LLM redacta la explicación maestra única."""
    syntheses = []
    for i, cluster in enumerate(tqdm(clusters, desc="Redactando síntesis maestra")):
        out_path = SYNTHESIS_DIR / f"cluster_{i:03d}.json"
        if out_path.exists():
            syntheses.append(json.loads(out_path.read_text(encoding="utf-8")))
            continue

        sources_block = "\n".join(
            f"{idx}. (video: {t['video_title']}, t={t['start_time_seconds']}s) {t['description']}"
            for idx, t in enumerate(cluster)
        )
        prompt = SYNTHESIS_PROMPT.format(
            technique_name=cluster[0]["technique_name"],
            category=cluster[0].get("category", "otro"),
            sources_block=sources_block,
        )
        try:
            result = _call_llm_json(prompt)
        except Exception as exc:
            print(f"  aviso: fallo sintetizando clúster {i}: {exc}")
            continue

        best_idx = result.get("best_source_index", 0)
        best_idx = best_idx if 0 <= best_idx < len(cluster) else 0
        best_source = cluster[best_idx]

        result["sources"] = cluster
        result["reference_video_id"] = best_source["video_id"]
        result["reference_timestamp_seconds"] = best_source["start_time_seconds"]

        out_path.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
        syntheses.append(result)
    return syntheses


def run() -> list[dict]:
    all_techniques = run_extraction()
    clusters = run_clustering(all_techniques)
    return run_master_synthesis(clusters)


if __name__ == "__main__":
    syntheses = run()
    print(f"Generadas {len(syntheses)} explicaciones maestras en {SYNTHESIS_DIR}")

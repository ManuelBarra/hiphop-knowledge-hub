"""Fase 3: Ensamblaje de formatos finales a partir de las síntesis maestras.

- build_manual: genera un manual en Markdown, estructurado por categoría
  (baterías, bajos, samples...), con cada técnica y un enlace directo al
  timestamp del video de origen (en vez de una captura de imagen).
- build_script: el LLM toma un subconjunto de técnicas curadas y les da
  estructura narrativa de guion de YouTube (gancho, desarrollo, CTA).
"""
import json

from openai import OpenAI

from config import DEEPSEEK_API_KEY, DEEPSEEK_BASE_URL, DEEPSEEK_MODEL, SYNTHESIS_DIR, OUTPUT_DIR

client = OpenAI(api_key=DEEPSEEK_API_KEY, base_url=DEEPSEEK_BASE_URL)

CATEGORY_ORDER = ["baterías", "bajos", "samples", "melodía", "arreglo", "mezcla", "otro"]

SCRIPT_PROMPT = """Eres guionista de un canal de YouTube de producción musical de hip hop.
A partir de las siguientes técnicas ya sintetizadas, escribe un guion de video
con esta estructura:

1. GANCHO (10-15 segundos): una frase que enganche viendo el problema/beneficio.
2. DESARROLLO: explica cada técnica en orden lógico, con lenguaje hablado y
   ejemplos concretos (usa las explicaciones dadas, no inventes datos nuevos).
3. LLAMADO A LA ACCIÓN: cierre pidiendo like/suscripción y sugiriendo el
   siguiente tema a aprender.

Técnicas a incluir:
{techniques_block}

Devuelve el guion completo en texto plano, listo para grabar, en español.
"""


def load_syntheses() -> list[dict]:
    syntheses = []
    for path in sorted(SYNTHESIS_DIR.glob("cluster_*.json")):
        syntheses.append(json.loads(path.read_text(encoding="utf-8")))
    return syntheses


def _youtube_link(video_id: str, seconds: float) -> str:
    return f"https://youtu.be/{video_id}?t={int(seconds)}"


def build_manual(syntheses: list[dict], filename: str = "manual_tecnicas.md") -> str:
    by_category: dict[str, list[dict]] = {}
    for s in syntheses:
        by_category.setdefault(s.get("category", "otro"), []).append(s)

    lines = ["# Manual de Técnicas de Producción de Hip Hop", ""]
    lines.append("_Síntesis generada a partir de las transcripciones del canal, "
                  "eliminando explicaciones repetidas entre videos._")
    lines.append("")

    for category in CATEGORY_ORDER:
        items = by_category.get(category)
        if not items:
            continue
        lines.append(f"## {category.capitalize()}")
        lines.append("")
        for tech in items:
            lines.append(f"### {tech['technique_name']}")
            lines.append("")
            lines.append(tech["master_explanation"])
            lines.append("")
            link = _youtube_link(tech["reference_video_id"], tech["reference_timestamp_seconds"])
            n_sources = len(tech.get("sources", []))
            lines.append(f"> Referencia en video: [{link}]({link}) · sintetizado de {n_sources} explicación(es) de origen")
            lines.append("")

    content = "\n".join(lines)
    (OUTPUT_DIR / filename).write_text(content, encoding="utf-8")
    return content


def build_script(syntheses: list[dict], category: str | None = None,
                  filename: str = "guion_youtube.txt") -> str:
    selected = [s for s in syntheses if category is None or s.get("category") == category]
    if not selected:
        raise ValueError(f"No hay técnicas sintetizadas para la categoría '{category}'")

    techniques_block = "\n\n".join(
        f"- {s['technique_name']}: {s['master_explanation']}" for s in selected
    )
    resp = client.chat.completions.create(
        model=DEEPSEEK_MODEL,
        messages=[{"role": "user", "content": SCRIPT_PROMPT.format(techniques_block=techniques_block)}],
        temperature=0.6,
    )
    script = resp.choices[0].message.content
    (OUTPUT_DIR / filename).write_text(script, encoding="utf-8")
    return script


def run():
    syntheses = load_syntheses()
    if not syntheses:
        print("No hay síntesis todavía. Ejecuta primero synthesize.py")
        return
    build_manual(syntheses)
    build_script(syntheses)
    print(f"Manual y guion generados en {OUTPUT_DIR}")


if __name__ == "__main__":
    run()

"""Orquestador: corre las 3 fases en orden.

Uso:
    python src/pipeline.py
"""
import ingest
import synthesize
import assemble
from config import CHANNEL_HANDLE


def main():
    print(f"== Fase 1: Ingesta ({CHANNEL_HANDLE}) ==")
    videos = ingest.run()
    print(f"{len(videos)} videos con transcripción disponible.")

    print("== Fase 2: Extracción + agrupación + síntesis ==")
    syntheses = synthesize.run()
    print(f"{len(syntheses)} técnicas sintetizadas (deduplicadas).")

    print("== Fase 3: Ensamblaje de manual y guion ==")
    assemble.run()


if __name__ == "__main__":
    main()

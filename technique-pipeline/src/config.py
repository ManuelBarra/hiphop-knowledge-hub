import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
TRANSCRIPTS_DIR = DATA_DIR / "01_transcripts"
TECHNIQUES_DIR = DATA_DIR / "02_techniques"
CLUSTERS_DIR = DATA_DIR / "03_clusters"
SYNTHESIS_DIR = DATA_DIR / "04_synthesis"
OUTPUT_DIR = DATA_DIR / "05_output"

for d in (TRANSCRIPTS_DIR, TECHNIQUES_DIR, CLUSTERS_DIR, SYNTHESIS_DIR, OUTPUT_DIR):
    d.mkdir(parents=True, exist_ok=True)

YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY", "")
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY", "")
DEEPSEEK_BASE_URL = os.getenv("DEEPSEEK_BASE_URL", "https://api.deepseek.com")
DEEPSEEK_MODEL = os.getenv("DEEPSEEK_MODEL", "deepseek-chat")
CHANNEL_HANDLE = os.getenv("CHANNEL_HANDLE", "@Verysickbeats")

EMBEDDING_MODEL_NAME = "all-MiniLM-L6-v2"

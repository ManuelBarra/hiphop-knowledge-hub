"""Fase 1: Ingesta - lista los videos de un canal y descarga sus transcripciones con timestamps."""
import json

from googleapiclient.discovery import build
from youtube_transcript_api import YouTubeTranscriptApi
from youtube_transcript_api._errors import TranscriptsDisabled, NoTranscriptFound
from tqdm import tqdm

from config import YOUTUBE_API_KEY, TRANSCRIPTS_DIR, CHANNEL_HANDLE


def get_channel_id(youtube, handle: str) -> str:
    handle = handle if handle.startswith("@") else f"@{handle}"
    resp = youtube.channels().list(part="id", forHandle=handle).execute()
    items = resp.get("items", [])
    if not items:
        raise ValueError(f"No se encontró ningún canal para el handle {handle}")
    return items[0]["id"]


def get_uploads_playlist_id(youtube, channel_id: str) -> str:
    resp = youtube.channels().list(part="contentDetails", id=channel_id).execute()
    return resp["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]


def list_video_ids(youtube, playlist_id: str) -> list[dict]:
    videos = []
    page_token = None
    while True:
        resp = youtube.playlistItems().list(
            part="snippet",
            playlistId=playlist_id,
            maxResults=50,
            pageToken=page_token,
        ).execute()
        for item in resp["items"]:
            snippet = item["snippet"]
            videos.append({
                "video_id": snippet["resourceId"]["videoId"],
                "title": snippet["title"],
                "published_at": snippet["publishedAt"],
            })
        page_token = resp.get("nextPageToken")
        if not page_token:
            break
    return videos


def download_transcript(video_id: str) -> list[dict] | None:
    try:
        return YouTubeTranscriptApi.get_transcript(video_id, languages=["es", "en"])
    except (TranscriptsDisabled, NoTranscriptFound):
        return None


def run(channel_handle: str = CHANNEL_HANDLE) -> list[dict]:
    """Descarga metadata + transcripciones de todos los videos del canal.

    Devuelve la lista de videos procesados y escribe un .json por video en
    TRANSCRIPTS_DIR con la transcripción cruda (texto + timestamps).
    """
    youtube = build("youtube", "v3", developerKey=YOUTUBE_API_KEY)
    channel_id = get_channel_id(youtube, channel_handle)
    playlist_id = get_uploads_playlist_id(youtube, channel_id)
    videos = list_video_ids(youtube, playlist_id)

    processed = []
    for video in tqdm(videos, desc="Descargando transcripciones"):
        out_path = TRANSCRIPTS_DIR / f"{video['video_id']}.json"
        if out_path.exists():
            processed.append(video)
            continue

        transcript = download_transcript(video["video_id"])
        if transcript is None:
            continue

        payload = {**video, "transcript": transcript}
        out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
        processed.append(video)

    return processed


if __name__ == "__main__":
    result = run()
    print(f"Procesados {len(result)} videos. Transcripciones en {TRANSCRIPTS_DIR}")

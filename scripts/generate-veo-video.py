import os

import sys

import time

from pathlib import Path

from google import genai

from google.genai import types

OUTPUT_DIR = Path("assets/raw/videos")

def main() -> None:

    if len(sys.argv) < 3:

        print('Usage: python3 scripts/generate-veo-video.py <name> "<prompt>"')

        sys.exit(1)

    clip_name = sys.argv[1].removesuffix(".mp4")

    prompt = sys.argv[2]

    project = os.environ.get("GOOGLE_CLOUD_PROJECT")

    location = os.environ.get("GOOGLE_CLOUD_LOCATION", "us-central1")

    model = os.environ.get("VEO_MODEL", "veo-3.1-fast-generate-001")

    if not project:

        print("Missing GOOGLE_CLOUD_PROJECT environment variable.")

        sys.exit(1)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    out_path = OUTPUT_DIR / f"{clip_name}.mp4"

    client = genai.Client(

        vertexai=True,

        project=project,

        location=location,

    )

    operation = client.models.generate_videos(

        model=model,

        prompt=prompt,

        config=types.GenerateVideosConfig(

            aspect_ratio="16:9",

            duration_seconds=6,

            resolution="1080p",

            number_of_videos=1,

        ),

    )

    while not operation.done:

        print("Waiting for Veo...")

        time.sleep(10)

        operation = client.operations.get(operation)

    if operation.error:

        print(f"Generation failed: {operation.error}")

        sys.exit(1)

    generated = operation.response.generated_videos[0]

    video_bytes = generated.video.video_bytes

    if not video_bytes:

        client.files.download(file=generated.video)

        generated.video.save(str(out_path))

    else:

        out_path.write_bytes(video_bytes)

    print(f"Saved: {out_path}")

if __name__ == "__main__":

    main()

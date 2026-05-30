from __future__ import annotations

from pathlib import Path

import soundfile as sf
from supertonic import TTS


ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = ROOT / "public" / "supertone-narration.wav"
TEXT_CANDIDATES = [
    "부모님 부산 여행 에이전트가 축제와 주변 정보를 모아 십 초 데모 영상으로 안내합니다. 지금 음성과 화면 싱크를 확인합니다.",
    "부모님 부산 여행 에이전트가 축제와 주변 정보를 모아 십 초 데모 영상으로 안내합니다. 로컬 티티에스 음성을 리모션 영상에 합성합니다.",
]
TARGET_MIN_SEC = 9.0
TARGET_MAX_SEC = 10.0
TARGET_SEC = 9.8


def main() -> None:
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    tts = TTS(auto_download=True)
    style = tts.get_voice_style(voice_name="M1")

    best = None
    for text in TEXT_CANDIDATES:
        wav, duration = tts.synthesize(
            text=text,
            lang="ko",
            voice_style=style,
            total_steps=5,
            speed=1.1,
        )
        duration_sec = float(duration[0])
        candidate = (wav, duration_sec, text)
        if best is None or abs(duration_sec - TARGET_SEC) < abs(best[1] - TARGET_SEC):
            best = candidate
        if TARGET_MIN_SEC <= duration_sec <= TARGET_MAX_SEC:
            best = candidate
            break

    if best is None:
        raise RuntimeError("SuperTonic did not return audio")

    wav, duration_sec, text = best
    peak = abs(wav).max()
    if peak > 0:
        wav = wav / peak * 0.9

    sf.write(OUT_PATH, wav.squeeze(), 44100)
    print(f"generated={OUT_PATH}")
    print(f"duration={duration_sec:.3f}")
    print(f"text={text}")


if __name__ == "__main__":
    main()

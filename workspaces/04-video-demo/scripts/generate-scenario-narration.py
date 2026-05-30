from __future__ import annotations

from pathlib import Path

import soundfile as sf
from supertonic import TTS


ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = ROOT / "public" / "scenario-narration.wav"
TEXT = (
    "먼저 로컬호스트의 가족 여행 앱을 엽니다. "
    "실시간 축제 데이터가 표시되고, 검색창에 바다를 입력해 후보를 좁힙니다. "
    "부산바다축제 카드를 선택하면 오른쪽 미리보기가 바뀌고 상세 페이지로 이동합니다. "
    "상세 화면에서는 장소와 교통, 연락처를 확인합니다. "
    "이어서 관광지 탭과 숙소 탭을 전환하며 주변 정보를 순서대로 보여줍니다."
)


def main() -> None:
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    tts = TTS(auto_download=True)
    style = tts.get_voice_style(voice_name="M1")
    wav, duration = tts.synthesize(
        text=TEXT,
        lang="ko",
        voice_style=style,
        total_steps=5,
        speed=1.18,
    )
    peak = abs(wav).max()
    if peak > 0:
        wav = wav / peak * 0.9
    sf.write(OUT_PATH, wav.squeeze(), 44100)
    print(f"generated={OUT_PATH}")
    print(f"duration={float(duration[0]):.3f}")


if __name__ == "__main__":
    main()

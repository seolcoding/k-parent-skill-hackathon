from __future__ import annotations

import subprocess
from pathlib import Path

import soundfile as sf
from supertonic import TTS


ROOT = Path(__file__).resolve().parents[1]
PUBLIC_DIR = ROOT / "public"
TMP_DIR = ROOT / "out" / "final-audio-segments"
OUT_PATH = PUBLIC_DIR / "final-scenario-narration.wav"
SEGMENT_SEC = 15
SEGMENTS = [
    "로컬호스트에서 가족여행 길잡이 앱을 엽니다. 공공데이터에서 수집한 부산 축제 목록이 먼저 표시되고, 사용자는 전체 후보 수와 데이터 상태를 확인합니다.",
    "검색창에 바다를 입력하면 바다와 해변 중심의 축제만 남습니다. 부모님과 걷기 좋은 일정인지 빠르게 좁혀 보는 첫 단계입니다.",
    "이번에는 해운대를 검색해 지역 중심으로 후보를 비교합니다. 같은 데이터 구조 안에서 장소, 설명, 이용 조건이 함께 정리됩니다.",
    "다시 바다 후보로 돌아와 첫 번째 카드를 선택합니다. 오른쪽 미리보기에는 가족에게 공유하기 좋은 핵심 설명과 상세 페이지 이동 경로가 표시됩니다.",
    "상세 화면에서는 축제 이미지와 장소, 운영 정보, 시간, 요금, 교통, 연락처를 한 화면에서 확인합니다. 단순 목록이 실제 활용 화면으로 이어지는 부분입니다.",
    "맛집 탭은 축제 전후 부모님과 편하게 식사할 수 있는 후보를 붙입니다. 아직 외부 API가 비어 있어도 같은 화면 구조로 확장됩니다.",
    "관광지 탭은 축제 주변의 산책 코스와 명소를 연결합니다. 한 곳만 고르는 것이 아니라 반나절 일정으로 넓히는 흐름입니다.",
    "체험 탭은 공연, 전시, 사진 촬영처럼 가족이 함께하기 쉬운 활동을 보여줍니다. 이동 부담이 적은 선택지를 우선 검토할 수 있습니다.",
    "숙소 탭은 축제 장소까지 이동이 단순한 숙박 후보 기준을 제공합니다. 예약 전 확인해야 할 접근성 정보를 같은 맥락에서 봅니다.",
    "목록으로 돌아와 역사 키워드로 다른 성격의 여행지를 찾습니다. 검색어만 바꾸어도 축제 후보와 추천 맥락이 즉시 다시 구성됩니다.",
    "두 번째 축제 상세 화면에서도 동일한 정보 구조가 유지됩니다. 사용자는 새 여행지에서도 장소, 운영, 교통, 주변 정보를 같은 방식으로 읽습니다.",
    "마지막으로 전체 목록으로 돌아와 조회 흐름을 마무리합니다. 데이터 수집 모듈과 프론트엔드가 연결되어 검색, 비교, 상세 활용까지 하나의 데모로 동작합니다.",
]


def run(command: list[str]) -> None:
    subprocess.run(command, check=True, cwd=ROOT)


def ffprobe_duration(path: Path) -> float:
    output = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    )
    return float(output.strip())


def atempo_filter(factor: float) -> str:
    parts: list[str] = []
    remaining = factor
    while remaining > 2.0:
        parts.append("atempo=2.0")
        remaining /= 2.0
    while remaining < 0.5:
        parts.append("atempo=0.5")
        remaining /= 0.5
    parts.append(f"atempo={remaining:.6f}")
    return ",".join(parts)


def main() -> None:
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    TMP_DIR.mkdir(parents=True, exist_ok=True)

    tts = TTS(auto_download=True)
    style = tts.get_voice_style(voice_name="M1")
    processed: list[Path] = []

    for index, text in enumerate(SEGMENTS, start=1):
        raw_path = TMP_DIR / f"{index:02d}-raw.wav"
        segment_path = TMP_DIR / f"{index:02d}.wav"
        wav, _duration = tts.synthesize(
            text=text,
            lang="ko",
            voice_style=style,
            total_steps=5,
            speed=1.12,
        )
        peak = abs(wav).max()
        if peak > 0:
            wav = wav / peak * 0.9
        sf.write(raw_path, wav.squeeze(), 44100)

        duration = ffprobe_duration(raw_path)
        filter_chain = "apad"
        if duration > SEGMENT_SEC - 0.15:
            filter_chain = f"{atempo_filter(duration / (SEGMENT_SEC - 0.25))},apad"

        run(
            [
                "ffmpeg",
                "-y",
                "-i",
                str(raw_path),
                "-af",
                f"{filter_chain},atrim=0:{SEGMENT_SEC},asetpts=N/SR/TB",
                "-ar",
                "48000",
                "-ac",
                "2",
                str(segment_path),
            ]
        )
        processed.append(segment_path)

    concat_path = TMP_DIR / "concat.txt"
    concat_path.write_text(
        "".join(f"file '{path.name}'\n" for path in processed),
        encoding="utf-8",
    )
    run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat_path),
            "-af",
            "atrim=0:180,asetpts=N/SR/TB",
            "-ar",
            "48000",
            "-ac",
            "2",
            str(OUT_PATH),
        ]
    )

    print(f"generated={OUT_PATH}")
    print(f"duration={ffprobe_duration(OUT_PATH):.3f}")


if __name__ == "__main__":
    main()

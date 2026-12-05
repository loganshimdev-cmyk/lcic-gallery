# lcic-gallery scripts

## 갤러리 사진 (`gallery-resize.py`)

2026-12-05 부터 `gallery.html` 사진은 **이 저장소의 `media/gallery/`** 에 있다(웹 크기, 긴 쪽 2000px).
예전에는 시드니 공유 Supabase(`rzsmcysgijeshiiuyqjn`)의 `lcic-gallery` 보관함에 있었고,
서버 키를 코드에 적은 업로드 스크립트 3개(`upload-*.mjs`)로 올렸다. 그 키가 공개 저장소로 새어
스크립트를 지우고 사진을 사이트로 옮겼다. **이제 사진을 넣는 데 키·DB 가 필요 없다.**

```bash
pip install pillow
python scripts/gallery-resize.py "<원본 폴더>" "LCIC Dormitory" Dormitory
# → media/gallery/photos·thumbs 에 넣고, gallery.html photos 목록에 붙일 줄을 출력
```

원본(큰 사진)은 드라이브 `1_업무_LCIC/주요업무/09_홍보·영상·팸투어·세미나/캠퍼스-갤러리-원본사진-2026-12-05/` 에 둔다.
저장소에는 웹 크기만 넣는다(공개 저장소라 위치 정보가 빠진 판만).

lcic-campus.com 의 다른 자료(공지·FAQ·신청)는 싱가포르 Supabase(`cedienlogevuhgqmcgph` / lcic-cels)를 쓴다.

`generate-student-index.mjs`, `apply-labels.mjs` 는 지워진 lcic-portal 의 학생 사진 목록용 옛 도구다(지금 쓰는 곳 없음).

---

## 오리엔테이션 덱 (`orientation-*.py`)

`lcic-campus.com/orientation*/` 슬라이드 덱을 만들고 유지하는 파이썬 스크립트.
Supabase와 무관하며 `pip install pillow fonttools brotli` 만 있으면 된다.

**에셋 폴더는 여섯 덱이 공유한다.** `orientation/assets/` 를 원본·백석대본
(`orientation2`)·외박금지본(`orientation3`)·동의대본(`orientation-oct`)·
단국대본(`orientation-dankook`) 이 함께 쓰고, 8월본(`orientation-aug`, `aug2`)만
자기 `orientation-aug/assets/` 를 쓴다. 그래서 에셋을 손대면 다섯 덱이 한꺼번에
영향을 받는다.

| 파일 | 기능 |
|---|---|
| `orientation-build-dankook.py` | 원본 덱 → 2027년 1월 단국대본 생성 (다음 기수 변형본의 본보기) |
| `orientation-optimize-assets.py` | 공유 사진·로고 축소 (145MB → 13MB) |
| `orientation-subset-fonts.py` | Pretendard·Fraunces 서브셋 (6.9MB → 0.6MB) |
| `orientation-patch-lazy.py` | 영상 `preload="none"` + 배경/이미지 지연 로딩 |
| `orientation-build-offline.py` | 인터넷 없이 열리는 **단일 HTML** 로 묶기 (사진·폰트 base64 내장) |

```bash
python scripts/orientation-optimize-assets.py            # 미리보기
python scripts/orientation-optimize-assets.py --apply    # 적용
python scripts/orientation-subset-fonts.py --apply
python scripts/orientation-patch-lazy.py                 # 멱등, 바로 적용
python scripts/orientation-build-dankook.py
python scripts/orientation-build-offline.py orientation-dankook \
       --out "~/Downloads/LCIC-오리엔테이션-오프라인/LCIC-오리엔테이션-2027년1월.html" \
       --title "LCIC 신입생 오리엔테이션 · 2027년 1월"
```

### 알아둘 것

- **덱 문구를 고쳤으면 `orientation-subset-fonts.py` 를 다시 돌린다.**
  폰트에 없는 글자는 시스템 한글 폰트로 대체되어 글꼴만 달라진다(깨지지는 않는다).
- 사진·폰트 스크립트는 작업 폴더가 아니라 **git 의 최적화 직전 커밋
  (`abcdde8`) 에 있는 원본**에서 작업한다. 몇 번을 돌려도 결과가 같고, 이미 줄인
  파일을 또 줄여 화질을 깎는 일이 없다. 두 스크립트의 `BASE_COMMIT` 상수가 그것.
- 로고는 투명도 때문에 **PNG 로 둔다.** JPEG 로 바꾸면 배경이 흰색으로 박힌다.
- 영상 2개(홍보 54MB + 센터장 인사말 58MB)는 줄이지 않았다. `preload="none"` 이라
  재생 버튼을 눌러야 받는다.
- 측정값(2026-10-19): 첫 화면 262MB·92초 → **1.0MB·2.4초**, 32쪽 전부 봐도 13.9MB.
- 오프라인본은 영상을 빼고 만든다(18.7MB). mp4 2개는 같은 드라이브 폴더에
  따로 올려서 쓰고, 덱의 영상 자리에는 "같은 폴더의 mp4 를 열어 보세요" 안내가 뜬다.

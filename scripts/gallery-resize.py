# 갤러리에 사진 넣기 — 원본 사진을 웹 크기로 줄여 media/gallery 에 넣고, gallery.html 에 붙일 줄을 출력한다.
# 키·DB 가 필요 없다(2026-12-05 부터 갤러리 사진은 이 저장소 안에 있다).
#
# 사용: python scripts/gallery-resize.py <원본 폴더> "<분류 폴더 이름>" "<분류>"
#   예: python scripts/gallery-resize.py "D:/사진/새 기숙사" "LCIC Dormitory" Dormitory
# 결과:
#   media/gallery/photos/<분류 폴더 이름>/<파일>  긴 쪽 2000px, JPEG 82, 위치 정보(EXIF) 없음, 자르지 않음
#   media/gallery/thumbs/<분류 폴더 이름>/<파일>  긴 쪽 400px
# 출력된 {cat:...} 줄을 gallery.html 의 photos 목록에 붙여 넣고 커밋한다.
# 원본은 드라이브(09_홍보·영상·팸투어·세미나/캠퍼스-갤러리-원본사진-2026-12-05)에 같이 보관한다.
import os
import sys
from PIL import Image, ImageOps

PHOTO_SIDE, THUMB_SIDE = 2000, 400
EXTS = (".jpg", ".jpeg", ".png")


def save(im, dest, side, quality):
    w, h = im.size
    scale = min(1.0, side / max(w, h))
    if scale < 1.0:
        im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if dest.lower().endswith(".png"):
        im.save(dest, "PNG", optimize=True)
    else:
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        im.save(dest, "JPEG", quality=quality, optimize=True, progressive=True)


def main():
    if len(sys.argv) != 4:
        print(__doc__ or "사용: python scripts/gallery-resize.py <원본 폴더> <분류 폴더 이름> <분류>")
        sys.exit(1)
    src_dir, folder, cat = sys.argv[1], sys.argv[2], sys.argv[3]
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "media", "gallery")
    names = sorted(n for n in os.listdir(src_dir) if n.lower().endswith(EXTS))
    if not names:
        print("사진이 없습니다:", src_dir)
        sys.exit(1)
    for n in names:
        im = ImageOps.exif_transpose(Image.open(os.path.join(src_dir, n)))  # 휴대폰 회전 정보 적용
        save(im, os.path.join(root, "photos", folder, n), PHOTO_SIDE, 82)
        save(im, os.path.join(root, "thumbs", folder, n), THUMB_SIDE, 80)
        label = os.path.splitext(n)[0]
        print('  {cat:"%s",name:"%s",src:"%s/%s"},' % (cat, label, folder, n))
    print("넣은 사진:", len(names))


if __name__ == "__main__":
    main()

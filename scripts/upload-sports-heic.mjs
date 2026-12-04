import sharp from "sharp";
import { createClient } from "@supabase/supabase-js";
import { readdir, readFile } from "fs/promises";
import { join, extname } from "path";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

const SUPABASE_URL = "https://rzsmcysgijeshiiuyqjn.supabase.co";
// 서버 키는 저장소에 두지 않는다(공개 저장소 — 2026-12-04 보안 점검에서 키가 웹에서도 받아지는 것을 확인).
// 쓸 때만 환경변수로 넣는다:  SYDNEY_SERVICE_ROLE_KEY=... node scripts/upload-sports-heic.mjs
const SERVICE_ROLE_KEY = process.env.SYDNEY_SERVICE_ROLE_KEY;
if (!SERVICE_ROLE_KEY) {
  console.error("SYDNEY_SERVICE_ROLE_KEY 환경변수가 필요합니다.");
  process.exit(1);
}

const BUCKET = "lcic-gallery";
const STORAGE_PREFIX = "photos/Students_2026-02/Sports_Day";
const THUMB_PREFIX = "thumbs/Students_2026-02/Sports_Day";

const SRC_DIR =
  "H:/공유 드라이브/MARKETING TEAM/KOREA/International Marketing Asian Division I_Team Korea/LCIC Student Photo/2026/2. Feb 2026/Students Photo _ February 2026/3. LCIC ACTIVITY/sports";

const FAILED_FILES = [
  "IMG_2579.jpg", "IMG_2581.jpg", "IMG_2582.jpg", "IMG_2583.jpg",
  "IMG_2584.jpg", "IMG_2585.jpg", "IMG_2586.jpg", "IMG_2587.jpg",
  "IMG_2588.jpg", "IMG_2589.jpg",
];

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

async function convertAndUpload(filePath, name, index, total) {
  const photoKey = `${STORAGE_PREFIX}/${name}`;
  const thumbKey = `${THUMB_PREFIX}/${name}`;

  try {
    // Use ffmpeg to decode (handles HEIC disguised as jpg)
    const { stdout } = await execFileAsync(
      "ffmpeg",
      ["-i", filePath, "-frames:v", "1", "-f", "image2pipe", "-vcodec", "mjpeg", "-q:v", "2", "-"],
      { encoding: "buffer", maxBuffer: 50 * 1024 * 1024 }
    );

    const photoBuf = await sharp(stdout, { failOn: "none" })
      .rotate()
      .resize({ width: 1920, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();

    const thumbBuf = await sharp(stdout, { failOn: "none" })
      .rotate()
      .resize({ width: 480, withoutEnlargement: true })
      .jpeg({ quality: 70, mozjpeg: true })
      .toBuffer();

    const { error: e1 } = await supabase.storage.from(BUCKET).upload(photoKey, photoBuf, { contentType: "image/jpeg", upsert: true });
    if (e1) throw e1;
    const { error: e2 } = await supabase.storage.from(BUCKET).upload(thumbKey, thumbBuf, { contentType: "image/jpeg", upsert: true });
    if (e2) throw e2;

    console.log(`[${index + 1}/${total}] ✓ ${name} (${(photoBuf.length / 1024 / 1024).toFixed(1)}MB)`);
    return { success: true };
  } catch (err) {
    console.error(`[${index + 1}/${total}] ✗ ${name}: ${err.message}`);
    return { success: false };
  }
}

async function main() {
  for (let i = 0; i < FAILED_FILES.length; i++) {
    const name = FAILED_FILES[i];
    await convertAndUpload(join(SRC_DIR, name), name, i, FAILED_FILES.length);
  }
}

main().catch(console.error);

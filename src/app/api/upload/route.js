// مسیر: src/app/api/upload/route.js

import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { requireAdmin } from '@/lib/adminAuth';

const UPLOAD_DIR = path.join(process.cwd(), 'uploads');

// حداکثر حجم: تصاویر ۵۰ مگابایت، ویدیو ۲۰۰ مگابایت (ویدیو روی سرور فشرده می‌شود)
const MAX_IMAGE_SIZE = 50 * 1024 * 1024;
const MAX_VIDEO_SIZE = 200 * 1024 * 1024;

// ALLOWED types
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];
const ALLOWED_EXCEL_TYPES = [
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel.sheet.macroEnabled.12'
];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.mp4', '.webm', '.mov', '.xls', '.xlsx'];
const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov'];

// تنظیمات فشرده‌سازی ویدیو (ffmpeg)
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';
const FFMPEG_TIMEOUT_MS = 15 * 60 * 1000; // ۱۵ دقیقه
const VIDEO_MAX_WIDTH = 1280;             // عرض حداکثر خروجی
const VIDEO_CRF = '27';                   // کیفیت/حجم (بالاتر = حجم کمتر)
let ffmpegAvailable;                      // کش نتیجه‌ی بررسی وجود ffmpeg

// مطمئن می‌شویم پوشه uploads وجود دارد
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

function isVideoFile(file) {
  return VIDEO_EXTENSIONS.includes(path.extname(file.name).toLowerCase()) ||
    ALLOWED_VIDEO_TYPES.includes(file.type);
}

function isValidFileType(file) {
  const ext = path.extname(file.name).toLowerCase();
  const mimeType = file.type;

  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return false;
  }

  return ALLOWED_IMAGE_TYPES.includes(mimeType) ||
         ALLOWED_VIDEO_TYPES.includes(mimeType) ||
         ALLOWED_EXCEL_TYPES.includes(mimeType);
}

function runFfmpeg(args, timeoutMs = FFMPEG_TIMEOUT_MS) {
  return new Promise((resolve, reject) => {
    let proc;
    try {
      proc = spawn(FFMPEG, args, { windowsHide: true });
    } catch (e) {
      return reject(e);
    }

    let stderr = '';
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) { settled = true; proc.kill('SIGKILL'); reject(new Error('ffmpeg timeout')); }
    }, timeoutMs);

    proc.on('error', (e) => {
      if (!settled) { settled = true; clearTimeout(timer); reject(e); }
    });
    proc.stderr?.on('data', (d) => { stderr += d; });
    proc.on('close', (code) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        if (code === 0) resolve();
        else reject(new Error(`ffmpeg exit ${code}: ${stderr.slice(-500)}`));
      }
    });
  });
}

async function checkFfmpeg() {
  if (ffmpegAvailable !== undefined) return ffmpegAvailable;
  try {
    await runFfmpeg(['-version'], 10000);
    ffmpegAvailable = true;
  } catch {
    ffmpegAvailable = false;
    if (process.env.NODE_ENV === 'development') {
      console.warn('[upload] ffmpeg not available — videos stored without compression');
    }
  }
  return ffmpegAvailable;
}

// فشرده‌سازی ویدیو: H.264 MP4 با faststart + ساخت پوستر (فریم اول)
// خروجی: { filename, posterFilename, size, originalSize } یا null در صورت نبود ffmpeg/خطا
async function compressVideo(originalPath) {
  if (!(await checkFfmpeg())) return null;

  const originalSize = (await fs.promises.stat(originalPath)).size;
  const dir = path.dirname(originalPath);
  const base = path.basename(originalPath, path.extname(originalPath));
  const tmpOut = path.join(dir, `${base}.tmp.mp4`);
  const finalPath = path.join(dir, `${base}.mp4`);

  try {
    await runFfmpeg([
      '-y',
      '-i', originalPath,
      '-c:v', 'libx264',
      '-crf', VIDEO_CRF,
      '-preset', 'veryfast',
      '-vf', 'scale=min(1280\\,iw):-2',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '96k',
      '-map_metadata', '-1',
      '-movflags', '+faststart',
      tmpOut,
    ]);

    const newSize = (await fs.promises.stat(tmpOut)).size;
    let keptPath = originalPath;

    if (newSize > 0 && newSize < originalSize && originalPath !== finalPath) {
      await fs.promises.rename(tmpOut, finalPath);
      await fs.promises.unlink(originalPath).catch(() => {});
      keptPath = finalPath;
    } else {
      // فشرده‌سازی سود نداشت؛ فایل اصلی دست‌نخورده باقی می‌ماند
      await fs.promises.unlink(tmpOut).catch(() => {});
    }

    const keptName = path.basename(keptPath);
    const posterFilename = `${keptName}.poster.jpg`;
    try {
      await runFfmpeg([
        '-y',
        '-ss', '0',
        '-i', keptPath,
        '-frames:v', '1',
        '-vf', 'scale=720:-2',
        '-q:v', '4',
        path.join(dir, posterFilename),
      ], 60000);
    } catch {
      return { filename: keptName, posterFilename: null, size: (await fs.promises.stat(keptPath)).size, originalSize };
    }

    return {
      filename: keptName,
      posterFilename: fs.existsSync(path.join(dir, posterFilename)) ? posterFilename : null,
      size: (await fs.promises.stat(keptPath)).size,
      originalSize,
    };
  } catch (e) {
    // هر خطایی → فایل اصلی دست‌نخورده باقی می‌ماند
    await fs.promises.unlink(tmpOut).catch(() => {});
    if (process.env.NODE_ENV === 'development') {
      console.warn('[upload] video compression skipped:', e.message);
    }
    return null;
  }
}

// ساخت پوستر برای ویدیوهای قدیمی (بار اول که درخواست شد)
async function ensurePoster(filepath) {
  if (!(await checkFfmpeg())) return false;
  const dir = path.dirname(filepath);
  const base = path.basename(filepath, path.extname(filepath));
  const posterFilename = `${base}${path.extname(filepath)}.poster.jpg`;
  const posterPath = path.join(dir, posterFilename);
  if (fs.existsSync(posterPath)) return true;

  const tmp = path.join(dir, `${posterFilename}.tmp.jpg`);
  try {
    await runFfmpeg([
      '-y', '-ss', '0', '-i', filepath,
      '-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '4', tmp,
    ], 60000);
    await fs.promises.rename(tmp, posterPath);
    return true;
  } catch {
    await fs.promises.unlink(tmp).catch(() => {});
    return false;
  }
}

export async function POST(request) {
  try {
    const auth = await requireAdmin(request, 'uploads:write');
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Validate file type
    if (!isValidFileType(file)) {
      return NextResponse.json({
        error: 'Invalid file type. Only images, videos, and Excel files are allowed.'
      }, { status: 400 });
    }

    // Validate file size
    const isVideo = isVideoFile(file);
    const maxSize = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;
    if (file.size > maxSize) {
      return NextResponse.json({
        error: `File size exceeds maximum allowed size of ${maxSize / 1024 / 1024}MB`
      }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename to prevent path traversal
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/\.\./g, '');
    const filename = `${Date.now()}-${sanitizedName}`;
    const filepath = path.join(UPLOAD_DIR, filename);

    await writeFile(filepath, buffer);

    let servedName = filename;
    let posterUrl = null;
    let size = buffer.length;
    let originalSize = buffer.length;
    let compressed = false;

    // فشرده‌سازی ویدیو + ساخت پوستر (در صورت وجود ffmpeg)
    if (isVideo) {
      const result = await compressVideo(filepath);
      if (result) {
        servedName = result.filename;
        posterUrl = result.posterFilename
          ? `/api/upload?file=${encodeURIComponent(result.posterFilename)}`
          : null;
        size = result.size;
        originalSize = result.originalSize;
        compressed = size < originalSize;
      }
    }

    // URL دسترسی از طریق همین route با GET
    const fileUrl = `/api/upload?file=${encodeURIComponent(servedName)}`;

    return NextResponse.json({
      success: true,
      url: fileUrl,
      poster: posterUrl,
      size,
      originalSize,
      compressed,
    });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error("API Upload Error:", error);
    }
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const filename = searchParams.get('file');

    if (!filename) {
      return NextResponse.json({ error: 'No file specified' }, { status: 400 });
    }

    const filepath = path.join(UPLOAD_DIR, filename);

    // جلوگیری از path traversal: مسیر نهایی باید داخل پوشه uploads بماند
    if (!path.resolve(filepath).startsWith(path.resolve(UPLOAD_DIR) + path.sep)) {
      return NextResponse.json({ error: 'Invalid file path' }, { status: 400 });
    }

    // پوستر ویدیو: /api/upload?file=x.mp4&poster=1
    if (searchParams.get('poster') === '1') {
      const posterPath = `${filepath}.poster.jpg`;
      let exists = fs.existsSync(posterPath);
      if (!exists && VIDEO_EXTENSIONS.includes(path.extname(filename).toLowerCase()) && fs.existsSync(filepath)) {
        exists = await ensurePoster(filepath);
      }
      if (!exists || !fs.existsSync(posterPath)) {
        return NextResponse.json({ error: 'Poster not found' }, { status: 404 });
      }
      return new Response(fs.createReadStream(posterPath), {
        headers: {
          'Content-Type': 'image/jpeg',
          'Cache-Control': 'public, max-age=31536000, immutable'
        },
      });
    }

    if (!fs.existsSync(filepath)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    const ext = path.extname(filename).toLowerCase();

    const contentTypes = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp',
      '.mp4': 'video/mp4',
      '.webm': 'video/webm',
      '.mov': 'video/quicktime',
      '.xls': 'application/vnd.ms-excel',
      '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    };
    const contentType = contentTypes[ext] || 'application/octet-stream';

    const stat = await fs.promises.stat(filepath);
    const baseHeaders = {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=31536000, immutable'
    };

    // پشتیبانی از Range برای پخش ویدیو (seek) و سازگاری با Safari/iOS
    const range = request.headers.get('range');
    if (range) {
      const match = /bytes=(\d*)-(\d*)/.exec(range);
      if (match) {
        let start = match[1] ? parseInt(match[1], 10) : 0;
        let end = match[2] ? parseInt(match[2], 10) : stat.size - 1;

        if (Number.isNaN(start) || start < 0) start = 0;
        if (Number.isNaN(end) || end >= stat.size) end = stat.size - 1;

        if (start > end || start >= stat.size) {
          return new Response(null, {
            status: 416,
            headers: { 'Content-Range': `bytes */${stat.size}` }
          });
        }

        const fileStream = fs.createReadStream(filepath, { start, end });
        return new Response(fileStream, {
          status: 206,
          headers: {
            ...baseHeaders,
            'Content-Range': `bytes ${start}-${end}/${stat.size}`,
            'Content-Length': String(end - start + 1),
          },
        });
      }
    }

    const fileStream = fs.createReadStream(filepath);
    return new Response(fileStream, {
      headers: {
        ...baseHeaders,
        'Content-Length': String(stat.size),
      },
    });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error("API GET File Error:", error);
    }
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }
}

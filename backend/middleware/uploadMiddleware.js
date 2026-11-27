import fs from 'fs';
import path from 'path';
import multer from 'multer';

const uploadDir = path.resolve(process.cwd(), 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.png';
    const safePrefix = req.user?._id ? req.user._id.toString() : 'asset';
    cb(null, `${safePrefix}-${Date.now()}${ext}`);
  },
});

function imageFilter(_req, file, cb) {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowed.includes(file.mimetype)) {
    const err = new Error('Only JPEG, PNG, WEBP, or GIF images are permitted.');
    err.statusCode = 400;
    return cb(err, false);
  }
  return cb(null, true);
}

export const uploadImage = multer({
  storage,
  fileFilter: imageFilter,
  limits: {
    fileSize: 3 * 1024 * 1024,
  },
});

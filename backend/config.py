
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")

MAX_FILE_SIZE = 8 * 1024 * 1024  # 8 MB

ALLOWED_EXTENSIONS = {
    "jpg",
    "jpeg",
    "png",
    "webp",
    "bmp",
    "gif"
}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

from PIL import Image
import numpy as np


def preprocess_image(image_path: str, target_size: tuple = (224, 224)) -> np.ndarray:
    img = Image.open(image_path).convert("RGB")
    img = img.resize(target_size)
    arr = np.asarray(img, dtype=np.float32) / 255.0
    return np.expand_dims(arr, axis=0)

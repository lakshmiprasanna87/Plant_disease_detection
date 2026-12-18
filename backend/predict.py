
import os
import numpy as np
import tensorflow as tf
from PIL import Image, ImageStat

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "plant_disease_model.keras")
CLASS_NAMES_PATH = os.path.join(BASE_DIR, "class_names.txt")

# Your existing plant disease model
model = tf.keras.models.load_model(MODEL_PATH)

with open(CLASS_NAMES_PATH, "r") as file:
    class_names = [line.strip() for line in file if line.strip()]

CONFIDENCE_THRESHOLD = 60.0


# Pretrained image recognition model.
# Its ImageNet weights download automatically the first time.
image_checker = tf.keras.applications.MobileNetV2(
    weights="imagenet",
    include_top=True
)


class InvalidPlantImageError(Exception):
    pass


# ImageNet labels that indicate plant-related objects.
PLANT_KEYWORDS = [
    "plant", "leaf", "leaves", "flower", "daisy",
    "orchid", "cabbage", "broccoli", "cauliflower",
    "cucumber", "zucchini", "corn", "maize",
    "pepper", "artichoke", "rapeseed",
    "pot", "greenhouse", "vine",
    "banana", "lemon", "orange", "apple",
    "strawberry", "pineapple", "fig",
    "pomegranate", "jackfruit", "acorn"
]


def validate_image(image):
    image = image.convert("RGB")

    # Reject completely black or very dark images.
    statistics = ImageStat.Stat(image)
    average_brightness = sum(statistics.mean) / 3
    average_variation = sum(statistics.stddev) / 3

    if average_brightness < 8:
        raise InvalidPlantImageError(
            "The uploaded image is too dark or completely black. "
            "Please upload a clear plant leaf image."
        )

    # Reject blank or uniform images.
    if average_variation < 8:
        raise InvalidPlantImageError(
            "The uploaded image appears blank or unclear. "
            "Please upload a clear plant leaf image."
        )

    return image


def check_if_plant(image):
    # Prepare image for MobileNetV2.
    resized = image.resize((224, 224))

    image_array = np.array(resized, dtype=np.float32)
    image_array = np.expand_dims(image_array, axis=0)

    image_array = tf.keras.applications.mobilenet_v2.preprocess_input(
        image_array
    )

    predictions = image_checker.predict(image_array, verbose=0)

    # Get the five most likely ImageNet labels.
    results = tf.keras.applications.mobilenet_v2.decode_predictions(
        predictions, top=5
    )[0]

    predicted_labels = [
        label.lower().replace("_", " ")
        for _, label, _ in results
    ]

    # Accept if at least one top-five label matches
    # our plant-related keyword list.
    is_plant = any(
        keyword in label
        for label in predicted_labels
        for keyword in PLANT_KEYWORDS
    )

    if not is_plant:
        raise InvalidPlantImageError(
            "This does not appear to be a plant image. "
            "Please upload a clear plant leaf photo."
        )


def predict_disease(image_path):
    try:
        image = Image.open(image_path).convert("RGB")
    except Exception:
        raise InvalidPlantImageError(
            "Invalid image. Please upload a valid plant leaf photo."
        )

    # Step 1: Check image quality.
    image = validate_image(image)

    # Step 2: Check whether the image appears plant-related.
    check_if_plant(image)

    # Step 3: Use your existing disease detection model.
    disease_image = image.resize((128, 128))

    image_array = np.array(disease_image, dtype=np.float32) / 255.0
    image_array = np.expand_dims(image_array, axis=0)

    predictions = model.predict(image_array, verbose=0)

    predicted_index = int(np.argmax(predictions[0]))
    confidence = float(predictions[0][predicted_index]) * 100

    if confidence < CONFIDENCE_THRESHOLD:
        raise InvalidPlantImageError(
            "Unable to identify the plant disease reliably. "
            "Please upload a clear plant leaf image."
        )

    disease_name = class_names[predicted_index]

    return {
        "disease": disease_name,
        "confidence": round(confidence, 2)
    }

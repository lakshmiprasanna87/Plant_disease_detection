
import os
import numpy as np
import tensorflow as tf
from PIL import Image

# Get backend folder path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load trained CNN model
MODEL_PATH = os.path.join(
    BASE_DIR, "plant_disease_model.keras"
)

CLASS_NAMES_PATH = os.path.join(
    BASE_DIR, "class_names.txt"
)

model = tf.keras.models.load_model(MODEL_PATH)

# Load disease categories
with open(CLASS_NAMES_PATH, "r") as file:
    class_names = [line.strip() for line in file if line.strip()]


def predict_disease(image_path):

    # Open and prepare uploaded image
    image = Image.open(image_path).convert("RGB")
    image = image.resize((128, 128))

    # Convert image into array
    image_array = np.array(image, dtype=np.float32)

    # Normalize image
    image_array = image_array / 255.0

    # Add batch dimension
    image_array = np.expand_dims(image_array, axis=0)

    # Predict disease
    predictions = model.predict(image_array, verbose=0)

    predicted_index = int(np.argmax(predictions[0]))

    disease_name = class_names[predicted_index]

    confidence = float(predictions[0][predicted_index]) * 100

    return {
        "disease": disease_name,
        "confidence": round(confidence, 2)
    }


import os

from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
from PIL import Image, UnidentifiedImageError

from config import (
    UPLOAD_FOLDER,
    MAX_FILE_SIZE,
    ALLOWED_EXTENSIONS
)

from disease_info import get_disease_info
from predict import predict_disease


app = Flask(__name__)
CORS(app)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = MAX_FILE_SIZE


def allowed_file(filename):
    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
    )


# Plant Care Assistant response function
def get_plant_care_answer(message):

    question = message.lower().strip()

    # Greeting questions
    if any(word in question for word in ["hello", "hi", "hey"]):
        return (
            "Hello! 🌱 Welcome to Plant Care AI. "
            "Ask me about plant diseases, symptoms, watering, "
            "fertilizers, or plant treatments."
        )

    # Watering questions
    elif any(word in question for word in ["water", "watering", "irrigation"]):
        return (
            "🌿 Water your plants according to their type and soil condition. "
            "Check the top layer of soil before watering. "
            "Avoid overwatering because it can cause root rot."
        )

    # Yellow leaves
    elif any(word in question for word in ["yellow leaves", "yellow leaf", "yellowing"]):
        return (
            "🍃 Yellow leaves can be caused by overwatering, "
            "underwatering, nutrient deficiency, or insufficient sunlight. "
            "Check the soil moisture and inspect your plant for other symptoms."
        )

    # Brown leaves
    elif any(word in question for word in ["brown leaves", "brown spots", "dry leaves"]):
        return (
            "🍂 Brown leaves or spots may be caused by fungal infections, "
            "sunburn, irregular watering, or nutrient problems. "
            "Remove badly affected leaves and check the plant's growing conditions."
        )

    # Fertilizer questions
    elif any(word in question for word in ["fertilizer", "fertiliser", "nutrient", "compost"]):
        return (
            "🌱 Use a balanced fertilizer suitable for your plant type. "
            "Follow the recommended dosage on the package. "
            "Avoid applying too much fertilizer because it can damage roots."
        )

    # Sunlight questions
    elif any(word in question for word in ["sunlight", "sun light", "light", "sun"]):
        return (
            "☀️ Most plants need sufficient light for healthy growth. "
            "However, sunlight requirements differ by plant type. "
            "Avoid exposing shade-loving plants to strong direct sunlight."
        )

    # Fungal disease questions
    elif any(word in question for word in ["fungus", "fungal", "mildew", "mold", "mould"]):
        return (
            "🍃 Fungal diseases can cause spots, leaf discoloration, and powdery growth. "
            "Remove infected leaves, improve air circulation, avoid wetting foliage, "
            "and use a suitable fungicide according to its label."
        )

    # Tomato questions
    elif "tomato" in question:
        return (
            "🍅 Tomato plants need adequate sunlight, well-drained soil, "
            "regular watering, and proper spacing. Watch for early blight, "
            "late blight, leaf mold, and yellow leaf curl virus. "
            "You can upload a tomato leaf image to check for possible disease."
        )

    # Potato questions
    elif "potato" in question:
        return (
            "🥔 Potato plants can be affected by early blight and late blight. "
            "Look for unusual spots, yellowing, or dark lesions on leaves. "
            "Upload a leaf image to check for a possible disease."
        )

    # Disease detection questions
    elif any(word in question for word in ["disease", "infection", "infected", "diagnose", "diagnosis"]):
        return (
            "🔍 Plant diseases can cause leaf spots, yellowing, wilting, "
            "and unusual growth. Open the Disease Detection section and upload "
            "a clear image of the affected leaf for an AI-based prediction."
        )

    # Healthy plant questions
    elif any(word in question for word in ["healthy", "plant care", "care tips", "grow"]):
        return (
            "🌳 For healthy plants, provide suitable sunlight, balanced watering, "
            "nutrient-rich soil, proper spacing, and regular inspection. "
            "Remove dead leaves and monitor your plants for signs of disease."
        )

    # Default response
    else:
        return (
            "🌱 I'm your Plant Care Assistant! I can help with watering, "
            "yellow leaves, brown spots, fertilizers, sunlight, and common "
            "plant diseases. Please ask a specific plant-care question."
        )


# Home API
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Plant Care AI Flask Backend is running!"
    })


# Disease information API
@app.route("/disease-info/<disease_name>", methods=["GET"])
def disease_info(disease_name):

    info = get_disease_info(disease_name)

    return jsonify(info)


# Plant Care Assistant Chat API
@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True) or {}

    message = data.get("message", "").strip()

    if not message:
        return jsonify({
            "error": "Please enter a message."
        }), 400

    answer = get_plant_care_answer(message)

    return jsonify({
        "reply": answer
    }), 200


# Image upload and disease prediction API
@app.route("/upload", methods=["POST"])
def upload_image():

    if "image" not in request.files:
        return jsonify({"error": "No image selected"}), 400

    file = request.files["image"]

    if file.filename == "":
        return jsonify({"error": "Please select an image"}), 400

    if not allowed_file(file.filename):
        return jsonify({"error": "Unsupported image format"}), 400

    try:
        image = Image.open(file.stream)
        image.verify()
        file.stream.seek(0)

    except (UnidentifiedImageError, OSError):
        return jsonify({"error": "Invalid image file"}), 400

    filename = secure_filename(file.filename)

    if not filename:
        return jsonify({"error": "Invalid filename"}), 400

    save_path = os.path.join(UPLOAD_FOLDER, filename)

    try:
        file.save(save_path)

        # Predict plant disease using CNN
        prediction = predict_disease(save_path)

        disease_name = prediction["disease"]

        # Get disease information
        info = get_disease_info(disease_name)

        return jsonify({
            "message": "Disease prediction completed successfully!",
            "filename": filename,
            "disease": disease_name,
            "confidence": prediction["confidence"],
            "disease_info": info
        }), 200

    except Exception as error:
        print("Prediction error:", str(error))

        return jsonify({
            "error": "Unable to predict disease. Please try again."
        }), 500


# File size error handler
@app.errorhandler(413)
def file_too_large(error):
    return jsonify({
        "error": "Image size must not exceed 8 MB"
    }), 413


if __name__ == "__main__":
    app.run(debug=True, port=5000)

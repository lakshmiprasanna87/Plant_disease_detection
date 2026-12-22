
import os
import json
import sqlite3
import urllib.request
import urllib.error

from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
from PIL import Image, UnidentifiedImageError
from dotenv import load_dotenv
from groq import Groq

from config import (
    UPLOAD_FOLDER,
    MAX_FILE_SIZE,
    ALLOWED_EXTENSIONS
)

from disease_info import get_disease_info
from predict import predict_disease, InvalidPlantImageError


# ==========================================
# LOAD ENVIRONMENT VARIABLES
# ==========================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))

app = Flask(__name__)
CORS(app)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = MAX_FILE_SIZE


# ==========================================
# FEEDBACK DATABASE CONFIGURATION
# ==========================================

DATABASE_PATH = os.path.join(BASE_DIR, "feedback.db")


def init_feedback_database():

    try:
        with sqlite3.connect(DATABASE_PATH) as connection:

            connection.execute("""
                CREATE TABLE IF NOT EXISTS feedback (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    rating INTEGER NOT NULL,
                    feedback TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)

            connection.commit()

        print("Feedback database initialized successfully.")

    except sqlite3.Error as error:

        print("Feedback database initialization error:", error)


# Create database and table when the application starts
init_feedback_database()


# ==========================================
# CHECK ALLOWED IMAGE FORMATS
# ==========================================

def allowed_file(filename):

    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
    )


# ==========================================
# AI-POWERED PLANT CARE ASSISTANT
# ==========================================

def get_plant_care_answer(message):

    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise ValueError("Groq API key is missing from backend/.env")

    client = Groq(api_key=api_key)

    response = client.chat.completions.create(
        model=os.getenv(
            "GROQ_MODEL",
            "openai/gpt-oss-120b"
        ),
        messages=[
            {
                "role": "system",
                "content": """
You are Plant Care AI, a friendly and knowledgeable
plant-care assistant.

STRICT ANSWER FORMATTING RULES:

1. ALWAYS organize answers under separate headings.
2. Put explanations and bullet points immediately BELOW their corresponding heading.
3. NEVER place two headings together without content.
4. Keep each heading and explanation in a separate section.
5. Leave one blank line between sections.
6. Use bullet points under each heading.
7. NEVER write long paragraphs.
8. Use numbered headings such as:
   **1. Causes**
   **2. Symptoms**
   **3. Treatment**
   **4. Prevention**
9. Include only headings relevant to the question.
10. Keep explanations short, clear and simple.
11. Give practical solutions in numbered steps.
12. Use simple English suitable for beginners.

YOUR RESPONSIBILITIES:

1. Answer questions about plant diseases and symptoms.
2. Explain watering, sunlight, fertilizers and soil.
3. Suggest practical plant treatments and prevention.
4. Explain how to care for different plants.
5. Never claim to have examined an image unless one
   has actually been provided and analyzed.
6. Do not give a definite disease diagnosis from
   symptoms alone.
7. Guide unrelated questions back to plant care.

IMPORTANT:
Every heading must have its own explanation below it.
Keep every section separate.
"""
            },
            {
                "role": "user",
                "content": message
            }
        ],
        max_completion_tokens=600
    )

    answer = response.choices[0].message.content

    if not answer:
        return "Sorry, I could not generate an answer. Please try again."

    return answer.strip()


# ==========================================
# GET WEATHER DATA
# ==========================================

def get_weather_data(latitude, longitude):

    url = (
        "https://api.open-meteo.com/v1/forecast"
        f"?latitude={latitude}"
        f"&longitude={longitude}"
        "&current=temperature_2m,relative_humidity_2m,"
        "precipitation,rain,wind_speed_10m,weather_code"
        "&timezone=auto"
    )

    weather_request = urllib.request.Request(
        url,
        headers={"User-Agent": "PlantCareAI/1.0"}
    )

    with urllib.request.urlopen(
        weather_request,
        timeout=15
    ) as response:

        return json.loads(
            response.read().decode("utf-8")
        )


# ==========================================
# DYNAMIC WEATHER-BASED DISEASE RISK
# ==========================================

def disease_risk(temperature, humidity, rainfall, wind_speed):

    score = 0
    reasons = []

    # --------------------------------------
    # 1. HUMIDITY ASSESSMENT
    # --------------------------------------

    if humidity >= 90:

        score += 3

        reasons.append(
            "Very high humidity creates favorable conditions for fungal diseases."
        )

    elif humidity >= 80:

        score += 2

        reasons.append(
            "High humidity may encourage fungal growth."
        )

    elif humidity >= 65:

        score += 1

        reasons.append(
            "Moderate humidity may support some plant pathogens."
        )

    # --------------------------------------
    # 2. TEMPERATURE ASSESSMENT
    # --------------------------------------

    if 20 <= temperature <= 30:

        score += 2

        reasons.append(
            "Temperature is favorable for the development of some plant diseases."
        )

    elif 15 <= temperature < 20 or 30 < temperature <= 35:

        score += 1

        reasons.append(
            "Temperature may support certain plant pathogens."
        )

    elif temperature > 35:

        score += 1

        reasons.append(
            "High temperature may cause plant stress."
        )

    elif temperature < 10:

        reasons.append(
            "Low temperature may stress sensitive plants."
        )

    # --------------------------------------
    # 3. RAINFALL ASSESSMENT
    # --------------------------------------

    if rainfall >= 10:

        score += 3

        reasons.append(
            "Heavy rainfall increases moisture-related disease risk."
        )

    elif rainfall >= 2:

        score += 2

        reasons.append(
            "Rainfall may increase moisture around plant leaves and roots."
        )

    elif rainfall > 0:

        score += 1

        reasons.append(
            "Light rainfall may increase leaf moisture."
        )

    # --------------------------------------
    # 4. WIND SPEED ASSESSMENT
    # --------------------------------------

    if wind_speed >= 30:

        score += 2

        reasons.append(
            "Strong winds may stress plants and spread some plant pathogens."
        )

    elif wind_speed >= 15:

        score += 1

        reasons.append(
            "Moderate wind may increase plant stress."
        )

    # --------------------------------------
    # 5. DETERMINE OVERALL RISK
    # --------------------------------------

    if score >= 7:

        risk = "High"

    elif score >= 3:

        risk = "Medium"

    else:

        risk = "Low"

    # --------------------------------------
    # 6. DYNAMIC CARE SUGGESTIONS
    # --------------------------------------

    suggestions = []

    # Humidity-based suggestions

    if humidity >= 80:

        suggestions.append(
            "Avoid overhead watering and keep plant leaves as dry as possible."
        )

    elif humidity < 40:

        suggestions.append(
            "Check soil moisture regularly because dry air may increase water loss."
        )

    else:

        suggestions.append(
            "Water plants according to their soil moisture requirements."
        )

    # Rainfall-based suggestions

    if rainfall >= 10:

        suggestions.append(
            "Check field drainage and prevent waterlogging around plant roots."
        )

        suggestions.append(
            "Inspect plants after heavy rainfall for leaf spots and fungal symptoms."
        )

    elif rainfall >= 2:

        suggestions.append(
            "Monitor plants after rainfall for signs of fungal infection."
        )

    elif rainfall > 0:

        suggestions.append(
            "Check soil moisture before providing additional water."
        )

    else:

        suggestions.append(
            "Maintain proper watering and avoid allowing the soil to become excessively dry."
        )

    # Temperature-based suggestions

    if temperature > 35:

        suggestions.append(
            "Provide suitable shade during extreme afternoon heat."
        )

        suggestions.append(
            "Water plants during cooler morning or evening hours when needed."
        )

    elif temperature < 15:

        suggestions.append(
            "Protect sensitive plants from cold conditions."
        )

    else:

        suggestions.append(
            "Maintain suitable growing conditions for your crops."
        )

    # Wind-based suggestions

    if wind_speed >= 30:

        suggestions.append(
            "Protect delicate plants from strong winds using suitable support."
        )

    elif wind_speed < 5:

        suggestions.append(
            "Maintain sufficient spacing between plants to support air circulation."
        )

    # Risk-based suggestions

    if risk == "High":

        suggestions.append(
            "Inspect leaves and stems frequently for possible disease symptoms."
        )

        suggestions.append(
            "Remove visibly infected plant material using clean tools."
        )

    elif risk == "Medium":

        suggestions.append(
            "Monitor plants regularly for early signs of disease."
        )

    else:

        suggestions.append(
            "Continue routine plant monitoring and maintain field cleanliness."
        )

    return {
        "risk": risk,
        "score": score,
        "reasons": reasons,
        "suggestions": suggestions
    }


# ==========================================
# WEATHER PREDICTION API
# ==========================================

@app.route("/api/weather", methods=["POST"])
def weather_prediction():

    data = request.get_json(silent=True) or {}

    try:

        latitude = float(data.get("latitude"))
        longitude = float(data.get("longitude"))

        if not (
            -90 <= latitude <= 90
            and -180 <= longitude <= 180
        ):

            return jsonify({
                "success": False,
                "error": "Invalid latitude or longitude."
            }), 400

    except (TypeError, ValueError):

        return jsonify({
            "success": False,
            "error": "Please provide valid latitude and longitude."
        }), 400

    try:

        # Get weather for selected district coordinates
        weather_data = get_weather_data(
            latitude,
            longitude
        )

        current = weather_data.get("current", {})

        temperature = current.get("temperature_2m")
        humidity = current.get("relative_humidity_2m")
        rainfall = current.get("precipitation")
        wind_speed = current.get("wind_speed_10m")

        if any(
            value is None
            for value in [
                temperature,
                humidity,
                rainfall,
                wind_speed
            ]
        ):

            raise ValueError(
                "Weather information is incomplete."
            )

        # Calculate disease risk using selected location's weather
        risk_result = disease_risk(
            float(temperature),
            float(humidity),
            float(rainfall),
            float(wind_speed)
        )

        return jsonify({

            "success": True,

            "location": {
                "latitude": latitude,
                "longitude": longitude
            },

            "weather": {

                "temperature": temperature,
                "humidity": humidity,
                "rainfall": rainfall,
                "wind_speed": wind_speed,
                "weather_code": current.get("weather_code"),
                "time": current.get("time")

            },

            "disease_prediction": risk_result

        }), 200

    except Exception as error:

        print(
            "Weather prediction error:",
            str(error)
        )

        return jsonify({

            "success": False,

            "error": (
                "Unable to fetch weather information. "
                "Please check your internet connection and try again."
            )

        }), 500


# ==========================================
# HOME API
# ==========================================

@app.route("/", methods=["GET"])
def home():

    return jsonify({

        "message": "Plant Care AI Flask Backend is running!"

    })


# ==========================================
# DISEASE INFORMATION API
# ==========================================

@app.route("/disease-info/<disease_name>", methods=["GET"])
def disease_info(disease_name):

    info = get_disease_info(disease_name)

    return jsonify(info)


# ==========================================
# AI CHAT API
# ==========================================

@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True) or {}

    message = data.get("message", "")

    if not isinstance(message, str) or not message.strip():

        return jsonify({

            "error": "Please enter a valid message."

        }), 400

    message = message.strip()

    if len(message) > 2000:

        return jsonify({

            "error": "Please keep your message below 2000 characters."

        }), 400

    try:

        answer = get_plant_care_answer(message)

        return jsonify({

            "reply": answer

        }), 200

    except Exception as error:

        print(
            "Groq chatbot error:",
            str(error)
        )

        return jsonify({

            "error": (
                "The AI assistant could not respond. "
                "Please check your API key and internet connection."
            )

        }), 500


# ==========================================
# IMAGE UPLOAD AND DISEASE PREDICTION API
# ==========================================

@app.route("/upload", methods=["POST"])
def upload_image():

    if "image" not in request.files:

        return jsonify({

            "error": "No image selected"

        }), 400

    file = request.files["image"]

    if file.filename == "":

        return jsonify({

            "error": "Please select an image"

        }), 400

    if not allowed_file(file.filename):

        return jsonify({

            "error": "Unsupported image format"

        }), 400

    try:

        image = Image.open(file.stream)
        image.verify()
        file.stream.seek(0)

    except (UnidentifiedImageError, OSError):

        return jsonify({

            "error": "Invalid image file"

        }), 400

    filename = secure_filename(file.filename)

    if not filename:

        return jsonify({

            "error": "Invalid filename"

        }), 400

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    save_path = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    try:

        file.save(save_path)

        prediction = predict_disease(save_path)

        disease_name = prediction["disease"]

        info = get_disease_info(disease_name)

        return jsonify({

            "message": "Disease prediction completed successfully!",

            "filename": filename,

            "disease": disease_name,

            "confidence": prediction["confidence"],

            "disease_info": info

        }), 200

    except InvalidPlantImageError as error:

        return jsonify({

            "error": str(error)

        }), 400

    except Exception as error:

        print(
            "Prediction error:",
            str(error)
        )

        return jsonify({

            "error": (
                "Unable to predict disease. "
                "Please try again."
            )

        }), 500


# ==========================================
# SAVE USER FEEDBACK API
# ==========================================

@app.route("/api/feedback", methods=["POST"])
def save_feedback():

    data = request.get_json(silent=True) or {}

    rating = data.get("rating", data.get("feedbackRating"))
    feedback = data.get("feedback", data.get("feedbackText", ""))

    # Validate rating
    try:

        rating = int(rating)

        if rating < 1 or rating > 5:
            raise ValueError

    except (TypeError, ValueError):

        return jsonify({

            "success": False,
            "error": "Please select a rating between 1 and 5."

        }), 400

    # Validate feedback comments
    if not isinstance(feedback, str):

        return jsonify({

            "success": False,
            "error": "Invalid feedback."

        }), 400

    feedback = feedback.strip()

    if len(feedback) > 1000:

        return jsonify({

            "success": False,
            "error": "Feedback must not exceed 1000 characters."

        }), 400

    # Save feedback into SQLite database
    try:

        with sqlite3.connect(DATABASE_PATH) as connection:

            connection.execute("""

                INSERT INTO feedback (rating, feedback)
                VALUES (?, ?)

            """, (rating, feedback))

            connection.commit()

        return jsonify({

            "success": True,
            "message": "Thank you! Your feedback has been saved."

        }), 201

    except sqlite3.Error as error:

        print("Feedback database error:", error)

        return jsonify({

            "success": False,
            "error": "Unable to save feedback. Please try again."

        }), 500


# ==========================================
# FILE SIZE ERROR HANDLER
# ==========================================

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({

        "error": "Image size must not exceed 8 MB"

    }), 413


# ==========================================
# RUN FLASK APPLICATION
# ==========================================

if __name__ == "__main__":

    app.run(
        debug=True,
        port=5000
    )

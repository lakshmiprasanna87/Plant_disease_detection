from .preprocessing import preprocess_image


def predict_disease(image_path: str) -> dict:
    _ = preprocess_image(image_path)
    # Load model and run inference here
    return {
        "disease": "Healthy",
        "confidence": 0.98,
    }


import { useState, useRef } from "react";
import "./PlantImageUpload.css";

function PlantImageUpload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [dragging, setDragging] = useState(false);

  const fileInput = useRef(null);

  // Select and validate image
  const handleFile = (file) => {
    setError("");
    setMessage("");
    setPrediction(null);

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/bmp",
      "image/gif"
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload JPG, PNG, WEBP, BMP or GIF.");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError("Image size must be less than 8 MB.");
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Remove selected image
  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview("");
    setError("");
    setMessage("");
    setPrediction(null);

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  };

  // Upload image and predict disease
  const uploadImage = async () => {
    if (!image) return;

    setUploading(true);
    setError("");
    setMessage("");
    setPrediction(null);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Prediction failed");
      }

      setMessage("Plant image analyzed successfully!");
      setPrediction(result);

    } catch (err) {
      setError(err.message || "Backend connection failed");
    } finally {
      setUploading(false);
    }
  };

  // Display information whether it is text or a list
  const renderInfo = (value) => {
    if (Array.isArray(value)) {
      return (
        <ul>
          {value.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );
    }

    return <p>{value || "Information not available."}</p>;
  };

  const diseaseInfo = prediction?.disease_info;

  return (
    <section className="plant-upload-section">
      <div className="upload-container">

        <div className="upload-title">
          <span>🌿</span>
          <p>AI POWERED PLANT ANALYSIS</p>
          <h2>Upload Your Plant Image</h2>
          <p className="upload-subtitle">
            Upload a clear picture of your plant leaf
            to check its health.
          </p>
        </div>

        <div
          className={`upload-box ${dragging ? "drag-active" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files[0]);
          }}
        >
          {preview ? (
            <div className="image-preview">

              <img
                src={preview}
                alt="Plant leaf preview"
              />

              <div className="image-details">
                <p>✓ Image selected successfully</p>
                <span>{image.name}</span>
                <span>
                  {(image.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>

              <button
                className="remove-image"
                onClick={removeImage}
                type="button"
                disabled={uploading}
              >
                Remove Image
              </button>

            </div>
          ) : (
            <div>
              <div className="upload-icon">📸</div>
              <h3>Drag and drop your plant image</h3>
              <p>Or browse files from your device</p>

              <button
                type="button"
                className="browse-image"
                onClick={() => fileInput.current.click()}
              >
                Choose Image
              </button>

              <input
                ref={fileInput}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/bmp,image/gif"
                hidden
                onChange={(e) => handleFile(e.target.files[0])}
              />
            </div>
          )}
        </div>

        {error && (
          <div className="upload-error">
            {error}
          </div>
        )}

        <div className="format-info">
          <h4>Supported Formats</h4>

          <div className="format-list">
            <span>JPG</span>
            <span>JPEG</span>
            <span>PNG</span>
            <span>WEBP</span>
            <span>BMP</span>
            <span>GIF</span>
          </div>

          <p>Maximum image size: 8 MB</p>
        </div>

        {image && (
          <button
            type="button"
            className="analyze-button"
            onClick={uploadImage}
            disabled={uploading}
          >
            {uploading ? "Analyzing Plant..." : "Analyze Plant Image"}
          </button>
        )}

        {message && (
          <div className="upload-success">
            ✓ {message}
          </div>
        )}

        {/* AI Prediction Results */}
        {prediction && diseaseInfo && (
          <div className="prediction-results">

            <h2>🌿 AI Disease Detection Results</h2>

            <div className="prediction-card">
              <h3>Predicted Disease</h3>
              <h2>
                {diseaseInfo.disease_name || prediction.disease}
              </h2>
              <p>
                Prediction Confidence: {prediction.confidence}%
              </p>
            </div>

            <div className="disease-details">
              <div>
                <h3>📖 Disease Description</h3>
                {renderInfo(diseaseInfo.description)}
              </div>

              <div>
                <h3>🔍 Symptoms</h3>
                {renderInfo(diseaseInfo.symptoms)}
              </div>

              <div>
                <h3>💊 Treatment</h3>
                {renderInfo(diseaseInfo.treatment)}
              </div>

              <div>
                <h3>🛡️ Prevention</h3>
                {renderInfo(diseaseInfo.prevention)}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default PlantImageUpload;

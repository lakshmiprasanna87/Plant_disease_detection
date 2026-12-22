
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

  // Feedback states
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);

  const fileInput = useRef(null);

  // Select and validate image
  const handleFile = (file) => {
    setError("");
    setMessage("");
    setPrediction(null);
    setFeedbackRating(0);
    setFeedbackText("");
    setFeedbackSubmitted(false);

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

  // Open file browser
  const uploadNewImage = () => {
    if (fileInput.current && !uploading) {
      fileInput.current.click();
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
      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData
      });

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

  // Submit feedback and save it in the backend database
  const submitFeedback = async (e) => {
    e.preventDefault();

    if (feedbackRating === 0) {
      setError("Please select a star rating before submitting feedback.");
      return;
    }

    if (feedbackSubmitting) return;

    setError("");
    setFeedbackSubmitting(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          rating: feedbackRating,
          feedback: feedbackText
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit feedback. Please try again."
        );
      }

      setFeedbackSubmitted(true);

    } catch (err) {
      setError(
        err.message || "Unable to connect to the feedback server."
      );

    } finally {
      setFeedbackSubmitting(false);
    }
  };

  // Display information as text or list
  const renderInfo = (value, type = "bullet") => {
    if (Array.isArray(value)) {
      return (
        <ul className={`info-list ${type}-list`}>
          {value.map((item, index) => (
            <li key={index}>
              <span className="info-list-icon">
                {type === "check"
                  ? "✓"
                  : type === "number"
                  ? index + 1
                  : "•"}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p className="info-description">
        {value || "Information not available."}
      </p>
    );
  };

  const diseaseInfo = prediction?.disease_info;

  const confidence = Math.min(
    100,
    Math.max(0, Number(prediction?.confidence) || 0)
  );

  return (
    <section className="plant-upload-section">
      <div className="upload-container">

        {/* Upload Heading */}
        <div className="upload-title">
          <span>🌿</span>
          <p>AI POWERED PLANT ANALYSIS</p>
          <h2>Upload Your Plant Image</h2>
          <p className="upload-subtitle">
            Upload a clear picture of your plant leaf
            to check its health.
          </p>
        </div>

        {/* Image Upload Box */}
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

            if (!uploading) {
              handleFile(e.dataTransfer.files[0]);
            }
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
                className="browse-image"
                onClick={uploadNewImage}
                type="button"
                disabled={uploading}
              >
                Upload New Image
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
                onClick={uploadNewImage}
              >
                Choose Image
              </button>
            </div>
          )}
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/bmp,image/gif"
          hidden
          onChange={(e) => {
            handleFile(e.target.files[0]);
            e.target.value = "";
          }}
        />

        {/* Error Message */}
        {error && (
          <div className="upload-error">
            {error}
          </div>
        )}

        {/* Supported Formats */}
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

        {/* Analyze Button */}
        {image && (
          <button
            type="button"
            className="analyze-button"
            onClick={uploadImage}
            disabled={uploading}
          >
            {uploading
              ? "Analyzing Plant..."
              : "Analyze Plant Image"}
          </button>
        )}

        {/* Success Message */}
        {message && (
          <div className="upload-success">
            ✓ {message}
          </div>
        )}

        {/* AI Prediction Results */}
        {prediction && diseaseInfo && (
          <div className="prediction-results">

            <div className="results-heading">
              <span className="results-heading-icon">🌿</span>

              <div>
                <p className="results-eyebrow">
                  PLANT CARE AI ANALYSIS
                </p>

                <h2>Disease Detection Results</h2>

                <p>
                  Here is the health analysis of your plant.
                </p>
              </div>
            </div>

            {/* Disease and Confidence Card */}
            <div className="disease-summary-card">

              <div className="summary-top">
                <span className="summary-label">
                  PREDICTED DISEASE
                </span>

                <span className="detected-badge">
                  <span></span> Detected
                </span>
              </div>

              <h2>
                {diseaseInfo.disease_name || prediction.disease}
              </h2>

              <div className="confidence-header">
                <span>Prediction Confidence</span>
                <strong>{confidence.toFixed(2)}%</strong>
              </div>

              <div
                className="confidence-track"
                role="progressbar"
                aria-valuenow={confidence}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label="Prediction confidence"
              >
                <div
                  className="confidence-fill"
                  style={{ width: `${confidence}%` }}
                ></div>
              </div>

            </div>

            {/* Disease Information Cards */}
            <div className="disease-details">

              <article className="info-card description-card">
                <div className="info-card-heading">
                  <span className="info-icon">📖</span>

                  <div>
                    <h3>Disease Description</h3>
                    <p>Understand the detected disease</p>
                  </div>
                </div>

                {renderInfo(diseaseInfo.description)}
              </article>

              <article className="info-card symptoms-card">
                <div className="info-card-heading">
                  <span className="info-icon">🔍</span>

                  <div>
                    <h3>Symptoms</h3>
                    <p>Signs to look for on your plant</p>
                  </div>
                </div>

                {renderInfo(diseaseInfo.symptoms, "bullet")}
              </article>

              <article className="info-card treatment-card">
                <div className="info-card-heading">
                  <span className="info-icon">💊</span>

                  <div>
                    <h3>Treatment</h3>
                    <p>Recommended care steps</p>
                  </div>
                </div>

                {renderInfo(diseaseInfo.treatment, "number")}
              </article>

              <article className="info-card prevention-card">
                <div className="info-card-heading">
                  <span className="info-icon">🛡️</span>

                  <div>
                    <h3>Prevention</h3>
                    <p>Protect your plant from future infections</p>
                  </div>
                </div>

                {renderInfo(diseaseInfo.prevention, "check")}
              </article>

            </div>

            {/* Feedback Section */}
            <section className="feedback-section">

              <div className="feedback-heading">
                <span className="feedback-icon">💬</span>

                <div>
                  <p className="feedback-eyebrow">
                    YOUR OPINION MATTERS
                  </p>

                  <h3>Share Your Feedback</h3>

                  <p>
                    How was your plant disease detection experience?
                    Your feedback helps us improve Plant Care AI.
                  </p>
                </div>
              </div>

              {feedbackSubmitted ? (
                <div className="feedback-success">
                  <span>🌱</span>
                  <h3>Thank You for Your Feedback!</h3>
                  <p>
                    We appreciate your time and suggestions.
                    Your feedback has been saved successfully.
                  </p>
                </div>
              ) : (
                <form
                  className="feedback-form"
                  onSubmit={submitFeedback}
                >

                  <label className="feedback-label">
                    Rate your experience
                  </label>

                  <div
                    className="feedback-stars"
                    role="group"
                    aria-label="Rate your experience"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`feedback-star ${
                          feedbackRating >= star ? "selected" : ""
                        }`}
                        onClick={() => setFeedbackRating(star)}
                        aria-label={`${star} star${star > 1 ? "s" : ""}`}
                        aria-pressed={feedbackRating === star}
                        disabled={feedbackSubmitting}
                      >
                        ★
                      </button>
                    ))}
                  </div>

                  <p className="feedback-rating-text">
                    {feedbackRating === 0
                      ? "Select a rating"
                      : feedbackRating === 1
                      ? "Poor"
                      : feedbackRating === 2
                      ? "Fair"
                      : feedbackRating === 3
                      ? "Good"
                      : feedbackRating === 4
                      ? "Very Good"
                      : "Excellent"}
                  </p>

                  <label
                    className="feedback-label"
                    htmlFor="feedback-comments"
                  >
                    Your comments or suggestions
                  </label>

                  <textarea
                    id="feedback-comments"
                    className="feedback-textarea"
                    placeholder="Tell us about your experience or how we can improve..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    rows="4"
                    maxLength={1000}
                    disabled={feedbackSubmitting}
                  />

                  <button
                    type="submit"
                    className="feedback-submit"
                    disabled={feedbackSubmitting}
                  >
                    {feedbackSubmitting
                      ? "Submitting Feedback..."
                      : "Submit Feedback"}
                    {!feedbackSubmitting && <span> →</span>}
                  </button>

                </form>
              )}

            </section>

          </div>
        )}

      </div>
    </section>
  );
}

export default PlantImageUpload;

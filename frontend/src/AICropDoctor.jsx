
import { useEffect, useRef, useState } from 'react'
import './AICropDoctor.css'

const API_URL = 'http://127.0.0.1:8000/analyze'

function AICropDoctor() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const fileInputRef = useRef(null)

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setError('Please select a JPG or PNG image.')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('Image size must be less than 10 MB.')
      return
    }

    setImage(file)
    setPreview(URL.createObjectURL(file))
    setResult(null)
    setError('')
  }

  const removeImage = () => {
    setImage(null)
    setPreview('')
    setResult(null)
    setError('')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const analyzeCrop = async () => {
    if (!image || loading) return

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('file', image)

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Image analysis failed.')
      }

      if (!data.prediction) {
        throw new Error('Invalid response received from AI service.')
      }

      setResult(data)

    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to AI server. Please check whether Python server is running.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  const prediction = result?.prediction
  const predictions = result?.top_predictions || []

  return (
    <div className="ai-crop-doctor">

      {/* Page Header */}
      <div className="doctor-header">
        <span className="doctor-tag">AI POWERED AGRICULTURE</span>

        <h1>AI Crop Doctor 🌱</h1>

        <p>
          Identify possible crop diseases using artificial
          intelligence and get preliminary crop health insights.
        </p>
      </div>

      {/* Upload Section */}
      <div className="upload-card">

        <div className="section-heading">
          <div>
            <h2>Crop Disease Detection</h2>
            <p>Upload a clear photograph of your crop leaf.</p>
          </div>
          <span className="ai-status">● AI Ready</span>
        </div>

        <label className="upload-area">

          <span className="upload-icon">📷</span>

          <strong>Choose Crop Image</strong>

          <span>Click here to browse JPG or PNG files</span>

          <span className="upload-hint">Maximum file size: 10 MB</span>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg"
            onChange={handleImageChange}
          />

        </label>

        {/* Image Preview */}
        {preview && (
          <div className="image-preview">

            <div className="preview-heading">
              <strong>Selected Crop Image</strong>

              <button
                className="remove-image"
                onClick={removeImage}
                disabled={loading}
                type="button"
              >
                Remove image ✕
              </button>
            </div>

            <img src={preview} alt="Selected crop leaf" />

            <p>{image?.name}</p>

          </div>
        )}

        {/* Analyze Button */}
        <button
          className="analyze-button"
          disabled={!image || loading}
          onClick={analyzeCrop}
        >
          {loading ? (
            <>
              <span className="loading-spinner"></span>
              Analyzing Crop...
            </>
          ) : (
            '🔍 Analyze Crop'
          )}
        </button>

        {loading && (
          <p className="loading-message">
            Our AI model is examining your crop image.
            Please wait...
          </p>
        )}

        {/* Error */}
        {error && (
          <div className="analysis-error">
            ⚠️ {error}
          </div>
        )}

        {/* AI Prediction Result */}
        {result && prediction && (
          <div className="analysis-result">

            <div className="result-header">
              <span className="result-icon">🧪</span>

              <div>
                <span className="result-label">
                  AI ANALYSIS COMPLETE
                </span>

                <h2>Detection Results</h2>
              </div>
            </div>

            <div className="primary-prediction">

              <span className="result-label">
                PREDICTED CROP
              </span>

              <h3>{prediction.crop}</h3>

              <span className="result-label">
                PREDICTED CONDITION
              </span>

              <h2>{prediction.disease}</h2>

              <div className="prediction-status">
                {prediction.is_healthy
                  ? '🌿 Healthy classification'
                  : '⚠️ Possible disease detected'}
              </div>

              <div className="confidence-section">

                <div className="confidence-heading">
                  <span>Model confidence score</span>

                  <strong>{prediction.confidence}%</strong>
                </div>

                <div className="confidence-track">
                  <div
                    className="confidence-fill"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, prediction.confidence)
                      )}%`
                    }}
                  ></div>
                </div>

              </div>
            </div>

            {/* Top Predictions */}
            <div className="top-predictions">

              <h3>Other AI Predictions</h3>

              {predictions.map((item, index) => (
                <div className="prediction-item" key={index}>

                  <div className="prediction-info">
                    <span className="prediction-number">
                      {index + 1}
                    </span>

                    <div>
                      <strong>{item.crop}</strong>
                      <p>{item.disease}</p>
                    </div>
                  </div>

                  <strong className="prediction-score">
                    {item.confidence}%
                  </strong>

                </div>
              ))}

            </div>

            {/* Disclaimer */}
            <div className="result-disclaimer">
              <strong>Important:</strong>

              <p>
                {result.disclaimer ||
                  'This is an AI-generated preliminary prediction, not a confirmed agricultural diagnosis. Please verify with an agricultural expert.'}
              </p>
            </div>

            <button
              className="new-analysis-button"
              onClick={removeImage}
              type="button"
            >
              Analyze Another Image
            </button>

          </div>
        )}

      </div>

      {/* How it works */}
      <div className="doctor-note">

        <h3>How AI Crop Doctor Works</h3>

        <div className="how-it-works">

          <div className="how-step">
            <span>📷</span>
            <div>
              <strong>Upload Image</strong>
              <p>Select a clear crop leaf photograph.</p>
            </div>
          </div>

          <div className="how-step">
            <span>🤖</span>
            <div>
              <strong>AI Analysis</strong>
              <p>EfficientNetV2-S analyzes the uploaded image.</p>
            </div>
          </div>

          <div className="how-step">
            <span>📊</span>
            <div>
              <strong>Get Results</strong>
              <p>View the predicted crop condition and confidence score.</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}

export default AICropDoctor

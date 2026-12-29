
import { useState, useEffect } from 'react'
import './MyCrops.css'

const API_URL = 'http://localhost:5000/api/crops'

const initialForm = {
  cropName: '',
  variety: '',
  area: '',
  sowingDate: '',
  irrigation: 'Rainfed',
  stage: 'Sowing'
}

function MyCrops() {
  const [crops, setCrops] = useState([])
  const [form, setForm] = useState(initialForm)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const cropOptions = [
    'Wheat', 'Rice', 'Soybean', 'Cotton',
    'Maize', 'Tur', 'Other'
  ]

  const stages = ['Sowing', 'Growing', 'Flowering', 'Harvesting']
  const irrigationOptions = ['Rainfed', 'Drip', 'Sprinkler', 'Canal', 'Other']

  function getToken() {
    return sessionStorage.getItem('token')
  }

  async function fetchCrops() {
    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch crops')
      }

      // Supports both direct array and { crops: [] } responses
      const cropList = Array.isArray(data)
        ? data
        : (Array.isArray(data.crops) ? data.crops : [])

      const formattedCrops = cropList.map(crop => ({
        id: crop.id,
        cropName: crop.crop_name,
        variety: crop.variety || '',
        area: crop.area,
        sowingDate: String(crop.sowing_date).slice(0, 10),
        irrigation: crop.irrigation_method || 'Rainfed',
        stage: crop.crop_stage || 'Sowing'
      }))

      setCrops(formattedCrops)
      setError('')
    } catch (err) {
      setError(err.message || 'Failed to load crops')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCrops()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
  }

  function openAddForm() {
    setForm(initialForm)
    setEditingId(null)
    setError('')
    setShowForm(true)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.cropName || !form.area || !form.sowingDate) {
      setError('Please fill all required fields.')
      return
    }

    if (!Number.isFinite(Number(form.area)) || Number(form.area) <= 0) {
      setError('Land area must be greater than zero.')
      return
    }

    const token = getToken()

    if (!token) {
      setError('Please login again. Authentication token not found.')
      return
    }

    const payload = {
      crop_name: form.cropName,
      variety: form.variety,
      area: Number(form.area),
      sowing_date: form.sowingDate,
      irrigation_method: form.irrigation,
      crop_stage: form.stage
    }

    try {
      setSaving(true)

      const response = await fetch(
        editingId !== null ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId !== null ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save crop')
      }

      // Fetch updated list and close form only after success
      const listResponse = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const listData = await listResponse.json()

      if (!listResponse.ok) {
        throw new Error(listData.message || 'Crop saved, but list could not refresh')
      }

      const cropList = Array.isArray(listData)
        ? listData
        : (Array.isArray(listData.crops) ? listData.crops : [])

      setCrops(cropList.map(crop => ({
        id: crop.id,
        cropName: crop.crop_name,
        variety: crop.variety || '',
        area: crop.area,
        sowingDate: String(crop.sowing_date).slice(0, 10),
        irrigation: crop.irrigation_method || 'Rainfed',
        stage: crop.crop_stage || 'Sowing'
      })))

      setForm(initialForm)
      setEditingId(null)
      setShowForm(false)
      setError('')

    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  function handleEdit(crop) {
    setForm({
      cropName: crop.cropName,
      variety: crop.variety,
      area: crop.area,
      sowingDate: crop.sowingDate,
      irrigation: crop.irrigation,
      stage: crop.stage
    })

    setEditingId(crop.id)
    setError('')
    setShowForm(true)
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this crop?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete crop')
      }

      await fetchCrops()
    } catch (err) {
      setError(err.message || 'Failed to delete crop')
    }
  }

  function formatDate(date) {
    if (!date) return ''

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const totalArea = crops.reduce(
    (total, crop) => total + Number(crop.area || 0),
    0
  )

  return (
    <section className="my-crops-section" id="crops">
      <div className="my-crops-heading">
        <div>
          <p className="section-eyebrow">FARM MANAGEMENT</p>
          <h2>My Crops</h2>
          <p className="section-description">
            Manage and track the crops growing on your farm.
          </p>
        </div>

        <button className="add-crop-btn" onClick={openAddForm}>
          + Add New Crop
        </button>
      </div>

      <div className="crop-summary-grid">
        <div className="crop-summary-card">
          <span className="summary-icon">🌱</span>
          <div>
            <p>Total Crops</p>
            <h3>{crops.length}</h3>
          </div>
        </div>

        <div className="crop-summary-card">
          <span className="summary-icon">📐</span>
          <div>
            <p>Total Land Area</p>
            <h3>{totalArea.toFixed(2)} <small>acres</small></h3>
          </div>
        </div>

        <div className="crop-summary-card">
          <span className="summary-icon">🌾</span>
          <div>
            <p>Growing Crops</p>
            <h3>{crops.filter(crop => crop.stage === 'Growing').length}</h3>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="crop-form-card">
          <div className="crop-form-heading">
            <div>
              <h3>{editingId !== null ? 'Edit Crop' : 'Add New Crop'}</h3>
              <p>Enter the details of your crop below.</p>
            </div>

            <button
              type="button"
              className="close-form-btn"
              onClick={() => {
                setShowForm(false)
                setError('')
              }}
              aria-label="Close form"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="crop-form-grid">
              <div className="crop-field">
                <label>Crop Name *</label>
                <select name="cropName" value={form.cropName} onChange={handleChange} required>
                  <option value="">Select crop</option>
                  {cropOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="crop-field">
                <label>Variety</label>
                <input
                  type="text"
                  name="variety"
                  value={form.variety}
                  onChange={handleChange}
                  placeholder="e.g. Sharbati"
                />
              </div>

              <div className="crop-field">
                <label>Land Area (acres) *</label>
                <input
                  type="number"
                  name="area"
                  value={form.area}
                  onChange={handleChange}
                  placeholder="e.g. 2.5"
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <div className="crop-field">
                <label>Sowing Date *</label>
                <input
                  type="date"
                  name="sowingDate"
                  value={form.sowingDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="crop-field">
                <label>Irrigation Method</label>
                <select name="irrigation" value={form.irrigation} onChange={handleChange}>
                  {irrigationOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="crop-field">
                <label>Current Crop Stage</label>
                <select name="stage" value={form.stage} onChange={handleChange}>
                  {stages.map(stage => (
                    <option key={stage} value={stage}>{stage}</option>
                  ))}
                </select>
              </div>
            </div>

            {error && <p className="crop-form-error">{error}</p>}

            <div className="crop-form-actions">
              <button
                type="button"
                className="cancel-crop-btn"
                onClick={() => {
                  setShowForm(false)
                  setError('')
                }}
              >
                Cancel
              </button>

              <button type="submit" className="save-crop-btn" disabled={saving}>
                {saving ? 'Saving...' : editingId !== null ? 'Update Crop' : 'Save Crop'}
              </button>
            </div>
          </form>
        </div>
      )}

      {error && !showForm && <p className="crop-form-error">{error}</p>}

      {loading ? (
        <div className="empty-crops-card">
          <h3>Loading your crops...</h3>
        </div>
      ) : crops.length === 0 ? (
        <div className="empty-crops-card">
          <div className="empty-crops-icon">🌱</div>
          <h3>No crops added yet</h3>
          <p>Start managing your farm by adding your first crop.</p>
          <button className="add-crop-btn" onClick={openAddForm}>
            + Add Your First Crop
          </button>
        </div>
      ) : (
        <div className="crop-cards-grid">
          {crops.map(crop => (
            <article className="crop-card" key={crop.id}>
              <div className="crop-card-top">
                <div className="crop-card-icon">🌾</div>
                <span className={`crop-stage-badge stage-${crop.stage.toLowerCase()}`}>
                  {crop.stage}
                </span>
              </div>

              <h3>{crop.cropName}</h3>
              <p className="crop-variety">
                {crop.variety || 'Variety not specified'}
              </p>

              <div className="crop-card-details">
                <div>
                  <span>Land Area</span>
                  <strong>{crop.area} acres</strong>
                </div>
                <div>
                  <span>Sowing Date</span>
                  <strong>{formatDate(crop.sowingDate)}</strong>
                </div>
                <div>
                  <span>Irrigation</span>
                  <strong>{crop.irrigation}</strong>
                </div>
              </div>

              <div className="crop-card-actions">
                <button onClick={() => handleEdit(crop)}>Edit</button>
                <button className="delete-crop-btn" onClick={() => handleDelete(crop.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default MyCrops

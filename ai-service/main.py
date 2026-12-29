
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps
from io import BytesIO
from pathlib import Path
import numpy as np
import onnxruntime as ort
import json

app = FastAPI(
    title="AgriVeda AI Service",
    description="Crop disease detection using ONNX",
    version="2.0.0"
)

# React frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Model paths
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "efficientnet_v2_s_best.onnx"
CLASSES_PATH = BASE_DIR / "models" / "classes.json"

# Load disease classes
with open(CLASSES_PATH, "r", encoding="utf-8") as f:
    classes_data = json.load(f)

if isinstance(classes_data, list):
    class_names = classes_data
else:
    class_names = classes_data.get("classes")

if not isinstance(class_names, list) or len(class_names) != 38:
    raise RuntimeError("Invalid disease class labels in classes.json")

# Load normalization values
normalisation = classes_data.get("normalisation", {}) if isinstance(classes_data, dict) else {}

MEAN = np.array(
    normalisation.get("mean", [0.485, 0.456, 0.406]),
    dtype=np.float32
).reshape(1, 1, 3)

STD = np.array(
    normalisation.get("std", [0.229, 0.224, 0.225]),
    dtype=np.float32
).reshape(1, 1, 3)

# Load trained AI model
session = ort.InferenceSession(
    str(MODEL_PATH),
    providers=["CPUExecutionProvider"]
)

input_name = session.get_inputs()[0].name


def prepare_image(image):
    image = ImageOps.exif_transpose(image)
    image = image.convert("RGB")

    image = image.resize(
        (224, 224),
        Image.Resampling.BILINEAR
    )

    image_array = np.asarray(image, dtype=np.float32) / 255.0

    image_array = (image_array - MEAN) / STD

    image_array = np.transpose(image_array, (2, 0, 1))

    image_array = np.expand_dims(image_array, axis=0)

    return np.ascontiguousarray(image_array, dtype=np.float32)


def predict_disease(image):
    input_tensor = prepare_image(image)

    outputs = session.run(
        None,
        {input_name: input_tensor}
    )

    logits = outputs[0][0]

    # Softmax probabilities
    probabilities = np.exp(logits - np.max(logits))
    probabilities = probabilities / np.sum(probabilities)

    top_indices = np.argsort(probabilities)[::-1][:3]

    predictions = []

    for index in top_indices:
        label = class_names[int(index)]
        confidence = float(probabilities[index]) * 100

        parts = label.split("___", 1)

        crop = parts[0].replace("_", " ").strip()
        disease = parts[1].replace("_", " ").strip() if len(parts) > 1 else "Unknown"

        predictions.append({
            "crop": crop,
            "disease": disease,
            "confidence": round(confidence, 2),
            "is_healthy": disease.lower() == "healthy"
        })

    return predictions


@app.get("/")
def home():
    return {
        "message": "AgriVeda AI Service is running!",
        "status": "success",
        "model": "EfficientNetV2-S",
        "classes": len(class_names)
    }


@app.post("/analyze")
async def analyze_crop(file: UploadFile = File(...)):

    if file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(
            status_code=400,
            detail="Only JPG and PNG images are allowed"
        )

    contents = await file.read()

    if not contents:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty"
        )

    try:
        image = Image.open(BytesIO(contents))
        image.verify()

        image = Image.open(BytesIO(contents))

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Invalid image file"
        )

    try:
        predictions = predict_disease(image)

        return {
            "message": "Crop image analysed successfully!",
            "filename": file.filename,
            "status": "success",
            "model": "EfficientNetV2-S",
            "prediction": predictions[0],
            "top_predictions": predictions,
            "disclaimer": (
                "This is an AI-generated preliminary prediction, "
                "not a confirmed agricultural diagnosis. "
                "Please verify with an agricultural expert."
            )
        }

    except Exception as error:
        print("Prediction error:", error)

        raise HTTPException(
            status_code=500,
            detail="AI prediction failed. Please try another image."
        )

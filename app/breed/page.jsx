"use client";
import { useState, useRef } from "react";

const API_URL = process.env.NEXT_PUBLIC_BREED_API || "http://localhost:5000/predict";

export default function BreedRecognition() {
  const [preview, setPreview] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const videoRef = useRef(null);

  function handleFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  }

  async function handlePredict(e) {
    e.preventDefault();
    if (!file) return alert("Please upload or capture an image.");
    setLoading(true);
    setResult(null);

    try {
      const form = new FormData();
      form.append("image", file);

      const res = await fetch(API_URL, { method: "POST", body: form });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Prediction failed.");
    } finally {
      setLoading(false);
    }
  }

  // Camera capture
  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
    } catch (err) {
      console.error("Camera error:", err);
    }
  }

  async function capturePhoto() {
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);
    canvas.toBlob((blob) => {
      const f = new File([blob], "capture.jpg", { type: "image/jpeg" });
      setFile(f);
      setPreview(URL.createObjectURL(f));
      setResult(null);
    }, "image/jpeg");
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Breed Recognition</h1>

      {/* Upload image */}
      <input type="file" accept="image/*" onChange={handleFile} />

      {/* Camera section */}
      <div className="mt-4">
        <video ref={videoRef} autoPlay playsInline className="w-full rounded" />
        <div className="flex gap-2 mt-2">
          <button
            onClick={startCamera}
            className="bg-gray-200 px-3 py-1 rounded"
          >
            Start Camera
          </button>
          <button
            onClick={capturePhoto}
            className="bg-green-600 text-white px-3 py-1 rounded"
          >
            Capture
          </button>
        </div>
      </div>

      {/* Preview */}
      {preview && (
        <div className="mt-4">
          <img src={preview} alt="preview" className="max-h-64 mx-auto rounded" />
        </div>
      )}

      <button
        onClick={handlePredict}
        disabled={loading || !file}
        className="mt-4 bg-green-700 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? "Predicting…" : "Predict Breed"}
      </button>

      {result && (
        <div className="mt-4 p-4 border rounded bg-white">
          <h2 className="font-semibold">Prediction Result</h2>
          <p className="mt-2">Breed: <strong>{result.predicted_breed}</strong></p>
          <p>Confidence: {(result.confidence * 100).toFixed(2)}%</p>
        </div>
      )}
    </div>
  );
}

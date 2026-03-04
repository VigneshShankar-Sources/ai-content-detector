# AI Content Detector

A Chrome extension + FastAPI backend that detects AI-generated text and returns probability scores.

## 🔧 Tech Stack
- Python
- FastAPI
- JavaScript
- Chrome Extension API

## 🚀 Features
- Extracts webpage text
- Sends to backend API
- Returns AI probability score
- Real-time detection

## 📂 Project Structure
ai-content-detector/
 ├── frontend/
 ├── ai-detector-backend/
 ├── requirements.txt

## ▶️ How to Run Backend
pip install -r requirements.txt
uvicorn main:app --reload

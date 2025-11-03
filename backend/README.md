# IDS Backend API

Backend API for the Intrusion Detection System (IDS) that processes network traffic pcap files and performs ML-based threat detection.

## Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. (Optional) Train a model using the notebook or provide pre-trained model:
   - Place `logreg_ids_model.pkl` in the backend directory (or the app will create a fallback)
   - Place `scaler.pkl` if you have a pre-trained scaler

3. Run the Flask server:
```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### GET /api/health
Health check endpoint
- Returns: `{"status": "ok", "message": "Backend is running"}`

### POST /api/analyze
Analyze a pcap file
- **Content-Type**: `multipart/form-data`
- **Body**: `file` (pcap or pcapng file)
- **Returns**: 
  ```json
  {
    "totalFlows": 150,
    "attackCount": 23,
    "normalCount": 127,
    "flows": [...]
  }
  ```

## Features

- Extracts bidirectional flow features from pcap files
- Uses ML models (Logistic Regression, Random Forest, etc.) for prediction
- Returns detailed flow analysis with attack detection
- Automatic fallback model creation if pre-trained model not found

## Model Training

To train a model, run the cells in `IDS.ipynb` notebook. The trained models should be saved in the backend directory.


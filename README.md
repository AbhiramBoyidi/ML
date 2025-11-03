# ML-Based Intrusion Detection System (IDS)

A full-stack application for network traffic analysis and intrusion detection using machine learning.

## Project Structure

```
ML/
├── backend/          # Flask API server
│   ├── app.py       # Main Flask application
│   ├── IDS.ipynb    # Jupyter notebook with model training
│   └── requirements.txt
└── frontend/         # React + TypeScript frontend
    ├── src/
    └── package.json
```

## Features

- **File Upload**: Upload .pcap/.pcapng network capture files
- **Flow Analysis**: Automatic bidirectional flow feature extraction
- **ML Detection**: Real-time threat detection using trained models
- **Visual Dashboard**: Interactive charts and flow tables
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. (Optional) Train models by running cells in `IDS.ipynb` or place pre-trained models:
   - `logreg_ids_model.pkl` - Logistic Regression model
   - `scaler.pkl` - Feature scaler

4. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:8080`

## Usage

1. Start both backend and frontend servers
2. Open `http://localhost:8080` in your browser
3. Upload a .pcap or .pcapng file
4. Click "Analyze Network Traffic"
5. View the results including:
   - Total flows detected
   - Attack count and normal traffic count
   - Detailed flow table with predictions
   - Visual charts

## Technologies

- **Backend**: Flask, Python, Scapy, Scikit-learn
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Shadcn UI
- **ML Models**: Logistic Regression, Random Forest, KNN, Naive Bayes

## API Documentation

### POST /api/analyze
Upload and analyze a pcap file.

**Request:**
- Content-Type: multipart/form-data
- Body: file (pcap/pcapng)

**Response:**
```json
{
  "totalFlows": 150,
  "attackCount": 23,
  "normalCount": 127,
  "flows": [
    {
      "id": 1,
      "srcPort": 54321,
      "dstPort": 80,
      "protocol": "TCP",
      "inBytes": 1024,
      "outBytes": 2048,
      "inPackets": 10,
      "outPackets": 20,
      "duration": "1.23",
      "prediction": "Normal"
    }
  ]
}
```

## Notes

- The backend creates a fallback model if no pre-trained model is found
- Large pcap files may take time to process
- Maximum file size: 100MB


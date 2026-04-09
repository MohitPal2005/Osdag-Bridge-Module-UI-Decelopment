# Osdag Bridge Module - Web UI Development 🌉

**Developer:** Mohit Pal  
**Task:** Osdag Bridge Module - Web UI Development

## 📌 Project Overview
This repository contains the full-stack web-based Graphical User Interface for the Osdag Bridge Design Module. It was built following strict FOSSEE design constraints to simulate a robust, desktop-style engineering application within a browser. 

The application features a decoupled architecture using **React.js** for the frontend and a **Django REST Framework** backend to securely handle environmental data via an SQLite database.

## ✨ Key Features
* **Strict Visual Architecture:** Overrode standard responsive web grids with rigid Flexbox layouts to enforce a permanent 40/60 input-to-image desktop split.
* **FOSSEE UI Nomenclature:** Fully compliant with requested color-coding (Blue dropdowns, Orange checkboxes, Yellow action buttons, Purple informational text).
* **Live IRC Validation:** Real-time state listeners actively prevent submission of spans outside 20m–45m or skew angles exceeding ±15° per IRC 24 (2010).
* **Dynamic Math Engine:** Features a reactive "Modify Additional Geometry" module that automatically calculates the required number of girders based on overall bridge width, spacing, and overhang inputs.
* **🚀 Extra Credit Achieved (+20%):** Successfully migrated the provided PDF reference tables into a relational SQLite database. The Django backend exposes a REST endpoint that the React frontend queries asynchronously to populate precise Basic Wind Speed, Seismic Zone Factors, and Shade Air Temperatures.

## 🛠️ Tech Stack
**Frontend:**
* React.js (Hooks & State Management)
* Material-UI (MUI) Component Library
* Axios (API calls)

**Backend:**
* Python / Django
* Django REST Framework (DRF)
* SQLite3 Database
* Django-CORS-Headers

---

## ⚙️ Local Installation & Setup
To run this application locally, you will need to start both the Django backend server and the React frontend development server.

### 1. Backend Setup (Django)
Navigate to the backend directory and set up the Python environment:
```bash
cd backend
python -m venv osdag_env

# Activate the virtual environment
# On Windows:
osdag_env\Scripts\activate
# On Mac/Linux:
source osdag_env/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the backend API server
python manage.py runserver
```

### 2. Frontend Setup (React)
```bash
cd frontend

# Install Node dependencies
npm install

# Start the development server
npm start
```

### 📂 Project Structure
```
osdag_bridge_task/
│
├── backend/                   # Django REST API
│   ├── api/                   # API logic and routing
│   ├── bridge_backend/        # Main Django configuration
│   ├── db.sqlite3             # Pre-populated FOSSEE environmental data
│   └── requirements.txt       # Python dependencies
│
├── frontend/                  # React UI Client
│   ├── public/                # Static assets (Bridge Reference Image)
│   ├── src/
│   │   ├── App.js             # Main layout and layout enforcement
│   │   ├── BasicInputs.js     # State management, UI, and Math Engine
│   │   └── index.js           # React entry point
│   └── package.json           # Node dependencies
│
└── README.md
```

## 🎥 Video Demonstration
Click the image below to watch a full walkthrough of the UI, FOSSEE constraints, and the custom database Extra Credit implementation:

[![Osdag Bridge UI Demo](https://img.youtube.com/vi/OYH9qDPCdgA/maxresdefault.jpg)](https://youtu.be/OYH9qDPCdgA)
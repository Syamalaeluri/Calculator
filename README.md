# 📱 Modern Pastel UI Web Calculator


A full-stack, responsive web application that provides a beautiful, high-contrast calculator interface. Built with a robust Python/Flask backend and an expertly crafted frontend featuring solid pastel aesthetics, multi-layered SVG background animations, and custom Dark/Light mode theme switching.

---

## 🎯 Project Objective
The goal of this project was to design and implement a fully functional calculator application that flawlessly bridges backend computation with premium, mobile-first frontend aesthetics. The architecture strictly separates mathematical logic (Flask/Python) from client-side rendering, ensuring graceful error handling and an immersive user experience.

## 🚀 Live Demo
👉 https://calculator-qlxq.onrender.com/

🎥 **Demo Video (Google Drive):**  
👉 https://drive.google.com/file/d/1UKwmLk-iL_2x__4wFAVPuY0lyA4KJVJs/view
---

## ✨ Key Features

*   **Premium GUI & Animations:** Leverages pure CSS3 constraints to render a 5-layer animated backdrop utilizing raw SVGs and floating bezier wave blobs, dropping heavy `0 20px 40px rgba(0,0,0,0.15)` layout shadows specifically matched to physical iOS widget standards.
*   **Dual-Theme Architecture (Light/Dark Mode):** Implements dynamic CSS variables to perfectly swap between a vibrant "Light Peach/Pink" theme and a luxurious deep "Dark Pink / Magenta" aesthetic, comprehensively preserving text contrast ratios.
*   **Session Calculation History:** Features a fully automated sliding context drawer that persistently records recent mathematical operations securely.
*   **Backend Error Handling:** Fully protects users against mathematically invalid states (e.g., Division by Zero) through routed Flask exception handling.
*   **Responsive Mobile-First Design:** The application dynamically restructures its grid logic and panel behaviors to provide an identical premium experience on both ultra-wide desktops and mobile screens.

---

## 🛠️ Technology Stack

*   **Backend Framework:** Python 3, Flask
*   **Frontend Structure:** HTML5
*   **Frontend Styling:** CSS3 (Variables, Gradients, Filters, SVGs, Keyframe Animations)
*   **Interactivity:** Vanilla JavaScript
*   **Assets:** FontAwesome Icons

---

## 🚀 Detailed Setup & Run Instructions

Follow these instructions exactly to deploy and evaluate the calculator application locally on your machine.

### Prerequisites
Before running the project, ensure you have the following installed on your system:
*   [Python 3.8+](https://www.python.org/downloads/)
*   `pip` (Python package manager, usually installed by default with Python)

### Step 1: Access the Project Directory
Navigate to the root directory where the project files are stored.
```bash
cd Calculator
```

### Step 2: Set Up a Virtual Environment (Recommended)
It is highly recommended to isolate the project dependencies using a Python virtual environment to avoid conflicts.
**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```
**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
Install all the required Python packages (such as Flask) mapped under the `requirements.txt` file.
```bash
pip install -r requirements.txt
```

### Step 4: Run the Flask Server
Boot up the internal Python Flask development server to host the application.
```bash
python app.py
```
*Wait for the terminal to output a message indicating the server is actively running (typically on port 5000).*

### Step 5: Access the Application
Open any modern web browser (Chrome, Firefox, Edge, Safari) and navigate directly to the local host address to interact with the project:
➡️ **[http://127.0.0.1:5000](http://127.0.0.1:5000)**

---

## 📂 Project Structure

```text
Calculator/
│
├── app.py                 # Core routing, math computations, and history logic
├── requirements.txt       # Project dependency constraints
├── README.md              # Detailed project documentation
│
├── static/
│   └── style.css          # Comprehensive CSS layout grids, theme variables, and keyframe loops
│
└── templates/
    └── index.html         # Frontend DOM layout, interactive menus, and SVG vector structures
```

---

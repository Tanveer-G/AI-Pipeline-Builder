# How to Run the Project (Frontend + Backend)

## Prerequisites
- Node.js (v18 or later recommended)
- Python 3.9+
- npm or yarn
- pip

---

## Backend Setup (FastAPI)

```bash
cd backend
pip install fastapi uvicorn networkx
uvicorn main:app --reload
````

If `uvicorn` is not available globally:

```bash
python -m uvicorn main:app --reload
```

Backend will run at:

```
http://localhost:8000
```

---

## Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

Frontend will run at:

```
http://localhost:3000
```

---

## Using the Application

1. Open the frontend in your browser
2. Build a pipeline using nodes
3. Click **Submit / Validate Pipeline**
4. View node count, edge count, and DAG validation result

```

---

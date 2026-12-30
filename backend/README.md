# Unicuts Salon — Backend API (Phase 4.1 Foundation)

A clean, modular **Python + FastAPI** backend foundation for the **Unicuts Salon Management System**.  
This phase sets up only the application skeleton, environment configuration, CORS, initial endpoints, and automated tests — **no database, authentication, or booking logic is connected yet**.

---

## Architecture & Folder Structure

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app factory, CORS middleware, root route
│   ├── core/
│   │   ├── __init__.py
│   │   └── config.py        # pydantic-settings configuration loader
│   ├── api/
│   │   ├── __init__.py
│   │   └── v1/
│   │       ├── __init__.py
│   │       └── router.py    # Versioned /api/v1 routes (/health)
│   ├── models/              # Future SQLAlchemy ORM models
│   ├── schemas/             # Future Pydantic request/response schemas
│   ├── services/            # Future business logic layer
│   └── db/                  # Future PostgreSQL engine & session setup
├── tests/
│   ├── __init__.py
│   └── test_health.py       # Automated pytest checks for / and /api/v1/health
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

---

## Python Requirements

- **Python 3.11+** recommended (tested with Python 3.13)
- `pip` and `venv` (included with standard Python installations)

---

## Setup & Run (Windows PowerShell)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8000
```

> If PowerShell blocks activation scripts, run:
> `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`
> or invoke Python directly via `.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000`.

---

## Setup & Run (macOS / Linux Terminal)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

---

## Available Endpoints (Phase 4.1)

| Method | Path | Response |
| :--- | :--- | :--- |
| `GET` | `/` | `{"message": "Welcome to Unicuts Salon API"}` |
| `GET` | `/api/v1/health` | `{"status": "healthy", "service": "Unicuts Salon API"}` |
| `GET` | `/docs` | Interactive Swagger UI documentation |
| `GET` | `/redoc` | Alternative ReDoc documentation |

---

## Running Automated Tests

With the virtual environment activated inside `backend/`:

```bash
pytest -v
```

---

## Stopping the Server

Press **`Ctrl + C`** in the terminal where Uvicorn is running.  
To leave the virtual environment afterwards, run `deactivate`.

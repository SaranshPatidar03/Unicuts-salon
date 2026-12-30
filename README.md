# Unicuts Salon Management System

**Look Fresh, Feel Confident** — *Hair | Skin | Grooming*  
A full-stack luxury salon website, appointment booking flow, and management platform built for **Unicuts Salon** (*Shop No. 1, The New Door Society*).

---

## Features

### Public Website (`/`)
- Luxury black, gold, and cream visual design with selective glassmorphism and layered shadow/elevation tokens
- Hero showcasing actual salon branding and tagline
- All 7 salon services (*Haircut & Styling*, *Beard Grooming*, *Facials & Cleanups*, *Hair Spa & Hair Care*, *Threading & Waxing*, *Manicure & Pedicure*, *Detan & Skin Care*) with category filter chips
- **Special Combo Offers:** Men's Combo (`₹649`) & Women's Combo (`₹799`)
- Why Choose Us highlights, Gallery with fullscreen lightbox, clearly labeled sample Customer Reviews, Contact section with clickable `tel:` links, and Footer

### Multi-Step Appointment Booking (`/book`)
- 6-step responsive booking flow: **Service/Combo → Stylist (demo data) → Date & Time (demo availability) → Customer Details (with Indian mobile validation) → Review → Booking Preview**
- Preselection from homepage service/combo buttons (`/book?type=combo&id=...`, `/book?type=service&id=...`)
- Clear preview-only confirmation (no database submitted yet) with clickable `tel:` salon call buttons (`+91 98966 11331`, `+91 86900 21331`)

### Admin Dashboard Prototype (`/admin`)
- Collapsible sidebar covering **Dashboard**, **Appointments**, **Customers**, **Staff**, **Services**, **Combo Offers**, **Gallery**, **Reviews**, **Revenue**, and **Settings**
- Interactive KPI cards, pure-SVG Weekly Appointments & Revenue Trend charts, simulated appointment actions, catalog CRUD, and review moderation — all clearly labeled demo data

### Backend API Foundation (`backend/`)
- Modular **FastAPI** application (`Unicuts Salon API` v1.0.0)
- `pydantic-settings` environment configuration with explicit CORS (`http://localhost:3000`, no wildcards)
- Initial database-free endpoints: `GET /`, `GET /api/v1/health`, and interactive Swagger docs at `/docs`
- Automated `pytest` suite covering root and health endpoints

> **Current Phase:** Frontend + Backend Foundation (Phase 4.1). PostgreSQL database connection, Alembic migrations, authentication, and frontend-to-backend integration are planned for upcoming phases.

---

## Technology Stack

- **Frontend (`unicuts-salon/`):** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Backend (`backend/`):** Python 3.11+, FastAPI, Uvicorn, Pydantic / pydantic-settings, SQLAlchemy & Alembic (future integration), pytest, httpx

---

## Project Folder Structure

```text
Unicuts-salon/
├── unicuts-salon/           # Next.js frontend (/, /book, /admin)
│   ├── public/images/       # Local salon, service, gallery & demo staff imagery
│   └── src/
│       ├── app/             # App Router pages (/, /book, /admin)
│       ├── components/      # Reusable homepage, booking & admin components
│       ├── data/            # Centralized salon, services, combos & demo data
│       ├── hooks/           # Booking state hook
│       ├── lib/             # Booking service abstraction & validation
│       └── types/           # TypeScript interfaces
├── backend/                 # Python + FastAPI backend foundation
│   ├── app/
│   │   ├── main.py          # App factory, CORS & root endpoint
│   │   ├── core/config.py   # Environment configuration
│   │   ├── api/v1/router.py # Versioned API routes (/health)
│   │   ├── models/          # Reserved for SQLAlchemy models
│   │   ├── schemas/         # Reserved for Pydantic schemas
│   │   ├── services/        # Reserved for business logic
│   │   └── db/              # Reserved for PostgreSQL engine/session
│   ├── tests/               # pytest test suite
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
├── .gitignore
└── README.md
```

---

## Frontend Setup (`unicuts-salon/`)

### Windows PowerShell
```powershell
cd unicuts-salon
npm.cmd install
npm.cmd run dev
```

### macOS / Linux Terminal
```bash
cd unicuts-salon
npm install
npm run dev
```

Open:
- Homepage: `http://localhost:3000`
- Booking Flow: `http://localhost:3000/book`
- Admin Prototype: `http://localhost:3000/admin`

Useful checks:
```bash
npm run lint
npm run build
```

---

## Backend Setup (`backend/`)

### Windows PowerShell
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8000
```

### macOS / Linux Terminal
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Verify:
- Root: `http://localhost:8000/`
- Health: `http://localhost:8000/api/v1/health`
- Swagger UI: `http://localhost:8000/docs`

Run tests:
```bash
pytest -v
```

*(See [`backend/README.md`](./backend/README.md) for detailed backend instructions.)*

---

## GitHub Collaboration Workflow

Recommended branch structure for two developers:

- **`main`** — Stable, verified code
- **`frontend-development`** — Frontend UI, booking flow, and admin interface work
- **`backend-development`** — FastAPI backend, database models, migrations, and API endpoints

### Basic Workflow
1. Pull latest changes from `main`:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Switch to your working branch (create once if needed):
   ```bash
   # Backend developer (macOS)
   git checkout -b backend-development

   # Frontend developer (Windows)
   git checkout -b frontend-development
   ```
3. Commit and push your branch:
   ```bash
   git add .
   git commit -m "feat(backend): describe your change"
   git push -u origin backend-development
   ```
4. Open a **Pull Request** on GitHub into `main` for review before merging.

---

## Environment & Security Notes

- Never commit `.env` files, database passwords, API keys, or access tokens.
- Copy `backend/.env.example` → `backend/.env` for local development.

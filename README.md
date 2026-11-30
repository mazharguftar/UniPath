<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/Flask-3.0-blue?style=for-the-badge&logo=flask" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-green?style=for-the-badge&logo=supabase" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" />
</p>

<h1 align="center">🎓 UniPath</h1>
<p align="center"><strong>Pakistan's most comprehensive university admission & entry test preparation platform</strong></p>
<p align="center">
  Helping Pakistani students navigate admissions, predict merit, discover scholarships,<br/>
  and prepare for ECAT, MDCAT, NET, NAT — all in one place.
</p>

---

## 📌 What is UniPath?

UniPath is a full-stack web application built for Pakistani students who are preparing for university admissions. The platform addresses the most common pain points students face — scattered information, confusing merit calculations, and lack of structured entry test preparation — by bringing everything into a single, beautifully designed product.

**Who is it for?**
- FSc / A-Level / O-Level students applying to Pakistani universities
- Students preparing for ECAT, MDCAT, NAT, NET, or university-specific tests
- Students looking for scholarships (merit-based, need-based, provincial, federal)
- Parents and counsellors who help students with the admission process

**What problem does it solve?**

| Problem | UniPath Solution |
|---|---|
| Students don't know their admission chances | Admission predictor with university-specific aggregate formulas |
| Merit lists are scattered across 200+ university websites | Centralized, searchable merit list database |
| Scholarship information is hard to find and track | Curated scholarship hub with deadline alerts |
| Entry test preparation has no structure | Topic-wise MCQ bank with mastery tracking and weak-area analysis |
| Students don't know which test to appear in | Smart test recommendation based on academic background |

---

## ⚙️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | Next.js 16 (App Router) | React framework with SSR and file-based routing |
| **Styling** | Tailwind CSS v4 | Utility-first CSS |
| **Animations** | Framer Motion | Smooth, production-grade UI animations |
| **Icons** | Lucide React | Consistent icon library |
| **Forms** | React Hook Form + Zod | Type-safe form validation |
| **State** | Zustand | Lightweight global state management |
| **Data Fetching** | TanStack Query | Server state, caching, and background refetching |
| **Backend** | Python Flask | Lightweight REST API server |
| **Auth** | PyJWT + bcrypt | Stateless JWT authentication with hashed passwords |
| **Database** | Supabase (PostgreSQL) | Managed Postgres with 6-module relational schema |
| **ORM** | psycopg2 (raw SQL) | Direct PostgreSQL queries via stored functions |
| **Frontend Host** | Vercel | Zero-config Next.js deployment |
| **Backend Host** | Render | Python web service with auto-deploy from GitHub |

---

## ✨ Core Features

### 🏛️ University Finder
Search and filter 200+ Pakistani universities by province, city, sector (public/private), type (engineering, medical, arts), and department. Each university profile includes description, contact info, departments, entry test requirements, and aggregate formulas.

### 📊 Admission Predictor
Students enter their Matric marks, FSc marks, and entry test score. The system fetches the university's official aggregate formula and calculates the student's percentage — then compares it against historical closing merits to give a data-driven admission probability.

### 🏆 Merit List Database
Historical closing merit data for universities and departments, filterable by year, seat type (open, self-finance, reserved), and department. Students can see merit trends to make informed decisions.

### 💰 Scholarship Hub
A curated database of merit-based, need-based, provincial, and federal scholarships with open/closed status, deadlines, eligibility criteria, required documents, and direct apply links. Includes Supabase deadline tracking with auto-close when deadlines pass.

### 📝 Entry Test Preparation
Topic-wise MCQ bank for ECAT, MDCAT, NAT, and NET. Students get:
- Difficulty-tagged MCQs (Easy / Medium / Hard)
- Detailed solutions and short tricks
- Topic mastery tracking (WEAK → NEUTRAL → GOOD → STRONG)
- Dynamic mock tests weighted by subject structure
- Weak-area identification and focused practice sessions

### 🧮 Merit Calculator
A standalone tool where students can manually input marks and instantly see their aggregate for any university — without needing an account.

### 🔔 Smart Notifications
Deduplication-aware notification system (no duplicate alerts within 24 hours) across IN_APP, EMAIL, and SMS channels for admission deadlines, scholarship openings, and merit list releases.

### 🔐 Secure Authentication
- bcrypt password hashing (12 rounds)
- JWT access + refresh token pair stored in HttpOnly cookies
- Brute-force protection: account locks for 15 minutes after 5 failed login attempts in 15 minutes
- Role-based access control: Student, Admin, SuperAdmin
- 2FA enforcement for Admin and SuperAdmin roles
- Full security event log (brute force, unauthorized role changes)

---

## 📁 Project Structure

```
unipath/
│
├── app/                            # Next.js App Router
│   ├── page.tsx                    # Landing / Welcome page
│   ├── login/
│   │   └── page.tsx                # Login page
│   ├── signup/
│   │   └── page.tsx                # Signup page
│   └── dashboard/                  # Protected area (requires auth)
│       ├── page.tsx                # Dashboard home
│       ├── universities/           # University search & profiles
│       ├── admission/              # Admission predictor tool
│       ├── scholarships/           # Scholarship hub
│       ├── merit/                  # Historical merit lists
│       ├── tests/                  # Merit aggregate calculator
│       ├── prep/                   # Entry test MCQ practice
│       ├── saved/                  # Bookmarked items
│       └── settings/               # Profile & account settings
│
├── components/
│   ├── auth/                       # Login and Signup form components
│   ├── dashboard/                  # Sidebar, Topbar, stat widgets
│   ├── landing/                    # Hero section, Features, Footer
│   ├── prep/                       # MCQ cards, mastery bar, timer
│   └── ui/                         # Shared UI primitives
│
├── lib/
│   ├── api.ts                      # Axios instance + TanStack Query hooks
│   ├── auth.ts                     # JWT helpers, session management
│   ├── schemas.ts                  # Zod validation schemas
│   ├── store.ts                    # Zustand global auth store
│   └── utils.ts                    # General utility functions
│
├── app.py                          # Flask backend — all API routes
├── config.py                       # Flask config (dev / prod)
├── extensions.py                   # Flask extensions (db, bcrypt, cors)
├── models/
│   └── user_model.py               # SQLAlchemy User + Role models
├── routes/
│   └── auth_routes.py              # /api/auth/* endpoints
├── utils/
│   └── validators.py               # Server-side input validators
│
├── requirements.txt                # Python dependencies
├── render.yaml                     # Render.com deployment config
├── vercel.json                     # Vercel deployment config
├── .env.example                    # Backend environment template
└── .env.local.example              # Frontend environment template
```

---

## 🗄️ Database Schema Overview

The PostgreSQL schema is organized into 6 modules:

| Module | Tables | Description |
|---|---|---|
| **01 — Core** | `users`, `roles`, `provinces`, `locations`, `university` | Foundation: users, auth, roles, geography |
| **02 — Academic** | `departments`, `entry_test`, `admission`, `scholarship`, `merit_list`, `university_aggregate` | University academics, admissions, merit, scholarships |
| **03 — User Profile** | `user_academic_profile`, `user_academic_records`, `user_bookmarks`, `leaderboard` | Student marks, interests, bookmarks |
| **04 — MCQ & Test Prep** | `mcqs`, `subject`, `topic`, `mock_tests`, `user_mcq_progress`, `user_topic_mastery` | Full MCQ system with mastery tracking |
| **05 — Community** | `post`, `comment_`, `like_`, `notification` | Community posts, comments, smart notifications |
| **06 — Triggers** | 12 database triggers + 6 helper functions | Auto-close deadlines, brute-force lock, mastery recalculation, role guards |

The schema includes **12 PostgreSQL triggers** that handle business logic at the database level (admission deadline auto-close, scholarship auto-close, topic mastery recalculation, account lockout, role change logging, 2FA enforcement).

---

## 🚀 Local Development Setup

### Prerequisites

- Node.js 20+ and npm / pnpm
- Python 3.11+
- A free [Supabase](https://supabase.com) account with your SQL schema applied

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/unipath.git
cd unipath
```

---

### 2. Backend Setup (Flask)

```bash
# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
```

Open `.env` and fill in your Supabase credentials:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.YOUR_REF.supabase.co:5432/postgres
JWT_SECRET_KEY=generate-a-random-64-char-string-here
SECRET_KEY=another-random-secret
FLASK_ENV=development
FRONTEND_URL=http://localhost:3000
```

```bash
# Start the Flask server
python app.py
# → API running at http://localhost:5000
# → Health check: http://localhost:5000/api/health
```

---

### 3. Frontend Setup (Next.js)

```bash
# Install dependencies (from project root)
npm install

# Set up environment variables
cp .env.local.example .env.local
```

Open `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

```bash
# Start the development server
npm run dev
# → App running at http://localhost:3000
```

---

## ☁️ Deployment

### Database → Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Navigate to **SQL Editor**
3. Paste and run the schema files in order: `01_core_tables.sql` → `02_university_academic.sql` → `03_user_profile.sql` → `04_mcq_test_system.sql` → `05_community.sql` → `06_triggers.sql`
4. Go to **Settings → Database → Connection string → URI** and copy your connection string

---

### Backend → Render

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → **New → Web Service**
3. Connect your GitHub repository
4. Configure the service:

| Setting | Value |
|---|---|
| **Environment** | Python 3 |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `gunicorn app:app` |

5. Add the following environment variables in Render's dashboard:

```
DATABASE_URL   = postgresql://postgres:...@db.xxx.supabase.co:5432/postgres
JWT_SECRET_KEY = your-64-char-random-secret
SECRET_KEY     = another-random-secret
FLASK_ENV      = production
FRONTEND_URL   = https://your-app.vercel.app
```

6. Deploy → Copy your Render service URL (e.g., `https://unipath-api.onrender.com`)

---

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import your GitHub repository
3. Framework will auto-detect as **Next.js**
4. Add this environment variable:

```
NEXT_PUBLIC_API_URL = https://unipath-api.onrender.com
```

5. Click **Deploy**

---

## 🔌 API Reference

### Authentication

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/auth/signup` | ❌ | Register a new student account |
| `POST` | `/api/auth/login` | ❌ | Authenticate and receive JWT tokens |
| `POST` | `/api/auth/logout` | ✅ | Clear auth cookies and invalidate session |
| `POST` | `/api/auth/refresh` | ✅ (refresh token) | Obtain a new access token |
| `GET` | `/api/auth/me` | ✅ | Get the authenticated user's profile |
| `POST` | `/api/auth/password-strength` | ❌ | Check password strength score |

### Universities

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/universities` | ❌ | List and search universities (supports filters: province, sector, type, search query) |
| `GET` | `/api/universities/:id` | ❌ | Get a single university's full profile |
| `GET` | `/api/universities/:id/departments` | ❌ | List departments offered by a university |
| `GET` | `/api/filter-options` | ❌ | Get dropdown data for province, sector, type filters |

### Scholarships

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/scholarships` | ❌ | List open scholarships (filterable by type, province) |
| `GET` | `/api/scholarships/:id` | ❌ | Get scholarship details |

### Merit Lists

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/merit-lists` | ❌ | Query historical merit data (filter by uni, dept, year) |
| `GET` | `/api/formulas` | ❌ | Fetch aggregate formulas for a university and department |

### Admission & Scholarship Prediction

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/predict-admission` | ✅ | Calculate admission probability using the university's formula |
| `POST` | `/api/predict-scholarship` | ✅ | Check eligibility against scholarship criteria |

### Entry Test Prep

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/tests` | ❌ | List all entry tests (ECAT, MDCAT, NAT, NET, etc.) |
| `GET` | `/api/subjects` | ❌ | Get subjects and chapters for a test |
| `GET` | `/api/mcqs` | ✅ | Fetch MCQs filtered by subject, chapter, difficulty |
| `POST` | `/api/mock-test/generate` | ✅ | Generate a dynamic mock test weighted by subject structure |
| `POST` | `/api/mcq-progress` | ✅ | Record a student's MCQ attempt and trigger mastery recalculation |
| `GET` | `/api/mastery` | ✅ | Get topic mastery summary for the authenticated student |

### Chatbot

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/chat` | ❌ | Rule-based chatbot for admission and test FAQs |

---

## 🗺️ User Flow

```
Landing Page  /
  ↓  "Get Started"
Signup  /signup
  ↓  Account created → auto-login → JWT set in HttpOnly cookie
Dashboard  /dashboard
  │
  ├── University Finder  /dashboard/universities
  │     Search by name, filter by province / sector / type
  │     → Click university → full profile + departments + tests
  │
  ├── Admission Predictor  /dashboard/admission
  │     Enter Matric, FSc, Entry Test scores
  │     Select university + department + year
  │     → Instant aggregate % + comparison with closing merit
  │
  ├── Scholarship Hub  /dashboard/scholarships
  │     Browse open scholarships, filter by type and province
  │     → Bookmark for later → Apply via official link
  │
  ├── Merit Lists  /dashboard/merit
  │     Historical closing merits by university and department
  │     → Filter by year and seat type
  │
  ├── Merit Calculator  /dashboard/tests
  │     Manual aggregate calculator (no account needed for tool)
  │
  ├── Entry Test Prep  /dashboard/prep
  │     Choose test → select subjects → practice MCQs
  │     → Real-time mastery tracking (WEAK / NEUTRAL / GOOD / STRONG)
  │     → Take a dynamic mock test → see detailed score breakdown
  │
  ├── Saved Items  /dashboard/saved
  │     All bookmarked universities, admissions, scholarships, MCQs
  │
  └── Settings  /dashboard/settings
        Update profile, change password, manage notifications
```

---

## 🔐 Security Architecture

| Layer | Mechanism |
|---|---|
| **Password Storage** | bcrypt with 12 rounds (14 in production) — never stored in plaintext |
| **Authentication** | JWT access token (1 hour) + refresh token (30 days) in HttpOnly, SameSite cookies |
| **Brute Force Protection** | Account locked for 15 minutes after 5 failed login attempts (enforced by DB trigger) |
| **Role Guards** | Only SuperAdmin can assign Admin/SuperAdmin roles — enforced at trigger level |
| **2FA** | Mandatory for Admin and SuperAdmin accounts before role assignment |
| **Input Validation** | Server-side validation on all endpoints; email, password, and name checked via regex and length rules |
| **CORS** | Restricted to the configured `FRONTEND_URL` origin; credentials required |
| **Security Log** | All brute-force events, unauthorized role change attempts, and suspicious inputs logged to `security_log` |

---

## 🌍 Environment Variables

### Backend (`.env`)

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | Full Supabase PostgreSQL connection URI |
| `JWT_SECRET_KEY` | ✅ | Secret for signing JWT tokens — use a random 64-char string |
| `SECRET_KEY` | ✅ | Flask session secret |
| `FLASK_ENV` | ✅ | `development` or `production` |
| `FRONTEND_URL` | ✅ | Allowed CORS origin (e.g., `https://your-app.vercel.app`) |

### Frontend (`.env.local`)

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | ✅ | Base URL of the Flask backend API |

---

## 🤝 Contributing

Contributions are welcome and appreciated. If you would like to improve UniPath:

1. **Fork** this repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes with a clear message: `git commit -m "feat: add scholarship deadline reminder"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a **Pull Request** with a description of what you changed and why

Please follow existing code conventions and ensure new API routes include proper validation and error handling.

---

## 📄 License

This project is licensed under the **MIT License** — you are free to use, modify, and distribute it with attribution.

---

<p align="center">
  Built with ❤️ for Pakistani students — by developers who believe every student deserves a fair shot at their dream university.
</p>

# UniPath — Pakistan University Admission Platform

Full-stack app for Pakistani students to find universities, scholarships, merit lists, and predict admission chances.

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, Tailwind CSS v4, Framer Motion, Lucide React |
| Backend | Python Flask, psycopg2, PyJWT, bcrypt |
| Database | Supabase PostgreSQL |
| Hosting | Vercel (frontend) + Render (backend) |

## Project Structure
```
unipath/
├── app/                        # Next.js App Router
│   ├── page.tsx                # Landing/Welcome page
│   ├── login/page.tsx          # Login page
│   ├── signup/page.tsx         # Signup page
│   └── dashboard/              # Protected dashboard
│       ├── page.tsx            # Dashboard home
│       ├── universities/       # University finder
│       ├── admission/          # Admission predictor
│       ├── scholarships/       # Scholarship hub
│       ├── merit/              # Merit lists
│       ├── tests/              # Merit calculator
│       ├── ai/                 # Entry test prep
│       ├── saved/              # Bookmarks
│       └── settings/           # Account settings
├── components/
│   ├── auth/                   # Login, Signup forms
│   ├── dashboard/              # Sidebar, Navbar, widgets
│   ├── landing/                # Hero, Features, Footer
│   ├── prep/                   # Entry test prep components
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── api.ts                  # Frontend API client
│   ├── auth.ts                 # Auth helpers (JWT storage)
│   └── utils.ts                # Utilities
├── app.py                      # Flask backend (ALL routes)
├── requirements.txt            # Python dependencies
├── render.yaml                 # Render deploy config
├── vercel.json                 # Vercel deploy config
├── .env.example                # Backend env template
└── .env.local.example          # Frontend env template
```

---

## 🚀 Local Development Setup

### 1. Frontend (Next.js)
```bash
# Install dependencies
npm install   # or: pnpm install

# Create .env.local
cp .env.local.example .env.local
# Edit NEXT_PUBLIC_API_URL=http://localhost:5000

# Run dev server
npm run dev
# → Opens at http://localhost:3000
```

### 2. Backend (Flask)
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env
cp .env.example .env
# Fill in your Supabase DB credentials and JWT_SECRET_KEY

# Run Flask
python app.py
# → Runs at http://localhost:5000
```

---

## ☁️ Deployment

### Backend → Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set these settings:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
   - **Environment:** Python 3
5. Add Environment Variables:
   ```
   DB_HOST        = db.xxxx.supabase.co
   DB_PORT        = 5432
   DB_NAME        = postgres
   DB_USER        = postgres
   DB_PASSWORD    = your_password
   JWT_SECRET_KEY = any_random_32_char_string
   FRONTEND_URL   = https://your-app.vercel.app
   ```
6. Deploy → Copy your Render URL (e.g., `https://unipath-api.onrender.com`)

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import from GitHub
3. Framework: **Next.js** (auto-detected)
4. Add Environment Variable:
   ```
   NEXT_PUBLIC_API_URL = https://unipath-api.onrender.com
   ```
5. Deploy

### Database → Supabase

1. Create project at [supabase.com](https://supabase.com)
2. Go to SQL Editor → paste and run your SQL schema files (01–06)
3. Get connection string from Settings → Database → Connection string
4. Use those credentials in your Render env vars

---

## API Routes

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/profile` | Get current user (auth required) |
| POST | `/api/auth/logout` | Logout |

### Universities
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/universities` | List/search universities |
| GET | `/api/universities/:id/departments` | Get university departments |
| GET | `/api/filter-options` | Get filter dropdown data |

### Scholarships
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/scholarships` | List/filter scholarships |
| GET | `/api/scholarships/:id/trends` | Scholarship trends |

### Merit
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/merit-lists` | Merit list data |
| GET | `/api/formulas` | Aggregate formulas |

### Predictions
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/predict-admission` | Calculate admission chance |
| POST | `/api/predict-scholarship` | Scholarship eligibility |

### Chatbot
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/chat` | Rule-based AI chatbot |

---

## User Flow
```
Landing Page (/) 
    ↓ Click "Get Started" / "Sign Up"
Signup (/signup)
    ↓ Account created → auto-login
Dashboard (/dashboard)
    ├── University Finder → search & filter universities
    ├── Admission Predictor → enter marks, get chance %
    ├── Scholarship Hub → browse open scholarships
    ├── Merit Lists → historical closing merits
    ├── Merit Calculator → manual aggregate calculator
    ├── Entry Test Prep → chapters, weakness analysis
    └── Settings → profile management
```

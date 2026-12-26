# ConerAI

**ConerAI** is a multi-tenant AI agent platform for building, configuring, testing, and embedding RAG-powered chat and voice assistants. Business owners can ingest website content and documents, enforce behavioral guardrails, capture and manage leads, and analyze customer conversations from a single dashboard.

---

## Promo Video

[![ConerAI Promo Preview](docs/media/coner-ai-promo-preview.gif)](docs/media/coner-ai-promo.mp4)

---

## Screenshots

| Multi-Tenant Agents | Golden Rules & Dual Mode |
|---|---|
| ![ConerAI Agents Dashboard](docs/media/dashboard-agents.png) | ![Golden Rules and Dual Mode](docs/media/golden-rules-modes.png) |

| Voice Island (STT + TTS) | Lead Management |
|---|---|
| ![Voice Island](docs/media/voice-island.png) | ![Lead Management](docs/media/leads-management.png) |

### One-Line Embed & Deployment

![One-Line Embed and Deployment](docs/media/embed-deploy.png)

---

## Key Features

- **Multi-Tenant Agent Workspace** — Create and manage isolated AI agent projects with per-project API keys, custom colors, welcome messages, and domain whitelists.
- **Knowledge Base & RAG Pipeline** — Inject knowledge from raw text/Q&A, single-page URL scraping, multi-page website crawling with navigation-structure extraction, and document uploads (`PDF`, `DOCX`, `PPTX`, `TXT`, `XLSX` up to 10 MB). Uses local `sentence-transformers` (`all-MiniLM-L6-v2`) embeddings and semantic similarity search.
- **Golden Rules & Dual Agent Modes** — Configure preset guardrails and custom behavioral rules, and toggle between:
  - **Support Mode** — Grounded customer Q&A from your knowledge base.
  - **Acquisition Mode** — Natural lead qualification capturing name, email, phone, and requirements, with optional AI-generated email summaries via Resend.
- **Embeddable Chat Widget (`backend/widget.js`)** — Lightweight, dependency-free script tag embed with SSE token streaming, browser-detected multilingual support (`X-User-Language`), thumbs-up/down feedback, and dual memory modes (`sessionStorage` / `localStorage`).
- **Voice Island** — Cinematic browser-native voice chat overlay built with the Web Speech API (`SpeechRecognition` + `speechSynthesis`), sentence-chunked TTS playback, interrupt handling, and live Web Audio API mic visualization.
- **Testing Sandbox** — In-dashboard chat and Voice Island mirror for testing agent responses before deploying.
- **Lead Management** — Searchable, filterable lead table with status workflow (`New`, `Contacted`, `Qualified`, `Closed`), detailed notes modal, and CSV export.
- **Analytics, Insight Cards & Copilot** — KPI overview charts (Recharts), heuristic insight cards, and **Talk to ConerAI**, a natural-language analytics assistant powered by conversation context.
- **Self-Learning Feedback Loop** — User ratings feed learned patterns back into retrieval, and manual corrections serve high-confidence semantic overrides (`> 0.90` similarity).

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Tailwind CSS, shadcn/UI (Radix), Recharts, Framer Motion, CRACO, React Router 7 |
| **Backend** | FastAPI, Uvicorn, Pydantic v2, LiteLLM (provider-agnostic LLM interface), httpx |
| **Database** | MongoDB (Motor async driver) |
| **Embeddings & RAG** | `sentence-transformers` (`all-MiniLM-L6-v2`), NumPy cosine similarity |
| **Document Parsing** | PyPDF2, python-docx, python-pptx, openpyxl, BeautifulSoup4 |
| **Email (Optional)** | Resend |
| **Embeddable Widget** | Vanilla JavaScript, Server-Sent Events (SSE), Web Speech API, Web Audio API |

---

## Project Structure

```text
ConerAI/
├── backend/
│   ├── server.py                      # FastAPI app, REST/SSE endpoints, RAG pipeline
│   ├── widget.js                      # Standalone embeddable chat & Voice Island widget
│   ├── requirements.txt               # Python dependencies
│   ├── .env.example                   # Backend environment template
│   ├── services/
│   │   ├── llm_service.py             # Provider-agnostic LiteLLM async wrapper
│   │   ├── copilot_service.py         # Talk to ConerAI analytics service
│   │   └── platform_admin_service.py  # Platform-wide metrics aggregation
│   └── workers/
│       ├── email_summary_worker.py    # Async lead conversation summary emails
│       ├── insight_aggregator.py      # Analytics insight card generator
│       └── learning_extraction_worker.py # Feedback-driven RAG pattern extraction
├── docs/
│   └── media/                         # Promo video & README screenshots
└── frontend/
    ├── public/                        # Static assets & HTML entry point
    ├── src/
    │   ├── pages/                     # LandingPage, Dashboard, ProjectDetail, AuthCallback
    │   ├── components/                # 7 project tabs, DashboardLayout, landing sections, UI primitives
    │   └── contexts/                  # AuthContext
    ├── craco.config.js                # CRACO build configuration
    ├── package.json                   # Frontend dependencies & scripts
    └── .env.example                   # Frontend environment template
```

---

## Getting Started

### Prerequisites

- **Python** 3.11+
- **Node.js** 18+ (with `npm` or `yarn`)
- **MongoDB** (local instance or MongoDB Atlas)
- An **LLM API key** supported by LiteLLM (e.g., OpenAI, Gemini, Anthropic, or a local Ollama endpoint)

### 1. Backend Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # Fill in MONGO_URL, DB_NAME, LLM_MODEL, LLM_API_KEY
uvicorn server:app --reload --port 8001
```

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env        # Set REACT_APP_BACKEND_URL=http://localhost:8001
npm install --legacy-peer-deps
npm start
```

### 3. Embedding the Widget

Once your backend is running, drop this single line into any HTML page:

```html
<script
  src="http://localhost:8001/api/widget.js"
  data-project-key="YOUR_PROJECT_API_KEY"
  async
></script>
```

Optional attributes:
- `data-memory-mode="session"` (default) or `"persistent"` (`localStorage`).
- `data-home-url="https://your-site.com"` for the widget footer link.

---

## Environment Variables

See [`backend/.env.example`](backend/.env.example) and [`frontend/.env.example`](frontend/.env.example) for the complete list of configuration keys.

---

## License

This project is shared for portfolio and showcase purposes.

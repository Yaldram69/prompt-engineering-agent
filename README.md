# Prompt Engineering Agent

An intelligent web application that transforms simple English requests into professionally optimized prompts using the most suitable prompt engineering framework — selected automatically.

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## How It Works

```
User Input → Intent Analysis → Framework Selection → Optimized Prompt
   "write    Task: content-     Framework: CO-STAR     "Context: ...
   a blog     creation          Confidence: 87%        Objective: ...
   post"      Complexity: mod   Reason: audience-       Style: ...
                                  facing content         Tone: ...
```

**Three-step pipeline:**

1. **Intent Analysis** — Classifies task type, complexity, and whether a framework is needed
2. **Framework Selection** — Rule-based scoring + LLM tiebreaker picks the best framework from 15 options
3. **Prompt Generation** — Fills the framework template with context-aware, specific values

---

## Features

- **Automatic Framework Selection** — Just type your request; the system picks the optimal framework
- **Manual Mode** — Toggle to manually select from any of the 15 frameworks
- **No-Framework Detection** — Simple tasks (translations, Q&A, definitions) skip framework overhead entirely
- **Pipeline Transparency** — See exactly why each framework was selected with confidence scores
- **Multi-Provider LLM Support** — Works with any OpenAI-compatible API (OpenAI, Anthropic via proxy, vLLM, Ollama, etc.)
- **Copy to Clipboard** — One-click copy of the optimized prompt
- **Dark UI** — Clean, minimal interface

---

## Built-in Frameworks (15)

| Framework | Full Name | Complexity | Best For |
|-----------|-----------|------------|----------|
| **RTF** | Role-Task-Format | Simple | Writing, analysis, summarization |
| **TAG** | Task-Action-Goal | Simple | Writing, planning, productivity |
| **BAB** | Before-After-Bridge | Simple | Copywriting, marketing, storytelling |
| **APE** | Action-Purpose-Expectation | Simple | Writing, analysis, planning |
| **STOKE** | Subject-Task-Output-Key expectations | Simple | Writing, summarization, coding |
| **CARE** | Context-Action-Result-Example | Moderate | Writing, coding, content creation |
| **RACE** | Role-Action-Context-Expectation | Moderate | Writing, analysis, problem-solving |
| **CO-STAR** | Context-Objective-Style-Tone-Audience-Response | Advanced | Copywriting, marketing, communication |
| **COAST** | Context-Objective-Actions-Signals-Tone | Moderate | Planning, strategy, content creation |
| **AIDA** | Attention-Interest-Desire-Action | Moderate | Copywriting, marketing, sales |
| **RISEN** | Role-Instructions-Steps-End goal-Narrowing | Advanced | Coding, problem-solving, planning |
| **CREATE** | Characters-Relationship-Environment-Aim-Tone-Extras | Advanced | Storytelling, creative writing |
| **CRISPE** | Capacity-Role-Insight-Statement-Personality-Experiment | Advanced | Writing, analysis, coding |
| **SCOPE** | Situation-Constraints-Objective-Plan-Execute | Advanced | Planning, strategy, project management |
| **No Framework** | Direct Instruction | None | Translation, Q&A, definitions, calculations |

---

## Project Structure

```
prompt-optimization-agent/
├── backend/
│   ├── api/
│   │   ├── routes.py          # API endpoints
│   │   └── schemas.py         # Request/response models
│   ├── core/
│   │   ├── engine.py          # Main pipeline orchestrator
│   │   ├── intent_analyzer.py # Step 1: Intent classification
│   │   ├── task_classifier.py # Step 2: Framework scoring
│   │   ├── framework_selector.py # Step 3: Best framework pick
│   │   ├── prompt_generator.py   # Step 4: Optimized prompt generation
│   │   └── models.py          # Pydantic data models
│   ├── frameworks/
│   │   ├── library/           # 15 framework JSON definitions
│   │   ├── loader.py          # JSON file loader
│   │   └── registry.py        # In-memory framework registry
│   ├── providers/
│   │   ├── base.py            # Abstract LLM interface
│   │   ├── factory.py         # Provider factory
│   │   └── litellm_provider.py # OpenAI SDK provider
│   ├── config.py              # Settings via pydantic-settings
│   └── main.py                # FastAPI app entry point
├── frontend/
│   └── index.html             # Single-page UI (HTML + CSS + JS)
├── tests/                     # Unit and integration tests
├── .env.example               # Environment variables template
├── .gitignore
├── requirements.txt
└── README.md
```

---

## Quick Start

### Prerequisites

- Python 3.11+
- An OpenAI-compatible API key (OpenAI, bluesminds, or any compatible provider)

### Installation

```bash
# Clone the repository
git clone https://github.com/shayan-mir002/prompt-optimization-agent.git
cd prompt-optimization-agent

# Create virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your API key and base URL
```

### Configure `.env`

```env
OPENAI_API_KEY=your-api-key-here
OPENAI_BASE_URL=https://api.openai.com/v1   # or your provider's URL
ANALYSIS_MODEL=gpt-4o-mini                    # model for intent analysis
GENERATION_MODEL=gpt-4o                       # model for prompt generation
```

### Run

```bash
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

Open **http://localhost:8000** in your browser.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Serve the web UI |
| `POST` | `/api/optimize` | Optimize a prompt |
| `GET` | `/api/frameworks` | List all available frameworks |

### POST `/api/optimize`

**Request:**
```json
{
  "prompt": "write a blog post about AI trends",
  "mode": "automatic",
  "selected_framework": null
}
```

**Response:**
```json
{
  "original_prompt": "write a blog post about AI trends",
  "optimized_prompt": "Context: ...\nObjective: ...\nStyle: ...",
  "framework_used": "CO-STAR",
  "framework_id": "co-star",
  "variables_filled": { "context": "...", "objective": "..." },
  "token_count": 150,
  "reasoning": "Task categories: content-creation ...",
  "steps": [ ... ]
}
```

---

## Adding Custom Frameworks

Drop a JSON file in `backend/frameworks/library/`:

```json
{
  "id": "my-framework",
  "name": "MY",
  "full_name": "My-Custom-Framework",
  "description": "A custom framework for specific use cases.",
  "complexity": "moderate",
  "best_for": ["writing", "analysis"],
  "template": "Task: {{task}}\nGoal: {{goal}}",
  "variables": [
    {"name": "task", "description": "What to do", "required": true},
    {"name": "goal", "description": "Desired outcome", "required": true}
  ],
  "example": "Task: Write a landing page.\nGoal: Increase conversions by 20%.",
  "when_to_use": "When you need a simple task-goal structure."
}
```

Restart the server — it loads automatically.

---

## Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| **Rule-based + LLM hybrid** | Rules handle 90% of framework selection cheaply; LLM tiebreaker for edge cases |
| **Cost-tiered model routing** | Cheap model for analysis, expensive model for generation |
| **Individual JSON files** | Easy to add/modify frameworks without touching code |
| **Inlined CSS/JS** | Zero build step, zero static file serving issues |
| **Pydantic settings** | Type-safe config from `.env` with validation |

---

## Tech Stack

- **Backend:** Python 3.11+, FastAPI, Uvicorn
- **LLM Integration:** OpenAI SDK (compatible with any OpenAI-format API)
- **Validation:** Pydantic v2, pydantic-settings
- **Frontend:** Vanilla HTML, CSS, JavaScript (no frameworks)
- **Config:** python-dotenv + pydantic-settings

---

## License

MIT

---

## Author

**Shayan Mir** — [GitHub](https://github.com/shayan-mir002)

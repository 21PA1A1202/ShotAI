# ShotsAI

ShotsAI is an AI-assisted website generation prototype built with Vue, Express, MongoDB, and FastAPI. It combines a simple chat UI, business onboarding flow, and backend agents that can generate static websites or scaffold full-stack projects from prompts.

## What it does

- Generates AI responses from the frontend chat box through a Gemini-powered backend route.
- Creates and stores business website records in MongoDB, then generates a static site URL for the business.
- Scaffolds full-stack projects by asking one AI agent for file plans and another for file contents.
- Includes a small Python microservice for experiments or future ML/service extensions.

## Project structure

```text
ShotAI/
├── frontend/          Vue 3 + Vite client
├── backend/           Express + TypeScript API and AI generation logic
├── python_service/    FastAPI microservice
└── docker-compose.yml
```

## Tech stack

- Frontend: Vue 3, Vite, TypeScript, lucide-vue-next
- Backend: Node.js, Express, TypeScript, Mongoose, LangChain, Google Gemini
- Python service: FastAPI, Uvicorn
- Dev tooling: Docker Compose

## Key flows

### 1. Chat flow

The frontend chat box sends messages to `POST /api/run`, which calls the Gemini-backed `GoogleAPI` method in the backend.

### 2. Business website creation

The onboarding form posts business details to `POST /api/business/create`. The backend saves the business in MongoDB, generates a website, and returns a public URL for the generated site.

### 3. Full project generation

`POST /api/generate` triggers a project builder that:

1. asks `PromptAgent` for a file plan
2. asks `CodeAgent` to generate each file
3. writes the generated files into `backend/projects/<project-id>`
4. installs dependencies and starts generated frontend/backend processes

## Local development

### Prerequisites

- Node.js 18+ recommended
- npm
- Python 3.10+
- A reachable MongoDB instance
- A valid Google Gemini API key

### Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend starts on `http://localhost:5173`.

### Run the backend

```bash
cd backend
npm install
npm run dev
```

The backend starts on `http://localhost:3001`.

### Run the Python service

```bash
cd python_service
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload --host 0.0.0.0 --port 5000
```

The Python service starts on `http://localhost:5000`.

## Run with Docker Compose

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001`
- Python service: `http://localhost:5000`

## API endpoints

### Backend

- `POST /api/run`  
  Send `{ "message": "..." }` and receive an AI reply.

- `POST /api/business/create`  
  Create a business record and generate a website.

- `POST /api/generate`  
  Trigger full project scaffolding from a prompt currently defined in backend code.

### Python service

- `POST /api/py`  
  Send `{ "message": "..." }` and receive a simple echo response from FastAPI.

## Important notes

- The current backend source hardcodes sensitive credentials, including the Gemini API key and MongoDB connection string. Move these into environment variables before sharing or deploying this project.
- Generated output is written under `backend/projects/` and `backend/generated-sites/`.
- The `/api/generate` route currently uses a fixed prompt in code instead of the request body.
- This repository looks like an active prototype, so expect rough edges and unfinished integration points.

## Suggested next improvements

- Move secrets into `.env` files and load them securely.
- Add request validation for the business creation route.
- Let `/api/generate` accept a dynamic prompt from the client.
- Add tests for backend routes and project generation.
- Add a proper production build/deploy flow.

## License

No license file is currently included in this repository.

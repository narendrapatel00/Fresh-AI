# Fresh AI – Food Quality Analyzer

## Overview
Fresh AI is a full‑stack web application that lets users upload food images and instantly receive AI‑powered freshness, quality, and safety analysis. The app consists of three components:

- **Frontend** – React + Vite with Tailwind, Framer Motion, and Three.js for a premium, animated UI.
- **Backend** – Express server (Node.js) that proxies image uploads to the ML service and stores results in MongoDB (placeholder model included).
- **ML Service** – FastAPI (Python) exposing a `/analyze` endpoint that returns dummy analysis data (replace with a real model later).

## Demo
[Live demo](!) – after deployment you can open the app at the configured URL.

## Tech Stack
| Layer | Technology |
|-------|------------|
| UI    | React, Vite, Tailwind, Framer Motion, Three.js |
| Server| Node.js, Express, CORS, dotenv |
| ML API| FastAPI, Uvicorn, Python |
| DB    | MongoDB (Mongoose model placeholder) |

## Getting Started (Local Development)
```bash
# Clone the repo
git clone https://github.com/narendrapatel00/Fresh-AI.git
cd Fresh-AI

# Frontend
cd frontend
npm install
npm run dev   # http://localhost:5173

# Backend
cd ../backend
npm install
npm run dev   # http://localhost:5000

# ML Service
cd ../ml-service
pip install -r requirements.txt
python main.py   # http://localhost:8000
```

The frontend talks to the backend at `http://localhost:5000` and the backend forwards analysis requests to the ML service at `http://localhost:8000`.

## Deployment
The repository includes a **Docker‑Compose** setup (`docker-compose.yml`) that builds and runs all three services together. To deploy:
1. Install Docker & Docker‑Compose on your host.
2. Run `docker compose up -d`.
3. Expose the frontend port (80) to the internet or use a reverse proxy (Caddy/Nginx) for SSL.

For platform‑specific instructions (Railway, Render, Azure, etc.) see the `deployment_plan.md` artifact in the repo.

## Contributing
Feel free to open issues or pull requests. Follow the conventional commit style and run `npm run lint` / `python -m flake8` before submitting.

## License
MIT – see `LICENSE` file.

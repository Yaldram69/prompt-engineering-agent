from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from backend.api.routes import router as api_router
from backend.api.schemas import OptimizeRequest, OptimizeResponse
from backend.core.engine import Engine

app = FastAPI(title="Prompt Engineering Agent")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = Engine()
app.include_router(api_router, prefix="/api")


@app.get("/")
def serve_frontend() -> FileResponse:
    return FileResponse("frontend/index.html")


@app.get("/styles.css")
def serve_styles() -> FileResponse:
    return FileResponse("frontend/styles.css")


@app.get("/script.js")
def serve_script() -> FileResponse:
    return FileResponse("frontend/script.js")


@app.post("/api/optimize", response_model=OptimizeResponse)
def optimize(request: OptimizeRequest):
    result = engine.optimize(request.prompt, request.mode, request.selected_framework)
    return OptimizeResponse(**result)

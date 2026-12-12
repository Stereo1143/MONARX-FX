from pathlib import Path
from fastapi import FastAPI
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="MONARX FX Academy",
    description="MONARX FX Academy web application",
    version="0.1.0",
)

@app.get("/health")
async def health():
    return {"status": "ok", "service": "MONARX FX Academy"}

@app.get("/api/status")
async def api_status():
    return JSONResponse({
        "project": "MONARX FX Academy",
        "status": "prototype",
        "message": "Backend is running. Authentication, subscriptions and Telegram integration are not connected yet."
    })

@app.get("/")
async def home():
    return FileResponse(BASE_DIR / "index.html")

# Serve the prototype's CSS, JavaScript and other public files.
app.mount("/", StaticFiles(directory=str(BASE_DIR), html=True), name="static")

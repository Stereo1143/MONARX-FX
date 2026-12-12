import os
from pathlib import Path
from contextlib import asynccontextmanager

import httpx
from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).resolve().parent
BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")
RENDER_URL = os.getenv("RENDER_EXTERNAL_URL", "").rstrip("/")
WEBHOOK_PATH = "/telegram/webhook"

async def telegram_call(method: str, payload: dict):
    if not BOT_TOKEN:
        return {"ok": False, "description": "TELEGRAM_BOT_TOKEN is not configured"}
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/{method}"
    async with httpx.AsyncClient(timeout=20) as client:
        response = await client.post(url, json=payload)
        response.raise_for_status()
        return response.json()

async def send_message(chat_id: int, text: str, keyboard=None):
    payload = {"chat_id": chat_id, "text": text}
    if keyboard:
        payload["reply_markup"] = keyboard
    return await telegram_call("sendMessage", payload)

@asynccontextmanager
async def lifespan(app: FastAPI):
    if BOT_TOKEN and RENDER_URL:
        try:
            result = await telegram_call(
                "setWebhook",
                {"url": f"{RENDER_URL}{WEBHOOK_PATH}"}
            )
            print("Telegram webhook setup:", result.get("ok", False))
        except Exception as exc:
            print("Telegram webhook setup failed:", str(exc))
    else:
        print("Telegram webhook not configured: check TELEGRAM_BOT_TOKEN and RENDER_EXTERNAL_URL")
    yield

app = FastAPI(title="MONARX FX Academy", lifespan=lifespan)

@app.get("/health")
async def health():
    return {"status": "ok", "service": "MONARX FX Academy"}

@app.get("/api/status")
async def api_status():
    return {
        "service": "MONARX FX Academy",
        "telegram_configured": bool(BOT_TOKEN),
        "webhook_url_configured": bool(RENDER_URL),
    }

@app.post(WEBHOOK_PATH)
async def telegram_webhook(request: Request):
    update = await request.json()
    message = update.get("message") or update.get("edited_message")
    if not message:
        return {"ok": True}

    chat = message.get("chat", {})
    chat_id = chat.get("id")
    text = (message.get("text") or "").strip()

    if not chat_id:
        return {"ok": True}

    if text.startswith("/start"):
        reply = (
            "Добро пожаловать в MONARX FX Academy! 🎓\n\n"
            "Здесь будут учебные материалы по 10 уровням. "
            "Это образовательный проект, не сервис торговых сигналов.\n\n"
            "Команды:\n"
            "/courses — список учебных уровней\n"
            "/help — помощь"
        )
        await send_message(chat_id, reply)
    elif text.startswith("/courses"):
        reply = (
            "📚 MONARX FX Academy: 10 уровней\n\n"
            "1. Основы финансовых рынков\n"
            "2. Введение в Forex\n"
            "3. Японские свечи\n"
            "4. Основы технического анализа\n"
            "5. Поддержка и сопротивление\n"
            "6. Введение в Smart Money\n"
            "7. Структура рынка: BOS, CHoCH, FVG\n"
            "8. Управление рисками\n"
            "9. План и дисциплина\n"
            "10. Итоговый модуль\n\n"
            "Уроки и платный доступ подключим на следующих этапах."
        )
        await send_message(chat_id, reply)
    elif text.startswith("/help"):
        await send_message(chat_id, "Доступные команды: /start, /courses, /help")
    else:
        await send_message(chat_id, "Используй /start, чтобы открыть меню MONARX FX Academy.")

    return {"ok": True}

@app.get("/")
async def home():
    index_file = BASE_DIR / "index.html"
    if index_file.exists():
        return FileResponse(index_file)
    return JSONResponse({"service": "MONARX FX Academy", "status": "ok"})

app.mount("/", StaticFiles(directory=str(BASE_DIR), html=True), name="static")

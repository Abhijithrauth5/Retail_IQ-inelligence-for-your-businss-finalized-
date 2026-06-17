"""
Vercel Python serverless entrypoint for the RetailIQ FastAPI backend.

Vercel's Python runtime detects the ASGI `app` variable exported here and
serves it as a serverless function. All application routes live in
`backend/server.py` and are already namespaced under the `/api` prefix.
"""
import os
import sys
from pathlib import Path

# Make the sibling `backend/` package importable from the serverless function.
ROOT_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = ROOT_DIR / "backend"
sys.path.insert(0, str(BACKEND_DIR))

from server import app  # noqa: E402  (path setup must run first)

# Expose the ASGI app for the Vercel Python runtime.
app = app

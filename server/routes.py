from __future__ import annotations

from aiohttp import web

from .env_service import get_env

_registered = False


def register_routes() -> None:
    global _registered
    if _registered:
        return

    try:
        from server import PromptServer
    except Exception:
        return

    routes = PromptServer.instance.routes

    @routes.get("/smart-align/env")
    async def get_smart_align_env(_: web.Request) -> web.Response:
        return web.json_response(get_env())

    _registered = True

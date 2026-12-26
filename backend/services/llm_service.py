"""Provider-agnostic async LLM service built on LiteLLM."""
import os
import logging
from typing import AsyncIterator, Dict, List, Optional

import litellm

logger = logging.getLogger(__name__)


def _get_llm_config() -> Dict[str, Optional[str]]:
    """Read LLM configuration lazily from environment variables."""
    return {
        "model": os.environ.get("LLM_MODEL", "openai/gpt-4o-mini"),
        "api_key": os.environ.get("LLM_API_KEY") or os.environ.get("OPENAI_API_KEY"),
        "api_base": os.environ.get("LLM_API_BASE") or None,
    }


async def chat_completion(
    messages: List[Dict[str, str]],
    model: Optional[str] = None,
    api_key: Optional[str] = None,
    api_base: Optional[str] = None,
) -> str:
    """Send a non-streaming chat completion request and return the text content."""
    cfg = _get_llm_config()
    kwargs: Dict = {
        "model": model or cfg["model"],
        "messages": messages,
        "api_key": api_key or cfg["api_key"],
    }
    resolved_base = api_base or cfg["api_base"]
    if resolved_base:
        kwargs["api_base"] = resolved_base

    response = await litellm.acompletion(**kwargs)
    return response.choices[0].message.content or ""


async def chat_completion_stream(
    messages: List[Dict[str, str]],
    model: Optional[str] = None,
    api_key: Optional[str] = None,
    api_base: Optional[str] = None,
) -> AsyncIterator[str]:
    """Stream chat completion tokens asynchronously."""
    cfg = _get_llm_config()
    kwargs: Dict = {
        "model": model or cfg["model"],
        "messages": messages,
        "api_key": api_key or cfg["api_key"],
        "stream": True,
    }
    resolved_base = api_base or cfg["api_base"]
    if resolved_base:
        kwargs["api_base"] = resolved_base

    response = await litellm.acompletion(**kwargs)
    async for chunk in response:
        delta = chunk.choices[0].delta
        if hasattr(delta, "content") and delta.content:
            yield delta.content

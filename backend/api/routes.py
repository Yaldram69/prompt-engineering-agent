from fastapi import APIRouter

from backend.frameworks.registry import FrameworkRegistry

router = APIRouter()
registry = FrameworkRegistry()


@router.get("/")
def health_check():
    return {"status": "ok"}


@router.get("/frameworks")
def list_frameworks():
    return {"frameworks": registry.get_all()}

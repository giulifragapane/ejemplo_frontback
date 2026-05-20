"""
Engine PostgreSQL y creación de tablas SQLModel.
"""

from sqlmodel import SQLModel, create_engine

from app.core.config import settings
from app.modules.usuarios.model import Usuario  # noqa: F401 — registra metadata
from app.modules.categorias.model import Categoria  # noqa: F401

engine = create_engine(settings.DATABASE_URL, echo=False)


def create_all_tables() -> None:
    SQLModel.metadata.create_all(engine)

"""
Router CRUD de categorías — rutas protegidas por JWT.
"""

from typing import Annotated

from fastapi import APIRouter, Depends, status

from app.core.deps import get_current_active_user
from app.core.uow import UnitOfWork, get_uow
from app.modules.usuarios.model import Usuario
from app.modules.categorias.model import CategoriaCreate, CategoriaPublic, CategoriaUpdate
from app.modules.categorias.service import CategoriaService

router = APIRouter(prefix="/api/v1/categorias", tags=["categorias"])


@router.get("/", response_model=list[CategoriaPublic])
def list_categorias(
    _user: Annotated[Usuario, Depends(get_current_active_user)],
    uow: Annotated[UnitOfWork, Depends(get_uow)],
):
    with uow:
        return CategoriaService(uow).list_all()


@router.get("/{categoria_id}", response_model=CategoriaPublic)
def get_categoria(
    categoria_id: int,
    _user: Annotated[Usuario, Depends(get_current_active_user)],
    uow: Annotated[UnitOfWork, Depends(get_uow)],
):
    with uow:
        return CategoriaService(uow).get_by_id(categoria_id)


@router.post("/", response_model=CategoriaPublic, status_code=status.HTTP_201_CREATED)
def create_categoria(
    cat_in: CategoriaCreate,
    _user: Annotated[Usuario, Depends(get_current_active_user)],
    uow: Annotated[UnitOfWork, Depends(get_uow)],
):
    with uow:
        return CategoriaService(uow).create(cat_in)


@router.patch("/{categoria_id}", response_model=CategoriaPublic)
def update_categoria(
    categoria_id: int,
    cat_in: CategoriaUpdate,
    _user: Annotated[Usuario, Depends(get_current_active_user)],
    uow: Annotated[UnitOfWork, Depends(get_uow)],
):
    with uow:
        return CategoriaService(uow).update(categoria_id, cat_in)


@router.delete("/{categoria_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_categoria(
    categoria_id: int,
    _user: Annotated[Usuario, Depends(get_current_active_user)],
    uow: Annotated[UnitOfWork, Depends(get_uow)],
):
    with uow:
        CategoriaService(uow).delete(categoria_id)

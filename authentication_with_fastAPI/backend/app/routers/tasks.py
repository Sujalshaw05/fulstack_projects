
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.task import Task
from app.models.user import User, RoleEnum
from app.schemas.task import TaskIn, TaskUpdate
from app.dependencies.auth import get_current_user

router = APIRouter(prefix="/api/v1/tasks", tags=["Tasks"])

@router.post("/", status_code=201)
def create_task(data: TaskIn, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    task = Task(**data.model_dump(), owner_id=user.id)
    db.add(task)
    db.commit()
    return {"message": "Task created", "id": task.id}

@router.get("/")
def list_tasks(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    if user.role == RoleEnum.admin:
        return db.query(Task).all()
    return db.query(Task).filter(Task.owner_id == user.id).all()

@router.get("/{task_id}")
def get_task(task_id: str, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.owner_id != user.id and user.role != RoleEnum.admin:
        raise HTTPException(status_code=403, detail="Not allowed")
    return task

@router.patch("/{task_id}")
def update_task(task_id: str, data: TaskUpdate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.owner_id != user.id and user.role != RoleEnum.admin:
        raise HTTPException(status_code=403, detail="Not allowed")
    for field, val in data.model_dump(exclude_unset=True).items():
        setattr(task, field, val)
    db.commit()
    return {"message": "Task updated"}

@router.delete("/{task_id}")
def delete_task(task_id: str, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.owner_id != user.id and user.role != RoleEnum.admin:
        raise HTTPException(status_code=403, detail="Not allowed")
    db.delete(task)
    db.commit()
    return {"message": "Task deleted"}

from fastapi import FastAPI
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Project
from app.schemas import ProjectCreate

app = FastAPI(title="TheCERP API")


@app.get("/")
def home():
    return {"message": "TheCERP API is running"}


@app.post("/projects")
def create_project(project: ProjectCreate):
    db: Session = SessionLocal()

    new_project = Project(
        project_code=project.project_code,
        project_name=project.project_name,
        client_name=project.client_name,
        division=project.division,
        sub_division=project.sub_division,
        agreement_number=project.agreement_number,
        date_of_start=project.date_of_start,
        stipulated_date_of_completion=project.stipulated_date_of_completion,
        actual_date_of_completion=project.actual_date_of_completion,
        estimated_cost=project.estimated_cost,
        tendered_cost=project.tendered_cost,
        cost_index=project.cost_index,
        percentage_above_below=project.percentage_above_below,
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    db.close()

    return {"status": "success", "id": new_project.id}

@app.get("/projects")
def get_projects():
    db = SessionLocal()
    try:
        projects = db.query(Project).all()
        return projects
    finally:
        db.close()

@app.put("/projects/{project_id}")
def update_project(project_id: int, project: ProjectCreate):
    db: Session = SessionLocal()
    try:
        existing = db.query(Project).filter(Project.id == project_id).first()

        if not existing:
            return {"status": "error", "message": "Project not found"}

        existing.project_code = project.project_code
        existing.project_name = project.project_name
        existing.client_name = project.client_name
        existing.division = project.division
        existing.sub_division = project.sub_division
        existing.agreement_number = project.agreement_number
        existing.date_of_start = project.date_of_start
        existing.stipulated_date_of_completion = project.stipulated_date_of_completion
        existing.actual_date_of_completion = project.actual_date_of_completion
        existing.estimated_cost = project.estimated_cost
        existing.tendered_cost = project.tendered_cost
        existing.cost_index = project.cost_index
        existing.percentage_above_below = project.percentage_above_below

        db.commit()
        db.refresh(existing)

        return {"status": "success", "id": existing.id}
    finally:
        db.close()


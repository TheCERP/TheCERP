from fastapi import FastAPI
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine
from app.models import Base, Project

Base.metadata.create_all(bind=engine)

app = FastAPI(title="TheCERP API")


@app.get("/")
def root():
    return {"message": "TheCERP backend is running"}


# Create project
@app.post("/projects")
def create_project(project: dict):
    db: Session = SessionLocal()

    new_project = Project(
        project_name=project["project_name"],
        client_name=project["client_name"],
        location=project["location"]
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    db.close()

    return {"status": "success", "id": new_project.id}


# Get all projects
@app.get("/projects")
def get_projects():
    db: Session = SessionLocal()

    projects = db.query(Project).all()

    data = [
        {
            "id": p.id,
            "project_name": p.project_name,
            "client_name": p.client_name,
            "location": p.location
        }
        for p in projects
    ]

    db.close()
    return data


# Search projects
@app.get("/projects/search")
def search_projects(name: str):
    db: Session = SessionLocal()

    projects = db.query(Project).filter(
        Project.project_name.ilike(f"%{name}%")
    ).all()

    data = [
        {
            "id": p.id,
            "project_name": p.project_name,
            "client_name": p.client_name,
            "location": p.location
        }
        for p in projects
    ]

    db.close()
    return data


# Get single project
@app.get("/projects/{project_id}")
def get_project(project_id: int):
    db: Session = SessionLocal()

    project = db.query(Project).filter(Project.id == project_id).first()

    db.close()

    if not project:
        return {"error": "Project not found"}

    return {
        "id": project.id,
        "project_name": project.project_name,
        "client_name": project.client_name,
        "location": project.location
    }


# Update project
@app.put("/projects/{project_id}")
def update_project(project_id: int, project_data: dict):
    db: Session = SessionLocal()

    project = db.query(Project).filter(Project.id == project_id).first()

    if not project:
        db.close()
        return {"error": "Project not found"}

    project.project_name = project_data["project_name"]
    project.client_name = project_data["client_name"]
    project.location = project_data["location"]

    db.commit()
    db.refresh(project)
    db.close()

    return {"status": "updated"}


# Delete project
@app.delete("/projects/{project_id}")
def delete_project(project_id: int):
    db: Session = SessionLocal()

    project = db.query(Project).filter(Project.id == project_id).first()

    if not project:
        db.close()
        return {"error": "Project not found"}

    db.delete(project)
    db.commit()
    db.close()

    return {"status": "deleted"}


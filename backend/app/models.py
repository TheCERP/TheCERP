from sqlalchemy import Column, Integer, String, Float
from app.database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    project_name = Column(String, nullable=False)
    client_name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    budget = Column(Float, default=0)
    status = Column(String, default="Planning")


from sqlalchemy import Column, Integer, String, Float
from app.database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)

    project_code = Column(String, unique=True, nullable=False)
    project_name = Column(String, nullable=False)
    client_name = Column(String, nullable=False)

    division = Column(String, default="")
    sub_division = Column(String, default="")
    agreement_number = Column(String, default="")

    date_of_start = Column(String, default="")
    stipulated_date_of_completion = Column(String, default="")
    actual_date_of_completion = Column(String, default="")

    estimated_cost = Column(Float, default=0)
    tendered_cost = Column(Float, default=0)
    cost_index = Column(Float, default=0)
    percentage_above_below = Column(Float, default=0)

    status = Column(String, default="Planning")


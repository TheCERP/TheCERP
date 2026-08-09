from pydantic import BaseModel


class ProjectCreate(BaseModel):
    project_code: str
    project_name: str
    client_name: str

    division: str = ""
    sub_division: str = ""
    agreement_number: str = ""

    date_of_start: str = ""
    stipulated_date_of_completion: str = ""
    actual_date_of_completion: str = ""

    estimated_cost: float = 0
    tendered_cost: float = 0
    cost_index: float = 0
    percentage_above_below: float = 0


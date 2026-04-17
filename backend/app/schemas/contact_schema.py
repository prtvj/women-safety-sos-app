from pydantic import BaseModel

class ContactBase(BaseModel):
    name: str
    phone_number: str
    relation: str

class ContactCreate(ContactBase):
    pass

class ContactResponse(ContactBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

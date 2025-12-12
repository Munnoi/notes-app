"""
Pydantic Models Module
This module defines the data models/schemas for our notes application
Pydantic provides data validation and serialization
"""

# Import Pydantic's BaseModel for creating data models
from pydantic import BaseModel, Field

# Import Optional for fields that may not always be present
from typing import Optional

# Import datetime for timestamp fields
from datetime import datetime


class NoteBase(BaseModel):
    """
    Base Note Model
    Contains the common fields shared by create and response models
    """
    # Title of the note - required field
    title: str = Field(..., min_length=1, max_length=100, description="Title of the note")

    # Content/body of the note - required field
    content: str = Field(..., min_length=1, description="Content of the note")


class NoteCreate(NoteBase):
    """
    Note Create Model
    Used when creating a new note
    Inherits title and content from NoteBase
    """
    pass  # No additional fields needed for creation


class NoteUpdate(BaseModel):
    """
    Note Update Model
    Used when updating an existing note
    All fields are optional since we might only update some fields
    """
    # Optional title - only updated if provided
    title: Optional[str] = Field(None, min_length=1, max_length=100)

    # Optional content - only updated if provided
    content: Optional[str] = Field(None, min_length=1)


class NoteResponse(NoteBase):
    """
    Note Response Model
    Used when returning note data to the client
    Includes the MongoDB document ID and timestamps
    """
    # MongoDB document ID (converted from ObjectId to string)
    id: str = Field(..., description="Unique identifier for the note")

    # Timestamp when the note was created
    created_at: datetime = Field(..., description="Creation timestamp")

    # Timestamp when the note was last updated
    updated_at: datetime = Field(..., description="Last update timestamp")

    class Config:
        """
        Pydantic configuration
        from_attributes allows the model to read data from ORM objects
        """
        from_attributes = True

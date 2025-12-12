"""
Main FastAPI Application Module
This is the entry point for our Notes API
It defines all the API routes and configures the application
"""

# Import FastAPI framework
from fastapi import FastAPI, HTTPException, status

# Import CORS middleware to allow cross-origin requests from React frontend
from fastapi.middleware.cors import CORSMiddleware

# Import our Pydantic models for request/response validation
from models import NoteCreate, NoteUpdate, NoteResponse

# Import our CRUD operations
from crud import create_note, get_all_notes, get_note_by_id, update_note, delete_note

# Import List type for response model
from typing import List

# Create FastAPI application instance
# title and description appear in the auto-generated API docs
app = FastAPI(
    title="Notes API",
    description="A simple REST API for managing notes built with FastAPI and MongoDB",
    version="1.0.0"
)

# Configure CORS (Cross-Origin Resource Sharing)
# This allows our React frontend to communicate with the API
app.add_middleware(
    CORSMiddleware,
    # Allow requests from React development server
    # In production, replace with your actual frontend URL
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    # Allow credentials (cookies, authorization headers)
    allow_credentials=True,
    # Allow all HTTP methods (GET, POST, PUT, DELETE, etc.)
    allow_methods=["*"],
    # Allow all headers
    allow_headers=["*"],
)


@app.get("/", tags=["Root"])
async def root():
    """
    Root endpoint - Health check
    Returns a welcome message to verify the API is running
    """
    return {"message": "Welcome to the Notes API! Visit /docs for API documentation."}


@app.post("/notes", response_model=NoteResponse, status_code=status.HTTP_201_CREATED, tags=["Notes"])
async def create_new_note(note: NoteCreate):
    """
    Create a new note

    - **title**: Title of the note (required, 1-100 characters)
    - **content**: Content of the note (required)

    Returns the created note with ID and timestamps
    """
    # Call CRUD function to create the note
    created_note = await create_note(note)
    return created_note


@app.get("/notes", response_model=List[NoteResponse], tags=["Notes"])
async def read_all_notes():
    """
    Get all notes

    Returns a list of all notes sorted by creation date (newest first)
    """
    # Call CRUD function to get all notes
    notes = await get_all_notes()
    return notes


@app.get("/notes/{note_id}", response_model=NoteResponse, tags=["Notes"])
async def read_note(note_id: str):
    """
    Get a specific note by ID

    - **note_id**: The unique identifier of the note

    Returns the note if found, otherwise returns 404 error
    """
    # Call CRUD function to get the note
    note = await get_note_by_id(note_id)

    # If note not found, raise HTTP 404 exception
    if note is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Note with id {note_id} not found"
        )

    return note


@app.put("/notes/{note_id}", response_model=NoteResponse, tags=["Notes"])
async def update_existing_note(note_id: str, note: NoteUpdate):
    """
    Update an existing note

    - **note_id**: The unique identifier of the note
    - **title**: New title (optional)
    - **content**: New content (optional)

    Returns the updated note if found, otherwise returns 404 error
    """
    # Call CRUD function to update the note
    updated_note = await update_note(note_id, note)

    # If note not found, raise HTTP 404 exception
    if updated_note is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Note with id {note_id} not found"
        )

    return updated_note


@app.delete("/notes/{note_id}", status_code=status.HTTP_204_NO_CONTENT, tags=["Notes"])
async def delete_existing_note(note_id: str):
    """
    Delete a note

    - **note_id**: The unique identifier of the note to delete

    Returns 204 No Content on success, 404 if note not found
    """
    # Call CRUD function to delete the note
    deleted = await delete_note(note_id)

    # If note not found, raise HTTP 404 exception
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Note with id {note_id} not found"
        )

    # Return None for 204 No Content response
    return None


# Entry point for running the application directly
if __name__ == "__main__":
    import uvicorn

    # Run the application with uvicorn
    # host="0.0.0.0" makes it accessible from other machines
    # port=8000 is the default FastAPI port
    # reload=True enables auto-reload on code changes (development only)
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

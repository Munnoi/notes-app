"""
CRUD Operations Module
This module contains all database operations for notes
CRUD = Create, Read, Update, Delete
"""

# Import ObjectId for MongoDB document IDs
from bson import ObjectId

# Import datetime for timestamps
from datetime import datetime

# Import our database collection
from database import notes_collection

# Import our Pydantic models
from models import NoteCreate, NoteUpdate


def note_helper(note) -> dict:
    """
    Helper function to convert MongoDB document to dictionary
    MongoDB uses ObjectId which needs to be converted to string for JSON serialization

    Args:
        note: MongoDB document

    Returns:
        dict: Formatted note dictionary with string ID
    """
    return {
        "id": str(note["_id"]),  # Convert ObjectId to string
        "title": note["title"],
        "content": note["content"],
        "created_at": note["created_at"],
        "updated_at": note["updated_at"],
    }


async def create_note(note_data: NoteCreate) -> dict:
    """
    Create a new note in the database

    Args:
        note_data: NoteCreate model with title and content

    Returns:
        dict: The created note with ID and timestamps
    """
    # Get current timestamp for created_at and updated_at
    current_time = datetime.utcnow()

    # Prepare the document to insert
    note_dict = {
        "title": note_data.title,
        "content": note_data.content,
        "created_at": current_time,
        "updated_at": current_time,
    }

    # Insert the document into MongoDB
    # insert_one() returns an InsertOneResult with the inserted_id
    result = await notes_collection.insert_one(note_dict)

    # Fetch the newly created document to return it
    new_note = await notes_collection.find_one({"_id": result.inserted_id})

    # Return the formatted note
    return note_helper(new_note)


async def get_all_notes() -> list:
    """
    Retrieve all notes from the database

    Returns:
        list: List of all notes, sorted by creation date (newest first)
    """
    notes = []

    # find() returns a cursor, we iterate over it asynchronously
    # sort by created_at in descending order (-1)
    async for note in notes_collection.find().sort("created_at", -1):
        notes.append(note_helper(note))

    return notes


async def get_note_by_id(note_id: str) -> dict | None:
    """
    Retrieve a single note by its ID

    Args:
        note_id: String representation of the MongoDB ObjectId

    Returns:
        dict | None: The note if found, None otherwise
    """
    # Validate that the ID is a valid ObjectId format
    if not ObjectId.is_valid(note_id):
        return None

    # Find the document by its _id
    note = await notes_collection.find_one({"_id": ObjectId(note_id)})

    # Return formatted note or None if not found
    if note:
        return note_helper(note)
    return None


async def update_note(note_id: str, note_data: NoteUpdate) -> dict | None:
    """
    Update an existing note

    Args:
        note_id: String representation of the MongoDB ObjectId
        note_data: NoteUpdate model with optional title and content

    Returns:
        dict | None: The updated note if found, None otherwise
    """
    # Validate ObjectId format
    if not ObjectId.is_valid(note_id):
        return None

    # Check if the note exists
    existing_note = await notes_collection.find_one({"_id": ObjectId(note_id)})
    if not existing_note:
        return None

    # Build update dictionary with only provided fields
    # exclude_unset=True ensures we only include fields that were actually set
    update_data = note_data.model_dump(exclude_unset=True)

    # Only proceed if there's something to update
    if update_data:
        # Add updated_at timestamp
        update_data["updated_at"] = datetime.utcnow()

        # Update the document
        # $set operator updates only the specified fields
        await notes_collection.update_one(
            {"_id": ObjectId(note_id)},
            {"$set": update_data}
        )

    # Fetch and return the updated document
    updated_note = await notes_collection.find_one({"_id": ObjectId(note_id)})
    return note_helper(updated_note)


async def delete_note(note_id: str) -> bool:
    """
    Delete a note from the database

    Args:
        note_id: String representation of the MongoDB ObjectId

    Returns:
        bool: True if deleted successfully, False otherwise
    """
    # Validate ObjectId format
    if not ObjectId.is_valid(note_id):
        return False

    # Delete the document
    # delete_one() returns a DeleteResult with deleted_count
    result = await notes_collection.delete_one({"_id": ObjectId(note_id)})

    # Return True if a document was deleted
    return result.deleted_count > 0

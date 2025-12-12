"""
Database Configuration Module
This module handles the MongoDB connection using Motor (async MongoDB driver)
"""

# Import Motor for async MongoDB operations
from motor.motor_asyncio import AsyncIOMotorClient

# Import os and dotenv to load environment variables
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Get MongoDB URL from environment variables
# Default to localhost if not specified
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")

# Get database name from environment variables
DATABASE_NAME = os.getenv("DATABASE_NAME", "notes_app")

# Create MongoDB client instance
# This client will be used throughout the application
client = AsyncIOMotorClient(MONGODB_URL)

# Get reference to our database
# This creates the database if it doesn't exist
database = client[DATABASE_NAME]

# Get reference to the 'notes' collection
# Collections in MongoDB are like tables in SQL databases
notes_collection = database["notes"]

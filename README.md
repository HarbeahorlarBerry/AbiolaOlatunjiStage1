# Backend Wizards - Stage 1 API

## 🚀 Overview

This project is a REST API that accepts a name, enriches it using external APIs (Genderize, Agify, Nationalize), classifies the data, stores it in a PostgreSQL database, and exposes endpoints to manage profiles.

---

## 🛠 Tech Stack

- Node.js
- Express.js
- PostgreSQL (Aiven)
- Axios
- UUID v7
- dotenv

---

## 🌐 Base URL


http://localhost:5000

# 📦 Installation

```bash
npm install
Run server
npm run dev
🔐 Environment Variables

Create a .env file:

DATABASE_URL=your_aiven_postgres_url
PORT=5000

Database Schema
CREATE TABLE profiles (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,

  gender TEXT,
  gender_probability FLOAT,
  sample_size INT,

  age INT,
  age_group TEXT,

  country_id TEXT,
  country_probability FLOAT,

  created_at TIMESTAMP
);
📡 API ENDPOINTS
1. Create Profile
POST /api/profiles

Creates a profile using external APIs.

Request Body:
{
  "name": "ella"
}
Success Response:
{
  "status": "success",
  "data": {
    "id": "uuid-v7",
    "name": "ella",
    "gender": "female",
    "gender_probability": 0.99,
    "sample_size": 1234,
    "age": 46,
    "age_group": "adult",
    "country_id": "US",
    "country_probability": 0.85,
    "created_at": "2026-04-15T00:00:00Z"
  }
}
Duplicate Response:
{
  "status": "success",
  "message": "Profile already exists",
  "data": { ...existing profile }
}
2. Get Single Profile
GET /api/profiles/:id
Example:
/api/profiles/019d91ce-9576-7155-9eac-f2e489e6257a
Response:
{
  "status": "success",
  "data": { ...profile }
}
Error:
{
  "status": "error",
  "message": "Profile not found"
}
3. Get All Profiles (with Filters)
GET /api/profiles
Query Parameters (optional):
gender
country_id
age_group
Examples:
/api/profiles
/api/profiles?gender=male
/api/profiles?country_id=NG
/api/profiles?age_group=adult
/api/profiles?gender=female&country_id=US
Response:
{
  "status": "success",
  "count": 2,
  "data": [ ...profiles ]
}
4. Delete Profile
DELETE /api/profiles/:id
Example:
/api/profiles/019d91ce-9576-7155-9eac-f2e489e6257a
Success Response:
204 No Content
Error:
{
  "status": "error",
  "message": "Profile not found"
}
⚠️ Error Handling
400 Bad Request
{ "status": "error", "message": "Missing or empty name" }
404 Not Found
{ "status": "error", "message": "Profile not found" }
502 External API Error
{ "status": "error", "message": "Genderize returned an invalid response" }
🔁 External APIs Used
Genderize → https://api.genderize.io
Agify → https://api.agify.io
Nationalize → https://api.nationalize.io
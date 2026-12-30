# Campus Lost & Found

**AMAN · 2500320100156 · CSE 13**

Browse campus reports by keyword, place, type, category and status. Create a report, correct its details, record a claim or return, or remove the report. The dashboard displays current counts from MongoDB.

## Local setup

Install Node.js 24 and start MongoDB locally, or set MONGODB_URI in backend/.env for a dedicated database. From the repository root run

    npm --prefix backend install
    npm --prefix frontend install
    npm --prefix frontend run build
    npm --prefix backend start

Visit http://localhost:5000 on the machine running the backend. The Vite dev server also supports npm --prefix frontend run dev while the API is running. Run node --test backend/validate.test.js to check input validation.

## Deployment

Use the root Dockerfile with the aman-portal branch. For the free demo the local MongoDB collection CampusLostFoundDB.items is temporary. Restarts may erase reports. Set MONGODB_URI privately to use an external MongoDB server.

This is a public learning demo. Anyone can read, edit and delete reports. Only enter fictional contact details.

## API

- GET /api/dashboard returns counts for all reports, lost, found, open and returned.
- GET and POST /api/items list reports and create an open report.
- GET, PUT and DELETE /api/items/:id read, change and remove a single report.

# Features

This project is a small Job Application Tracker built with React. Features include:

- Dashboard: view a grid of job applications with status badges, application source, and applied date.
- Add Application: full form to add applications (company, role, location, salary range, currency, notes).
- Recruiter details: store recruiter name, email, phone, and LinkedIn profile when adding or editing an application.
- Interview scheduling: set interview date/time, interview type, notes, and enable reminders.
- Application details view: view, edit, and delete a single application with organized sections (basic info, recruiter, interview, notes).
- Kanban Board: drag-and-drop applications between statuses (Applied, Screening, Interview, Offer, Rejected) with per-column counts.
- Analytics: summary metrics (total applications, success rate, conversion rate, avg days to interview) and breakdowns by status and source.
- Mock data: demo dataset available in `src/data/mockData.js` for local development and testing.
- API integration: `src/services/jobTrackerApi.js` provides CRUD operations, status updates, and mapping/validation logic for backend API.
- Status mapping & validation: client-side mapping between UI status and API status codes, recruiter/interview validation when saving.
- Loading & empty states: user-friendly messages for loading indicators and empty lists.
- Built with Create React App: standard scripts for development, testing, and production builds.

Files of interest:

- `src/components/Dashboard.js` — dashboard and add form
- `src/components/KanbanBoard.js` — drag/drop kanban workflow
- `src/components/ApplicationDetails.js` — detailed view and edit/delete
- `src/components/Analytics.js` — metrics and simple charts
- `src/services/jobTrackerApi.js` — API client and mappers
- `src/data/mockData.js` — demo seed data

If you want, I can also add a short Usage section with commands to run the app locally.

# TeamSync frontend prototype

A browser based JavaScript prototype for the TeamSync student project team formation concept. It keeps the supplied visual direction and page flow, fixes the profile filename and shared stylesheet path, and adds missing landing, login, and teammate discovery screens.

## Run it

1. Unzip the folder and open it in VS Code.
2. Start a local static server from this folder (for example, the VS Code Live Server extension) and open `index.html`. ES modules need a local server; opening the HTML directly as a `file://` URL may block JavaScript imports.
3. Sign in with the sample account below, or create a new account.

## Demo account

- Email: `sneha@example.com`
- Password: `demo123`

Sample students, three projects, pending requests, messages, and notifications are seeded the first time the app runs. Data is stored in this browser's `localStorage`, so it persists across page refreshes. To reset the demo, open browser developer tools on the local site and run `localStorage.removeItem('teamsync.prototype.v1')`, then refresh.

## Included features

- Registration and login with client side validation, logout, and signed-in page routing.
- Profile display and editing for course, year, bio, skills, and interests.
- Project creation, project search/category filtering, and project details.
- Teammate search by name, skill, or interest; skill filtering; request sending.
- Pending request acceptance or rejection, with team membership updates on accepted project requests.
- Team listing and per-project team chat with messages saved locally.
- Notifications for requests and messages, unread indicator, and mark all as read.
- Responsive shared layout and navigation across the pages.

## File map

- `index.html`, `login.html`, `register.html`
- `dashboard.html`, `profile.html`, `discover.html`, `projects.html`, `requests.html`, `teams.html`, `messages.html`, `notifications.html`
- `css/style.css`
- `js/app.js` renders the page-specific interface and handles UI actions.
- `js/storage.js` seeds demo content and provides the storage adapter.

The adapter exposes async methods for authentication, profiles, projects, requests, messages, and notifications. Replace those methods with `fetch()` calls to Express REST endpoints while preserving their method signatures. The UI currently uses a local mock session and localStorage; it does not provide secure authentication.

## Backend work still required

- Express API routes, request validation, and server side authorization.
- MongoDB schemas and persistence for users, projects, memberships, requests, messages, and notifications.
- Password hashing, JWT issuance/refresh, secure token storage, and protected API routes.
- Real time or polling based message delivery, deployment configuration, and production security review.

Client side storage is for demonstration only. Never use it to store real passwords or sensitive user data.

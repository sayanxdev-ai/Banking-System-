# Corporate Banking Portal

## Publish this project from GitHub

The repository includes a GitHub Actions workflow that builds the React client and publishes it with GitHub Pages. Push the repository to the `main` branch, then enable Pages in **Settings → Pages → Build and deployment → GitHub Actions**. The published project will open in browser-demo mode if no backend URL is configured.

For the real Express API, deploy `server` as a web service (for example with `render.yaml`) and set a GitHub Actions repository variable named `VITE_API_URL` to the deployed API origin, such as `https://banking-system-api.onrender.com`. The API URL must not include `/api`. Re-run the Pages workflow after adding or changing the variable.

GitHub Pages can only host the frontend. GitHub cannot by itself run the Express/MongoDB backend; the backend needs a separate Node hosting service.

## Project Overview

Corporate Banking Portal is a 15-module full-stack banking application built for internal enterprise and corporate banking workflows. The interface uses standard Bootstrap 5 components and plain corporate styling.

## Tech Stack

- React 18 functional components, Hooks, Context, and React Router
- Bootstrap 5 via CDN
- Node.js and Express
- MongoDB and Mongoose
- Vite

## 15 Modules

1. User Registration
2. User Login and Logout
3. Main Dashboard
4. Account Summary
5. Internal Fund Transfer
6. External Fund Transfer (ACH)
7. Bill Payment
8. Transaction History
9. Download Statements
10. Profile Management
11. Change Password
12. Beneficiary Management
13. Loan Application
14. Fixed Deposit Creation
15. Customer Support Tickets

## 30 Validation Scenarios

### Login/Auth (5)
1. Valid login
2. Invalid user
3. Invalid password
4. Empty fields
5. Locked account

### Transfers (10)
6. Valid internal transfer
7. Insufficient funds
8. Invalid account number
9. Negative amount
10. Zero amount
11. Exceeds daily limit
12. Same account transfer
13. Inactive beneficiary
14. Invalid external routing
15. Success message

### Bill Pay (5)
16. Valid bill payment
17. Invalid biller
18. Duplicate payment
19. Invalid amount
20. Past due date

### Profile/Beneficiary (5)
21. Update name
22. Invalid phone
23. Delete active beneficiary
24. Add duplicate beneficiary
25. Upload invalid file

### Loans/FD/Support (5)
26. Valid loan application
27. Invalid tenure
28. Valid fixed deposit
29. Invalid FD rate
30. Valid support ticket

## Folder Structure

```text
corporate-banking-portal/
├── package.json
├── setup.js
├── README.md
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── main.jsx
│       └── pages.jsx
└── server/
    ├── index.js
    ├── models.js
    ├── routes.js
    ├── seed.js
    └── package.json
```

## Setup

Prerequisites: Node.js 18 or later, npm, and MongoDB.

From the project root:

```bash
npm run setup
npm run seed
npm start
```

`npm run setup` creates the `client` and `server` folders if needed and installs dependencies for the root, client, and server.

The seed command populates accounts and records for all modules. The seed login is:

- Email: `alex.morgan@example.com`
- Password: `Password1!`

The client runs on `http://localhost:3000`; the API runs on `http://localhost:5000`. Set `MONGO_URI` in `server/.env` if MongoDB does not use the default `mongodb://127.0.0.1:27017/corporate_banking`.

## Run API and Client Separately

```bash
cd server
npm start
```

```bash
cd client
npm start
```

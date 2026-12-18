# Banking System – Corporate Banking Portal

Banking System is a modern, responsive corporate banking web application built to organize accounts, transfers, bill payments, transactions, statements, profile management, beneficiaries, loans, fixed deposits, and customer support from a unified interface.

**GitHub Repository:** [https://github.com/sayanxdev-ai/Banking-System-](https://github.com/sayanxdev-ai/Banking-System-)

## About the Project

**Banking System** is a full-stack banking portal developed as an educational and demonstration project. It provides a centralized dashboard for viewing account activity and financial information, managing common banking workflows, and exploring corporate banking services.

The application brings essential banking modules into one platform, including account summaries, internal and external transfers, bill payments, transaction history, downloadable statements, profile settings, beneficiaries, loan applications, fixed deposits, and support tickets.

The current implementation also includes a browser-demo mode for GitHub Pages. Live Express/MongoDB functionality should be deployed separately for full backend-backed operation.

## Technologies Used

| Technology | Application in the Project |
| --- | --- |
| React 18 | Component-based user interface |
| React Router | Application navigation and protected routes |
| Vite | Frontend development and production builds |
| Bootstrap 5 / custom CSS | Responsive styling and layouts |
| Node.js & Express | REST API and backend services |
| MongoDB & Mongoose | Database and data models |
| GitHub Actions | GitHub Pages deployment workflow |
| Git & GitHub | Version control and repository hosting |

## Problem Statement

Corporate banking activities are often distributed across multiple screens and services. Managing accounts, payments, transfers, statements, beneficiaries, and support requests separately can make routine financial operations difficult to organize.

Banking System addresses this challenge by providing a single interface where users can explore account activity and access common corporate banking modules.

## Key Features

- **User Registration and Login:** Registration and login workflow for demo and backend users.
- **Dashboard:** Corporate overview with balances, account metrics, recent activity, and collection analysis.
- **Account Summary:** View available corporate accounts and balances.
- **Internal and External Transfers:** Navigate fund transfer and ACH/wire transfer workflows.
- **Bill Payment:** Submit bill payment requests.
- **Transaction History:** Review account transaction activity.
- **Statements:** Request statements in supported formats.
- **Profile and Password:** Update profile details and change account passwords.
- **Beneficiary Management:** Add, view, and manage beneficiary records.
- **Loan Applications:** Submit corporate loan application information.
- **Fixed Deposits:** Explore fixed deposit creation workflows.
- **Customer Support:** Submit support requests and tickets.
- **Responsive Corporate UI:** Designed for desktop and mobile layouts.

## Dashboard Information

The dashboard provides:

- Consolidated balance overview.
- Active account and recent activity metrics.
- Money collection/receivables analysis.
- Quick action buttons for transfers, bill payment, ACH/wire, and statements.
- Links to loans, fixed deposits, and beneficiaries.
- Recent transactions and account snapshot sections.

## Project Architecture

The project follows a frontend/backend architecture:

- The React client is organized under `client/src`.
- Authentication and application routes are managed by React Router.
- Shared API calls are handled through `client/src/api.js`.
- The Express server provides REST endpoints from `server/index.js`.
- MongoDB/Mongoose routes and models are included under `server`.
- The server can fall back to in-memory routes when MongoDB is unavailable.
- GitHub Pages hosts the built frontend; Express/MongoDB require separate backend hosting.

## Project Structure

```text
Banking-System-/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   ├── pages.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── index.js
│   ├── memoryRoutes.js
│   ├── models.js
│   ├── routes.js
│   ├── seed.js
│   └── package.json
├── .gitignore
├── package.json
├── render.yaml
└── README.md
```

## Installation and Setup

Make sure Node.js 18 or later and npm are installed.

Clone the repository:

```bash
git clone https://github.com/sayanxdev-ai/Banking-System-.git
cd Banking-System-
```

Install all project dependencies:

```bash
npm run setup
```

Optionally seed MongoDB-backed demo data:

```bash
npm run seed
```

Start the frontend and backend together:

```bash
npm start
```

Default local addresses:

```text
Frontend: http://localhost:3000
Backend API: http://localhost:5000
```

Demo seed login:

- Email: `alex.morgan@example.com`
- Password: `Password1!`

To run frontend and backend separately:

```bash
cd server
npm start
```

```bash
cd client
npm start
```

If MongoDB is available, set `MONGO_URI` in `server/.env`. Otherwise, the backend can use its in-memory fallback.

## GitHub Pages Deployment

The repository includes a GitHub Actions workflow for deploying the React frontend:

1. Open the GitHub repository.
2. Go to **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push changes to the `main` branch or run the workflow manually.
5. Open the published Pages URL from the workflow/deployment settings.

If no `VITE_API_URL` repository variable is configured, the production frontend uses browser-demo mode. GitHub Pages cannot run the Express/MongoDB backend.

For the real backend, deploy `server` to a Node-compatible service and set the GitHub Actions repository variable `VITE_API_URL` to the deployed API origin.

## Learning Outcomes

Developing Banking System provides practical experience in React component architecture, React Router, frontend/backend API integration, Express REST services, MongoDB/Mongoose models, responsive interface design, authentication flows, GitHub Actions, GitHub Pages deployment, and full-stack project organization.

## Future Enhancements

Future improvements may include secure production authentication, role-based access control, encrypted and persistent backend storage, real account and transaction providers, audit logs, multi-factor authentication, payment-provider integration, advanced receivables analytics, automated statements, and stronger API validation.

## Developer Information

- **Project Name:** Banking System
- **Project Type:** Corporate/Full-Stack Banking Web Application
- **Frontend:** React, React Router, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB/Mongoose
- **Repository:** [https://github.com/sayanxdev-ai/Banking-System-](https://github.com/sayanxdev-ai/Banking-System-)
- **GitHub Profile:** [https://github.com/sayanxdev-ai](https://github.com/sayanxdev-ai)

## Disclaimer

Banking System is a software development project intended for educational and demonstration purposes. Account balances, transactions, collection figures, and banking actions displayed in the demo should not be treated as verified real financial data or real-world banking transactions.

## License

Refer to the repository for the applicable license information.

---

**Banking System — Organizing Corporate Banking Services Through Technology.**

Developed by **Sayan Sanatan Karmakar**.

# Banking System – Corporate Banking Portal

Banking System is a web-based corporate banking platform designed to organize account information, fund transfers, bill payments, transactions, statements, beneficiaries, loans, fixed deposits, and customer support. It brings essential banking services together through a modern and user-friendly interface.

**GitHub Repository:** [https://github.com/sayanxdev-ai/Banking-System-](https://github.com/sayanxdev-ai/Banking-System-)

## About the Project

**Banking System** is a full-stack corporate banking web application developed to provide an organized platform for accessing and managing banking-related information.

Accounts, payments, transfers, statements, and support requests can be difficult to manage when these resources are handled separately. Banking System aims to bring these services together in one platform.

The application includes account summaries, internal and external transfers, bill payment, transaction history, statements, profile management, beneficiary management, loan applications, fixed deposits, customer support, and a banking dashboard. Browser-demo functionality is available for static hosting, while full REST API functionality is provided through the Express backend.

## Technologies Used

| Technology | Application in the Project |
| --- | --- |
| React 18 | Component-based user interface |
| React Router | Application navigation and protected routes |
| Vite | Frontend development and production builds |
| Bootstrap 5 / Custom CSS | Responsive styling and layouts |
| JavaScript (JSX) | Frontend application logic |
| Node.js & Express | REST API and backend services |
| MongoDB & Mongoose | Database models and persistent data |
| GitHub Actions | GitHub Pages deployment workflow |
| Git & GitHub | Version control and repository hosting |

## Problem Statement

Corporate banking activities such as account review, fund transfers, bill payments, statement requests, beneficiary management, and customer support are often distributed across different screens and services.

Managing these functions separately can make routine banking tasks difficult to access and organize. Banking System addresses this challenge by providing a centralized interface where users can explore account activity and access essential corporate banking workflows.

## Key Features

**Account Summary:** Allows users to view corporate accounts, account types, balances, and active status.

**Dashboard and Analytics:** Provides consolidated balance, account metrics, recent activity, collection analysis, quick actions, and transaction overview.

**Internal and External Transfers:** Provides internal fund transfer and ACH/wire transfer workflows.

**Bill Payment:** Allows users to submit bill payment requests.

**Transaction History:** Displays transaction activity and related details.

**Statements:** Allows users to request statements for selected periods and formats.

**Profile Management:** Supports profile details and account password updates.

**Beneficiary Management:** Allows users to add, view, and manage beneficiary records.

**Loan Applications:** Provides a corporate loan application interface.

**Fixed Deposits:** Provides a fixed deposit creation workflow.

**Customer Support:** Allows users to submit and track support requests.

**User Registration and Login:** Provides registration and login interfaces for demo and backend users.

## Project Architecture

Banking System follows a frontend/backend architecture using React and Express.

The React client is organized inside `client/src` and uses reusable components, React Router routes, application context, and shared API logic. Dashboard components and supporting banking pages are organized in `pages.jsx`, while the application layout and navigation are managed by `App.jsx`.

The Node.js/Express backend provides REST endpoints for authentication and banking operations. MongoDB/Mongoose models and routes support persistent operation, while `memoryRoutes.js` provides an in-memory fallback when MongoDB is unavailable.

The current static deployment includes browser-demo functionality for GitHub Pages. Live banking database connectivity and verified real-world financial integrations should be treated as future enhancements.

## Project Structure

```text
Banking-System-/
│
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
│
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
│
├── server/
│   ├── index.js
│   ├── memoryRoutes.js
│   ├── models.js
│   ├── routes.js
│   ├── seed.js
│   └── package.json
│
├── .gitignore
├── package.json
├── render.yaml
└── README.md
```

## Installation and Setup

Make sure Node.js, npm, and Visual Studio Code are installed.

Clone the repository:

```bash
git clone https://github.com/sayanxdev-ai/Banking-System-.git
```

Open the project folder:

```bash
cd Banking-System-
```

Install project dependencies:

```bash
npm run setup
```

Start the frontend and backend together:

```bash
npm start
```

Open the application in your browser:

```text
Frontend: http://localhost:3000
Backend API: http://localhost:5000
```

To run the frontend and backend separately:

```bash
cd server
npm start
```

```bash
cd client
npm start
```

If MongoDB is available, set `MONGO_URI` in `server/.env`. Otherwise, the backend can use its in-memory fallback.

The demo seed login is:

- Email: `alex.morgan@example.com`
- Password: `Password1!`

To create a production frontend build:

```bash
cd client
npm run build
```

## GitHub Pages Deployment

The repository includes a GitHub Actions workflow for deploying the React frontend.

1. Open the GitHub repository.
2. Go to **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push changes to the `main` branch or run the workflow manually.
5. Open the published Pages URL from the workflow/deployment settings.

If no `VITE_API_URL` repository variable is configured, the production frontend uses browser-demo mode. GitHub Pages cannot run the Express/MongoDB backend.

For the real backend, deploy `server` to a Node-compatible service and set the GitHub Actions repository variable `VITE_API_URL` to the deployed API origin.

## Learning Outcomes

Developing Banking System provides practical experience in React application development, component architecture, React Router, responsive UI design, frontend state management, Express REST APIs, MongoDB/Mongoose models, authentication flows, GitHub Actions, GitHub Pages deployment, and full-stack project organization.

## Future Enhancements

Future improvements may include secure production authentication, role-based access control, persistent database-backed operations, real-time transaction updates, advanced account analytics, multi-factor authentication, automated statements, payment-provider integration, audit logging, and stronger API validation.

## Developer Information

**Project Name:** Banking System  
**Project Type:** Corporate Banking Web Application  
**Frontend:** React, React Router, Vite  
**Backend:** Node.js, Express  
**Database:** MongoDB/Mongoose  
**Repository:** [https://github.com/sayanxdev-ai/Banking-System-](https://github.com/sayanxdev-ai/Banking-System-)  
**GitHub Profile:** [https://github.com/sayanxdev-ai](https://github.com/sayanxdev-ai)

## Disclaimer

Banking System is a software development project intended for educational and demonstration purposes. Account balances, transactions, collection figures, and banking actions displayed in the current implementation should not be treated as verified real financial data or real-world banking transactions.

## License

Refer to the repository for the applicable license information.

---

**Banking System — Organizing Corporate Banking Services Through Technology.**

Developed by **Sayan Sanatan Karmakar**.

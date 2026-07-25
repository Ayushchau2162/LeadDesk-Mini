# LeadDesk Mini

LeadDesk Mini is a full-stack SaaS application designed for lead capture and management. It features a public-facing landing page with a lead submission form and an authenticated admin dashboard for managing leads. This project is built as an assignment for the Digital Heroes Full Stack Development qualification.

## Features

### Public Landing Page
- **Hero Section**: Engaging introduction to the service.
- **Features Section**: Highlights key benefits of LeadDesk Mini.
- **Testimonials**: Social proof from satisfied users.
- **Call to Action (CTA)**: Encourages lead submission.
- **Responsive Design**: Optimized for various devices.
- **Lead Form**: Captures Name, Email, Budget Range, and Message.
  - Client-side and server-side validation.

### Admin Dashboard
- **Authentication**: JWT-based authentication with bcrypt password hashing for secure access.
- **Protected Routes**: Ensures only authenticated administrators can access the dashboard.
- **Lead Management**: Display, search, filter, and update lead statuses.
- **Dashboard Statistics**: Overview of total, new, contacted, and closed leads.
- **Search & Filter**: Search leads by name or email, and filter by status.
- **Status Update**: Easily change lead status (New, Contacted, Closed).
- **Logout**: Secure session termination.

## Tech Stack

### Frontend
- **React 19**: Modern JavaScript library for building user interfaces.
- **Vite**: Fast frontend build tool.
- **React Router**: Declarative routing for React.
- **Axios**: Promise-based HTTP client for the browser and Node.js.
- **React Hook Form**: Performant, flexible and extensible forms with easy-to-use validation.
- **React Hot Toast**: Beautiful, accessible and customizable toast notifications.
- **CSS Modules**: Encapsulated styling for components (no Tailwind or Bootstrap).

### Backend
- **Node.js**: JavaScript runtime for server-side logic.
- **Express.js**: Fast, unopinionated, minimalist web framework for Node.js.
- **MongoDB Atlas**: Cloud-hosted NoSQL database.
- **Mongoose**: MongoDB object data modeling (ODM) for Node.js.
- **JWT Authentication**: JSON Web Tokens for secure API authentication.
- **bcrypt**: Library for hashing passwords.
- **dotenv**: Loads environment variables from a `.env` file.
- **express-validator**: Middleware for validating requests.
- **cors**: Provides Express middleware to enable CORS.
- **helmet**: Helps secure Express apps by setting various HTTP headers.
- **morgan**: HTTP request logger middleware for Node.js.

### Deployment
- **Frontend**: Vercel
- **Backend**: Render
- **Database**: MongoDB Atlas

## Project Structure

```
LeadDesk-Mini/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── LeadForm.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   └── LoginPage.jsx
│   │   ├── services/
│   │   ├── styles/
│   │   │   ├── AdminDashboard.module.css
│   │   │   ├── index.css
│   │   │   ├── LandingPage.module.css
│   │   │   ├── LeadForm.module.css
│   │   │   ├── LoginPage.module.css
│   │   │   └── Navbar.module.css
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── leadController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Lead.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── leadRoutes.js
│   ├── services/
│   ├── validators/
│   │   └── leadValidator.js
│   ├── utils/
│   ├── package.json
│   └── server.js
├── package.json
├── README.md
├── .env.example
└── .gitignore
```

## Installation

To set up the project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd LeadDesk-Mini
    ```

2.  **Install dependencies:**
    Navigate to the root directory and run the `install-all` script. This will install dependencies for the root, client, and server.
    ```bash
    npm run install-all
    ```
    Alternatively, you can install them manually:
    ```bash
    npm install # for root dependencies (concurrently)
    cd client
    npm install
    cd ../server
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the `server/` directory based on `.env.example` and fill in your MongoDB URI and JWT Secret.

4.  **Run the application:**
    From the root directory, run the development script:
    ```bash
    npm run dev
    ```
    This will start both the client (Vite) and server (Nodemon) concurrently.

## Environment Variables

Create a `.env` file in the `server/` directory with the following variables:

-   `MONGODB_URI`: Your MongoDB Atlas connection string.
-   `JWT_SECRET`: A strong, random string for JWT signing.
-   `PORT`: (Optional) Port for the backend server (default is 5000).

Example:

```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/leaddeskmini?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
PORT=5000
```

## API Endpoints

### Authentication
-   `POST /api/auth/login`: Authenticate admin user.

### Leads
-   `POST /api/leads`: Submit a new lead (public).
-   `GET /api/leads`: Get all leads (admin only).
-   `GET /api/leads/stats`: Get lead statistics (admin only).
-   `GET /api/leads/:id`: Get a single lead by ID (admin only).
-   `PUT /api/leads/:id/status`: Update lead status (admin only).
-   `DELETE /api/leads/:id`: Delete a lead (admin only).

## Deployment Guide

### Frontend (Vercel)
1.  Build the client application:
    ```bash
    cd client
    npm run build
    ```
2.  Deploy the `client/dist` folder to Vercel.

### Backend (Render)
1.  Push your `server/` directory to a Git repository.
2.  Connect your repository to Render.
3.  Configure environment variables on Render (MONGODB_URI, JWT_SECRET).
4.  Set the build command to `npm install` and start command to `npm start`.

### Database (MongoDB Atlas)
1.  Create a free cluster on MongoDB Atlas.
2.  Set up a database user with appropriate permissions.
3.  Whitelist your IP address or allow access from anywhere.
4.  Copy the connection string and use it as `MONGODB_URI` in your backend environment variables.

## Design Decisions

-   **Clean Architecture**: Separation of concerns for maintainability and scalability.
-   **Modular Design**: Components, pages, and API routes are organized into logical modules.
-   **Security Best Practices**: Implementation of JWT, bcrypt, Helmet, CORS, and input validation to protect against common web vulnerabilities.
-   **User Experience**: Responsive design, toast notifications, and clear error states for a smooth user experience.

## Screenshots (Placeholder)

*(Add screenshots of the landing page and admin dashboard here)*

## Built for

This project was built as part of the Digital Heroes Training Task.

[Digital Heroes Co.](https://digitalheroesco.com)

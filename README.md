# SpendWise – Expense Tracker

SpendWise is a personal expense-tracking application built with React Native and TypeScript. It allows users to manage their daily expenses, monitor spending habits and keep track of their monthly budgets through a simple and intuitive interface.

## Features

- **User Authentication:** Secure sign-up, login and logout using Supabase Auth.
- **Expense Management:** Add, view, edit and delete expenses.
- **Expense Categories:** Organize transactions by category.
- **Expense Filtering:** Filter expenses to view and manage transactions.
- **Monthly Budgets:** Set monthly budgets and monitor spending.
- **Backend API:** Express.js REST API for handling expense operations.
- **User-specific Data:** Authenticated requests and database-level Row Level Security (RLS).

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React Native, TypeScript, Expo |
| Backend | Node.js, Express.js |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth, JWT |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Deployment | Render |

## Architecture

SpendWise follows a client-server architecture.

1. The React Native application handles the user interface and user interactions.
2. Supabase Auth manages user authentication and provides access tokens.
3. The Express.js backend validates JWT tokens through authentication middleware.
4. Authenticated API requests interact with Supabase PostgreSQL.
5. Row Level Security ensures users can access only their own expense records.

## Project Structure

```text
SpendWise/
│
├── src/
│   ├── app/
│   ├── components/
│   ├── context/
│   └── lib/
│       └── api.ts
│
├── server/
│   ├── config/
│   │   └── supabase.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── server.js
│   └── package.json
│
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go
- A Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/debaparna2004/SpendWise.git
cd SpendWise
```

### 2. Configure the frontend

Create a `.env` file in the project root and add:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Configure the backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Start the backend

```bash
npm run dev
```

### 5. Start the frontend

Open another terminal in the project root:

```bash
npx expo start
```

Scan the QR code using Expo Go to run the application.

## Environment Variables

Keep environment files private. Never commit `.env` files or secret credentials to GitHub.

- GitHub: [@debaparna2004](https://github.com/debaparna2004)

---

## Live Demo

**Backend API:** [https://spendwise-nn35.onrender.com](https://spendwise-nn35.onrender.com)


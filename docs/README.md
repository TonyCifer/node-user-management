# Node.js User Management System

A full-stack user management application built with Express.js, MongoDB, and Handlebars templating engine. Features complete CRUD functionality with a clean, responsive Bootstrap UI.

## Demo

![App Demo](./demo.gif)

## Features

- [x] **Create** - Add new users with form validation
- [x] **Read** - View all users in interactive/sortable table
- [x] **Update** - Edit existing users
- [x] **Delete** - Delete users from database
- [ ] Add client-side form validation
- [ ] Export data to CSV/PDF
- [ ] RESTful API endpoints for external integrations

## Tech Stack

- **Backend**: Express.js (Node.js)
- **Database**: MongoDB with Mongoose ODM
- **Templating**: Handlebars (express-handlebars)
- **Frontend**: Bootstrap 5, Custom CSS
- **Dev Tools**: Nodemon for hot-reloading

## Prerequisites

Before running this application, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on port 27017)

## Setup

1. Clone the repository:

```bash
git clone git@github.com:TonyCifer/node-user-management.git
cd node-user-management
```

2. Install dependencies:

```bash
npm install
```

3. Ensure MongoDB is running locally:
4. Run for dev/prod

```bash
npm run dev
# or
npm start
```

5. The application will be available at `http://localhost:8080`

## License

This project is open source and available for educational purposes.

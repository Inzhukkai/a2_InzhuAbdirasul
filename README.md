Personal Portfolio Management System

**Student:** Inzhu Abdirasul  
**Group:** sе-2512  

1. Project Description

This project is a Personal Portfolio Management System built with Node.js and Express.js.

It allows users to create, read, update, and delete personal profile information.

Each profile contains:
- ID
- Name
- Email
- Professional Title
- Biography

## 2. Technologies Used
- gpt
- Node.js
- Express.js
- JavaScript
- Postman
- Git and GitHub

# 3. Project Structure

```text
ExpressPortfolio/
├── controllers/
│   └── profileController.js
├── middleware/
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── screenshots/
├── app.js
├── package.json
└── README.md
```

## 4. Installation and Running

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd ExpressPortfolio
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node app.js
```

The server runs at:

`http://localhost:3000`

## 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get profile by ID |
| POST | /api/profiles | Create a new profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |

## 6. Middleware and Error Handling

The project uses validation middleware to check required profile fields before creating or updating a profile.

The required fields are:
- name
- email
- title
- biography

The API handles the following HTTP status codes:

- **200 OK** – Successful request.
- **201 Created** – Profile created successfully.
- **400 Bad Request** – Required fields are missing or invalid.
- **404 Not Found** – Profile or route does not exist.
- **500 Internal Server Error** – Unexpected server error.

## 7. Architecture

The project follows the MVC architecture:

- **Model:** Stores profile data in a JavaScript array.
- **View:** JSON responses returned to the client.
- **Controller:** Contains CRUD operations.
- **Routes:** Defines API endpoints.
- **Middleware:** Validates incoming profile data.

## 8. Postman Testing Screenshots

The following screenshots demonstrate API functionality and error handling.

### GET All Profiles
![GET All Profiles](screenshots/01_get_all_profiles.png)

### GET Profile by ID
![GET Profile by ID](screenshots/02_get_profile_by_id.png)

### POST Create Profile
![POST Create Profile](screenshots/03_create_profile.png)

### PUT Update Profile
![PUT Update Profile](screenshots/04_update_profile.png)

### DELETE Profile
![DELETE Profile](screenshots/05_delete_profile.png)

### Validation Error – 400
![Validation Error](screenshots/06_validation_error.png)

### Profile Not Found – 404
![Profile Not Found](screenshots/07_not_found_error.png)

### Unknown Route – 404
![Unknown Route](screenshots/08_unknown_route.png)

## 9. Code Screenshots

### Project Structure
![Project Structure](screenshots/09_project_structure.png)

### Controller and Routes
![Controller and Routes](screenshots/10_controller_routes.png)

### Middleware and Error Handling
![Middleware and Error Handling](screenshots/11_middleware_errors.png)

## 10. Conclusion

This assignment helped me understand how to build a REST API using Express.js.

I learned how to organize a project using MVC architecture, implement CRUD operations, create validation middleware, handle HTTP errors, and test API endpoints using Postman.

The application currently stores profile data in an in-memory JavaScript array.

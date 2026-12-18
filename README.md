# Assignment 2: Web Application Architecture with Express

## Personal Portfolio Management System

### Student Information
- **Name:** Dinmukhammed Akmyrza
- **Group:** SE-2513
- **Course:** Backend
---

## 1. Project Objective

The objective of this assignment is to develop a backend application using Node.js and Express.js. The application manages personal portfolio profiles through REST API endpoints.

The project demonstrates MVC architecture, modular routing, middleware, validation, CRUD operations, and centralized error handling.

## 2. Project Setup

The project was initialized using npm.

Commands used:

```bash
npm init -y
npm install express
```

The Express server runs on port 3000 and uses `express.json()` to process JSON requests.

![**Screenshot:**](screenshots/image.png)

## 3. Project Structure

The application follows the MVC architecture.

- **Models:** Manage profile data.
- **Controllers:** Handle requests and responses.
- **Routes:** Define API endpoints.
- **Middleware:** Validate requests and handle errors.
- **app.js:** Configures and starts the Express server.

![alt text](image.png)

## 4. Express Server

The Express server was created in `app.js`.

It configures JSON parsing, connects profile routes, handles unknown routes, and registers centralized error handling.

The server listens on port 3000.

## 5. MVC Architecture

### 5.1 Model

The `profileModel.js` file manages profile data using a JavaScript array.

It contains functions to create, retrieve, update, and delete profiles.

### 5.2 Controller

The `profileController.js` file processes incoming requests and sends appropriate HTTP responses.

### 5.3 Routes

The `profileRoutes.js` file uses `express.Router()` to define modular API endpoints and connect them to controller functions.

## 6. Middleware and Error Handling

Two custom middleware components were implemented.

### 6.1 Validation Middleware

The validation middleware checks required profile fields:

- Name
- Email
- Professional Title
- Biography

It also checks that fields are non-empty strings and validates the email format.

Invalid data returns `400 Bad Request`.

### 6.2 Centralized Error Handling

The error handler processes unexpected server errors and returns structured JSON responses.

The application also handles unknown routes and nonexistent profiles using `404 Not Found`.

Unexpected server errors return `500 Internal Server Error`.

## 7. CRUD Operations

The application implements five REST API endpoints.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Retrieve all profiles |
| GET | `/api/profiles/:id` | Retrieve a profile by ID |
| POST | `/api/profiles` | Create a profile |
| PUT | `/api/profiles/:id` | Update a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## 8. Postman Testing

All API endpoints were tested using Postman.

### 8.1 Create Profile — POST

**Expected status:** 201 Created

![**Screenshot:**](screenshots/image2.png)

### 8.2 Get All Profiles — GET

**Expected status:** 200 OK

![**Screenshot:**](screenshots/image3.png)

### 8.3 Get Profile by ID — GET

**Expected status:** 200 OK

![**Screenshot:**](screenshots/image4.png)

### 8.4 Update Profile — PUT

**Expected status:** 200 OK

![PUT Test](screenshots/image5.png)

### 8.5 Delete Profile — DELETE

**Expected status:** 200 OK

![DELETE Test](screenshots/image6.png)

## 9. Data Storage

Profile information is stored in an in-memory JavaScript array.

This approach is used for the assignment. Data is reset when the server restarts.

## 10. Summary

During this assignment, I learned how to build a backend application using Node.js and Express.js.

I practiced implementing MVC architecture, creating modular routes, writing controllers and models, and developing custom middleware.

I also implemented CRUD operations and tested API endpoints using Postman.

This assignment helped me understand how REST APIs work and how backend applications are organized.

---

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Git and GitHub
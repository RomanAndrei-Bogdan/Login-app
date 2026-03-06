# Full-Stack Login App

A full-stack authentication system built with Spring Boot and React. This is a research project focused on implementing secure user registration, login, and comprehensive testing across both the frontend and backend. 

## Tech Stack

**Backend:**
* Java / Spring Boot
* Spring Security (BCrypt)
* Spring Data JPA / Hibernate
* JUnit 5 & Mockito (Testing)

**Frontend:**
* React + Vite
* React Router
* Axios
* Vitest & React Testing Library (Component Testing)
* Cypress (E2E Testing)

## Features

* **Secure Authentication:** Passwords are encrypted using BCrypt before being stored in the database.
* **Strict Validation:** Custom regex-based password validation (min. 8 chars, 1 number, 1 symbol) and username constraints (no spaces).
* **Session Management:** Frontend session handling using `localStorage` to restrict access to auth pages for already logged-in users.
* **Automated Testing:** * API unit and integration tests (MockMvc).
  * React component testing for rendering and state updates.
  * Cypress E2E flows for the registration process. (AI generated)

## How to Run This App

### 1. Clone the repository
Create a local copy of the project:
git clone [https://github.com/RomanAndrei-Bogdan/Login-app.git](https://github.com/RomanAndrei-Bogdan/Login-app.git)
cd Login-app

### 2. Start the Backend
Open a terminal and navigate to the backend directory:
* cd backend
* ./mvnw spring-boot:run

### 3. Start the Frontend
Open a terminal and navigate to the frontend directory:
* cd frontend
* npm run dev

# Node-Express-JWT-MongoDB-Contact-API

A secure RESTful API built with **Node.js** and **Express** that allows users to register, login, and perform CRUD operations on their contacts. The API uses **JWT authentication** to protect routes and **MongoDB** to store user and contact data. Passwords are securely hashed using **bcrypt**.

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose)  
- **Authentication:** JWT (JSON Web Tokens)  
- **Password Security:** bcrypt  
- **Environment Variables:** dotenv  

---

## ⚡ Features

- User Registration (`POST /api/register`)  
- User Login (`POST /api/login`) with JWT token generation  
- JWT-protected routes for logged-in users  
- CRUD operations on contacts (`GET`, `POST`, `PUT`, `DELETE`)  
- Password hashing with bcrypt  
- Middleware for route protection and error handling  

---

## 🚀 API Endpoints

### Auth Routes
| Method | Endpoint        | Description               |
|--------|----------------|---------------------------|
| POST   | /api/register   | Register a new user       |
| POST   | /api/login      | Login user & get JWT      |

### Contact Routes (Protected)
| Method | Endpoint              | Description                 |
|--------|----------------------|-----------------------------|
| GET    | /api/contacts        | Get all contacts            |
| POST   | /api/contacts        | Add a new contact           |
| PUT    | /api/contacts/:id    | Update a contact            |
| DELETE | /api/contacts/:id    | Delete a contact            |

> All contact routes require a valid **Bearer token** in the `Authorization` header.

---

## ⚡ How to Run

**1. Clone the repo:**
```bash
git clone https://github.com/<your-username>/Node-Express-JWT-MongoDB-contact-api.git
```

**2. Install dependencies:**

```bash
npm install
```

**3. Create a ```.env``` file in the root:**
```bash
MONGO_URI=<Your MongoDB URI>
ACCESS_TOKEN_SECRET=<Your JWT Secret>
PORT=5000
```

**4. Start server**
```bash
npm run dev   # if using nodemon
# or
node index.js
```



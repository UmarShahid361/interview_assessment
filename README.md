# 📚 Interview Assessment

A modern full-stack web application for browsing books and submitting reviews. Built with **Node.js**, **Express**, **MongoDB**, and **React** with a focus on clean architecture and exceptional user experience.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)

---

## ✨ Features

### Backend
- ✅ **RESTful API Design** - Clean and consistent endpoint structure
- ✅ **Book Management** - Create and retrieve books with full metadata
- ✅ **Review System** - Add and view reviews for any book
- ✅ **Advanced Filtering** - Search by title/author, sort by rating or date
- ✅ **Pagination Support** - Efficient data loading for large datasets
- ✅ **MongoDB Aggregation** - Real-time average ratings and latest reviews
- ✅ **Modular Architecture** - Organized controllers, routes, models, and utilities

### Frontend
- ✅ **Modern UI/UX** - Beautiful, responsive design with smooth animations
- ✅ **Book Discovery** - Browse and search through the book collection
- ✅ **Smart Sorting** - Order by top-rated or newest reviews
- ✅ **Review Submission** - Interactive modal with form validation
- ✅ **Detailed Views** - Comprehensive book information and review history
- ✅ **Pagination** - Seamless navigation through large book lists
- ✅ **Real-time Updates** - Instant feedback on user actions

---

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Middleware:** CORS, Morgan (logging)
- **Dev Tools:** Nodemon

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **HTTP Client:** Axios
- **Data Fetching:** React Query (TanStack Query)
- **Form Handling:** React Hook Form
- **Notifications:** React Hot Toast
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

---

## 📁 Project Structure

```
book-review-service/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── bookController.js
│   │   └── reviewController.js
│   ├── models/
│   │   ├── Book.js
│   │   └── Review.js
│   ├── routes/
│   │   └── bookRoutes.js
│   ├── utils/
│   │   └── response.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   │   ├── feature/
    │   │   └── ui/
    │   ├── hooks/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment variables:**
   
   Create a `.env` file in the `backend/` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Verify the server is running:**
   
   The backend will be available at: `http://localhost:5000`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment variables:**
   
   Create a `.env` file in the `frontend/` folder:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Access the application:**
   
   Open your browser and navigate to: `http://localhost:5173`

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Books Endpoints

#### Create a Book
```http
POST /api/books
```

**Request Body:**
```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "description": "A book about building habits",
  "publishedYear": 2018
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "_id": "692103691a69f58b519dcbb7",
    "title": "Atomic Habits",
    "author": "James Clear",
    "description": "A book about building habits",
    "publishedYear": 2018,
    "createdAt": "2025-11-22T00:27:21.109Z",
    "updatedAt": "2025-11-22T00:27:21.109Z"
  }
}
```

---

#### Get All Books
```http
GET /api/books
```

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `q` | string | Search by title or author |
| `sort` | string | Sort by `rating` or `newest` |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10) |

**Example Request:**
```http
GET /api/books?q=habits&sort=rating&page=1&limit=10
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Books fetched successfully",
  "data": {
    "books": [
      {
        "_id": "692103691a69f58b519dcbb7",
        "title": "Atomic Habits",
        "author": "James Clear",
        "description": "A book about building habits",
        "publishedYear": 2018,
        "avgRating": 4.5,
        "latestReview": {
          "comment": "Amazing book!",
          "createdAt": "2025-11-22T00:38:20.269Z"
        },
        "createdAt": "2025-11-22T00:27:21.109Z",
        "updatedAt": "2025-11-22T00:27:21.109Z"
      }
    ],
    "meta": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "totalPages": 1
    }
  }
}
```

---

#### Get Book by ID
```http
GET /api/books/:id
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Book fetched successfully",
  "data": {
    "_id": "692103cd1a69f58b519dcbbd",
    "title": "Atomic Habits",
    "author": "James Clear",
    "description": "A book about building habits",
    "publishedYear": 2018,
    "avgRating": 4.5,
    "latestReview": {
      "reviewerName": "Sinister Chill",
      "rating": 5,
      "comment": "Amazing book!",
      "createdAt": "2025-11-22T00:38:20.269Z"
    },
    "createdAt": "2025-11-22T00:29:01.565Z",
    "updatedAt": "2025-11-22T00:29:01.565Z"
  }
}
```

---

### Reviews Endpoints

#### Add a Review
```http
POST /api/books/:bookId/reviews
```

**Request Body:**
```json
{
  "reviewerName": "Sinister Chill",
  "rating": 5,
  "comment": "Amazing book!"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Review added successfully",
  "data": {
    "_id": "692105fc1a69f58b519dcbc4",
    "book": "692103cd1a69f58b519dcbbd",
    "reviewerName": "Sinister Chill",
    "rating": 5,
    "comment": "Amazing book!",
    "createdAt": "2025-11-22T00:38:20.269Z",
    "updatedAt": "2025-11-22T00:38:20.269Z"
  }
}
```

---

#### Get All Reviews for a Book
```http
GET /api/books/:bookId/reviews
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Reviews fetched successfully",
  "data": [
    {
      "_id": "692105fc1a69f58b519dcbc4",
      "book": "692103cd1a69f58b519dcbbd",
      "reviewerName": "Sinister Chill",
      "rating": 5,
      "comment": "Amazing book!",
      "createdAt": "2025-11-22T00:38:20.269Z",
      "updatedAt": "2025-11-22T00:38:20.269Z"
    }
  ]
}
```

---

## 📸 Screenshots

### Book Details & Reviews
*View comprehensive book information and user reviews*

![Book Details](./Books-View.png)

### Add Review Modal
*Submit your review with rating and comments*

![Add Review](./Review.png)

### Search & Sorting
*Find books quickly with search and sorting options*

![Search & Sort](./Searching.png)

### Add Books
*Create books*

![Books Addition](./Add-Book.png)

### Error Handling
*When server is not functioning the app is not crashing*

![Error Handling](./Errorhandling.png)



---

## 📝 License

This project was created as an interview assessment task.

---

## 👤 Author

**Your Name**
- GitHub: [@Umar Shahid](https://github.com/UmarShahid361)
- Email: umar.shahid87@gmail.com

---

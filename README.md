# 🎮 GameBlog — Modern Gaming Blog Platform

GameBlog is a modern full-stack gaming blog platform where users can explore, create, save, and interact with game-related posts. The application is built using HTML, CSS, JavaScript, Node.js, Express.js, and SQLite3.

The platform provides a clean and responsive gaming-inspired UI with features like authentication, game posts, comments, likes, saved posts, and AI-generated summaries.

---

# 🚀 Features

## 🔐 Authentication

* User Signup
* User Signin
* Session Authentication
* Password Hashing using bcrypt

---

## 📝 Game Posts

* Create Game Posts
* View All Posts
* View Single Post
* Edit Posts
* Delete Posts

---

## 🎮 Game Categories

Filter games by:

* PS5
* Xbox
* Nintendo
* PC
* Mobile

---

## 💬 Comments System

* Add Comments
* View Comments
* Delete Comments

---

## ❤️ Like System

* Like Posts
* Unlike Posts
* Prevent Duplicate Likes

---

## 🔖 Saved Posts

* Save Posts
* Remove Saved Posts
* View Saved Posts

---

## 🤖 AI Features

* AI Generated Post Summary
* Smart Gaming Content Preview

---

## 📱 Responsive UI

* Desktop Design
* Mobile Design
* Modern Gaming Dashboard UI

---

# 🛠️ Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript

## Backend

* Node.js
* Express.js

## Database

* SQLite3

## Tools

* Postman
* Nodemon
* Git & GitHub

---

# 📂 Project Structure

```txt
gameblog/
│
├── public/
│   │
│   ├── pages/
│   │   ├── homepage.html
│   │   ├── post.html
│   │   ├── profile.html
│   │   ├── signin.html
│   │   ├── signup.html
│   │   ├── savedposts.html
│   │   └── writepost.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── home.js
│   │   ├── post.js
│   │   ├── profile.js
│   │   ├── auth.js
│   │   └── writepost.js
│   │
│   └── images/
│
├── controllers/
├── database/
│   ├── db.js
│   └── schema.sql
│
├── middleware/
├── routes/
│
├── .env
├── .gitignore
├── app.js
├── package.json
└── blog.db
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/gameblog.git
```

---

## 2️⃣ Navigate Into Project

```bash
cd gameblog
```

---

## 3️⃣ Install Dependencies

```bash
npm install
```

---

# 📦 Required Packages

```bash
npm install express sqlite3 bcrypt express-session dotenv
```

---

# 🛠️ Development Dependency

```bash
npm install --save-dev nodemon
```

---

# ▶️ Run Project

```bash
npm run dev
```

Server will run on:

```txt
http://localhost:3000
```

---

# 🧩 Database Tables

## Users Table

Stores:

* user authentication
* profile details

---

## Posts Table

Stores:

* game blog posts
* categories
* genres
* tags
* AI summaries

---

## Comments Table

Stores:

* post comments

---

## Likes Table

Stores:

* liked posts by users

---

## Saved Posts Table

Stores:

* bookmarked posts

---

# 🔗 Database Relationships

```txt
users
   │
   ├── posts
   │      │
   │      ├── comments
   │      ├── likes
   │      └── saved_posts
   │
   ├── comments
   ├── likes
   └── saved_posts
```

---

# 🔥 Main Pages

* Homepage
* Single Post Page
* Profile Page
* Saved Posts Page
* Signin Page
* Signup Page
* Write Post Page

---

# 📌 API Features

## Authentication APIs

* Signup
* Signin
* Logout

---

## Posts APIs

* Get Posts
* Create Post
* Update Post
* Delete Post

---

## Comment APIs

* Add Comment
* Delete Comment

---

## Like APIs

* Toggle Like

---

## Saved APIs

* Save Post
* Remove Saved Post

---

# 🎨 UI Features

* Gaming Inspired Design
* Dark Purple Theme
* Responsive Layout
* Interactive Cards
* Platform Filters
* Clean Navigation

---

# 📱 Responsive Design

The application is fully responsive and optimized for:

* Desktop
* Tablet
* Mobile Devices

---

# 🔒 Security Features

* Password Hashing
* Protected Routes
* Environment Variables
* Session Authentication

---

# 🚀 Future Improvements

* AI Game Recommendation
* Rich Text Editor
* Notifications
* User Followers
* Real-Time Comments
* Dark/Light Theme Toggle
* Multiplayer Community Forums

---

# 👨‍💻 Author

Built with passion by Sai Aravind.

---

# 📄 License

This project is licensed under the MIT License.

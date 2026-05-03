# Node-PRJ-01
# 🌐 Node.js Multi-Page Website (Without Frameworks)

## 📌 Overview

This project is a multi-page website built using **Node.js core modules** (`http`, `fs`, `path`) without using any frameworks like Express.

The goal of this project is to understand how web servers work at a low level—handling routing, serving HTML files, and managing static assets like CSS manually.

---

## 🚀 Features

* Custom HTTP server using Node.js
* Manual routing (no Express)
* 5 pages:

  * Home
  * About
  * Services
  * Blog
  * Contact
* Custom 404 error page
* External CSS styling (served manually)
* Clean and responsive layout

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS
* **Backend:** Node.js (Core Modules)

---

## 📂 Project Structure

```
NODE-PRJ-1/
│── server/
│   └── server.js
│
│── index.html
│── about.html
│── services.html
│── blog.html
│── contact.html
│── 404.html
│── style.css
│── README.md
```

---

## ▶️ How to Run

### 1. Clone the repository

```bash
git clone https://github.com/your-username/Node-PRJ-01.git
```

### 2. Navigate into the project

```bash
cd Node-PRJ-01/server
```

### 3. Run the server

```bash
node server.js
```

### 4. Open in browser

```
http://localhost:3000
```

---

## 🌐 Routes

| Route       | Page     |
| ----------- | -------- |
| `/`         | Home     |
| `/about`    | About    |
| `/services` | Services |
| `/blog`     | Blog     |
| `/contact`  | Contact  |
| `*`         | 404 Page |

---

## 🧠 Key Learnings

* How Node.js handles HTTP requests
* Manual routing without frameworks
* Serving static files (CSS) using `fs`
* Handling errors and 404 pages
* Understanding file paths using `__dirname`

---

## 📈 Future Improvements

* Convert to **Express.js**
* Use **EJS templates** for reusable components
* Add **MongoDB database**
* Implement dynamic blog posts
* Deploy the project online

---

## 👨‍💻 Author

**Andy**

---

## ⭐ Notes

This project focuses on fundamentals and is intentionally built **without frameworks** to strengthen backend understanding before moving to Express and MERN stack.

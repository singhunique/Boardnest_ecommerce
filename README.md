# 🎲 BoardNest E-Commerce Application

BoardNest is a full-stack e-commerce web application for browsing and purchasing board games. The application includes product management, Stripe payment integration, MongoDB database, and Docker support.

---

# 🚀 Features

* View all board games
* View product details
* Add new products
* Purchase products using Stripe
* Orders stored in MongoDB
* Responsive UI with modern design
* Dockerized application

---

# 🛠️ Technologies Used

## Frontend

* HTML5
* CSS3
* JavaScript

## Backend

* Node.js
* Express.js

## Database

* MongoDB

## Payment

* Stripe (Test Mode)

## DevOps

* Docker
* Docker Compose

---


# ⚙️ How to Run the Project

## ✅ Option 1: Run using Docker (Recommended)

### Step 1: Build and start containers

docker compose up --build

### Step 2: Seed products into database

docker exec -it boardnest-app sh
node seedProducts.js
exit

### Step 3: Open in browser

http://localhost:5000

---

## ✅ Option 2: Run Locally (Without Docker)

### Step 1: Install dependencies

cd backend
npm install

### Step 2: Start MongoDB locally

Make sure MongoDB is running on your system.

### Step 3: Seed database

node seedProducts.js

### Step 4: Start server

node server.js

### Step 5: Open browser

http://localhost:5000

---

# 💳 Stripe Test Payment

Use the following test card details:

Card Number: 4242 4242 4242 4242
Expiry Date: Any future date
CVC: Any 3 digits

---

---

# 🔗 GitHub Repository

https://github.com/singhunique/Boardnest_ecommerce

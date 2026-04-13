# 🚀 Node.js Microservices with MongoDB & Docker

This project demonstrates a **microservices architecture** using **Node.js, Express, MongoDB**, and **Docker Compose**. It includes two independent services:

* 👤 **User Service** – Manages user profiles
* 📊 **Activity Service** – Logs user activities

---

## 🧱 Architecture

```
Client
   ↓
User Service  →  Activity Service
   ↓                 ↓
MongoDB          MongoDB
```

* Each service has its **own database**
* Services communicate via **REST API**
* Fully containerized using **Docker**

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* Docker & Docker Compose

---

## 📁 Project Structure

```
node-microservices-app/
│
├── user-service/
├── activity-service/
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

### 🔹 Prerequisites

Make sure you have installed:

* Docker Desktop
* Node.js (optional for local run)

---

## ▶️ Run with Docker (Recommended)

### 🐳 Single Command Run

```bash
docker-compose up --build
```

This will start:

* User Service → http://localhost:5000
* Activity Service → http://localhost:6000
* MongoDB instances

---

## 🧪 API Testing

### 📌 Create User

```http
POST http://localhost:5000/api/users
Content-Type: application/json

{
  "name": "Raja",
  "email": "raja@gmail.com",
  "age": 22
}
```

👉 Automatically logs activity

---

### 📌 Get Users

```http
GET http://localhost:5000/api/users
```

---

### 📌 Get Activity Logs

```http
GET http://localhost:6000/api/activity
```

---

## 🔄 How It Works

1. User is created via User Service
2. User Service calls Activity Service
3. Activity Service logs the action in MongoDB

---

## 🐋 Docker Services

| Service          | Port  | Description            |
| ---------------- | ----- | ---------------------- |
| user-service     | 5000  | User management API    |
| activity-service | 6000  | Activity logging API   |
| user-db          | 27017 | MongoDB for users      |
| activity-db      | 27018 | MongoDB for activities |

---

## 🛠️ Run Without Docker (Optional)

### 1. Start MongoDB locally

### 2. Run services

```bash
cd activity-service
npm install
npm run dev
```

```bash
cd user-service
npm install
npm run dev
```

---

## ⚠️ Troubleshooting

### ❌ Docker not running

* Start Docker Desktop

### ❌ nodemon not found

```bash
npm install -g nodemon
```

### ❌ Port already in use

* Change ports in `docker-compose.yml`

---

## 🔥 Future Enhancements

* API Gateway (NGINX / Express)
* Authentication (JWT)
* Event-driven architecture (Kafka / RabbitMQ)
* React Frontend
* Kubernetes Deployment

---

## 👨‍💻 Author

Developed by **Raja G**

---

## 📜 License

This project is open-source and available under the MIT License.

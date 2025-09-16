#  Mongo Project

A RESTful API built with **Node.js**, **Express**, and **MongoDB Atlas** for managing toy products. Includes user authentication, role-based access, and full CRUD operations.

---

##  Installation

1. **Clone the repo**
   ```bash
   git clone https://github.com/Ronen-R/Mongo_project.git
   cd Mongo_project

2. **install dependencies**
    npm install

3. **create .env file**
    JWT_SECRET=yourSecretKey
    MONGO_URI=yourMongoConnectionString

4. **Server start**
    npm start

5. **authentication**
    x-api-key: yourJWTtokenHere

**API Routes**

**Users**
POST /users – Register

POST /users/login – Login

GET /users/myInfo – Get logged-in user's info

GET /users/userInfo – Get user info via token

**Toys**
GET /toys – List all toys (supports pagination)

GET /toys/search?s=keyword – Search toys by name or info

GET /toys/category/:catname – Filter toys by category

GET /toys/prices?min=10&max=100 – Filter toys by price range

GET /toys/single/:id – Get toy by ID

GET /toys/count – Get total toy count

POST /toys – Add new toy (requires token)

PUT /toys/:id – Edit toy (requires token + ownership)

DELETE /toys/:id – Delete toy (requires token + ownership)

**.env Variables**

JWT_SECRET - Secret key for signing tokens
MONGO_URI - MongoDB Atlas connection string

**Sample Data**
12 toys imported across 3 categories:

-building

-flying

-plush

Stored in **project_toystuff.toys.json** and seeded into MongoDB.
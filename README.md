# 📊 CSV Data Manager API

A secure RESTful API for managing CSV data imports with **JWT authentication**, built with Node.js, Express, MongoDB, and Multer.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

## 🚀 Features

- ✅ **User Authentication** - JWT-based secure authentication system
- ✅ **CSV File Upload** - Upload and process CSV files using Multer
- ✅ **Data Validation** - Automatic validation and error handling
- ✅ **MongoDB Integration** - Store and manage data efficiently
- ✅ **RESTful API** - Clean, well-structured API endpoints
- ✅ **Protected Routes** - Middleware-based route protection
- ✅ **Error Handling** - Comprehensive error handling throughout

## 📋 Table of Contents

- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Configuration](#configuration)
- [API Endpoints](#api-endpoints)
- [Usage Examples](#usage-examples)
- [Project Structure](#project-structure)
- [CSV Format](#csv-format)
- [Contributing](#contributing)

## 🛠️ Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Multer** - File upload handling
- **bcryptjs** - Password hashing
- **csv-parser** - CSV parsing

## ⚙️ Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/BismaAbbasi/csv-data-manager.git
   cd csv-data-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/csv-data-manager
   JWT_SECRET=your_super_secret_jwt_key_change_this
   ```

4. **Start the server**
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

The server will run on `http://localhost:5000`

## 🔧 Configuration

Edit the `.env` file to configure:

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens (use a strong, random string)

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |

### Data Routes (Protected)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/data/upload` | Upload CSV file | Yes |
| GET | `/api/data` | Get all records | Yes |
| GET | `/api/data/:id` | Get single record | Yes |
| DELETE | `/api/data/:id` | Delete record | Yes |

## 💡 Usage Examples

### 1. Register a New User

```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Bisma Abbasi",
  "email": "bisma@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Login

```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "bisma@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "Bisma Abbasi",
    "email": "bisma@example.com"
  }
}
```

### 3. Upload CSV File

```bash
POST http://localhost:5000/api/data/upload
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: multipart/form-data

file: [your-csv-file.csv]
```

**Response:**
```json
{
  "success": true,
  "message": "CSV data imported successfully",
  "count": 25,
  "data": [...]
}
```

### 4. Get All Records

```bash
GET http://localhost:5000/api/data
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "count": 25,
  "data": [
    {
      "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "name": "Product A",
      "price": 99.99,
      "quantity": 50,
      "createdAt": "2024-01-30T10:30:00.000Z"
    }
  ]
}
```

## 📁 Project Structure

```
csv-data-manager/
├── config/
│   └── db.js                 # Database configuration
├── controllers/
│   ├── authController.js     # Authentication logic
│   └── dataController.js     # Data management logic
├── middleware/
│   ├── auth.js              # JWT authentication middleware
│   ├── upload.js            # Multer configuration
│   └── errorHandler.js      # Error handling middleware
├── models/
│   ├── User.js              # User schema
│   └── Data.js              # Data schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   └── dataRoutes.js        # Data endpoints
├── uploads/                 # Temporary file storage
├── .env                     # Environment variables
├── .gitignore              # Git ignore file
├── package.json            # Dependencies
├── server.js               # Entry point
└── README.md               # Documentation
```

## 📄 CSV Format

Your CSV file should follow this format:

```csv
name,price,quantity,category
Product A,99.99,50,Electronics
Product B,49.99,100,Clothing
Product C,149.99,25,Electronics
```

**Supported Fields:**
- `name` (required) - Product/item name
- `price` (required) - Price in decimal
- `quantity` (required) - Integer quantity
- `category` (optional) - Category name

## 🧪 Testing with Postman

1. Import the API into Postman
2. Register a new user
3. Copy the JWT token from the response
4. Add token to Authorization header: `Bearer YOUR_TOKEN`
5. Upload a CSV file
6. Test other endpoints

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected routes with middleware
- Input validation
- Error handling for unauthorized access

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👤 Author

**Bisma Abbasi**  
Software Engineering Graduate | Backend Developer

- GitHub: [@BismaAbbasi](https://github.com/BismaAbbasi)
- LinkedIn: [bisma-abbasi-softwareengineer](https://linkedin.com/in/bisma-abbasi-softwareengineer)
- Email: engineerbismaabbasi@gmail.com

## 💭 Development Journey

This project was developed as part of my portfolio to demonstrate proficiency in:
- Building secure RESTful APIs with Node.js
- Implementing JWT-based authentication systems
- Handling file uploads and processing CSV data
- Working with MongoDB and Mongoose ODM
- Writing clean, maintainable code with proper error handling

## 🙏 Acknowledgments

- Express.js community for excellent documentation
- MongoDB team for their comprehensive guides
- JWT.io for authentication resources

---

⭐ Star this repo if you find it helpful!

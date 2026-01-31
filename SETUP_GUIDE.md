# 🚀 Quick Start Guide

## Step-by-Step Installation

### 1. Prerequisites Check

Make sure you have installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) OR use MongoDB Atlas (cloud)
- **Git** - [Download here](https://git-scm.com/)
- **Postman** (for testing) - [Download here](https://www.postman.com/downloads/)

### 2. Project Setup

```bash
# Navigate to your projects folder
cd ~/Desktop  # or wherever you want to put the project

# Clone the repository (after you upload to GitHub)
git clone https://github.com/BismaAbbasi/csv-data-manager.git
cd csv-data-manager

# Install dependencies
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` file with your settings:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/csv-data-manager
JWT_SECRET=your_super_secret_change_this_to_random_string
JWT_EXPIRE=7d
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/csv-data-manager
```

### 4. Start MongoDB (if using local)

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**Mac/Linux:**
```bash
# Start MongoDB
brew services start mongodb-community
# OR
sudo systemctl start mongod
```

### 5. Run the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

You should see:
```
Server running on port 5000
MongoDB Connected: localhost
```

## 🧪 Testing with Postman

### Step 1: Register a User

**Method:** POST  
**URL:** `http://localhost:5000/api/auth/register`  
**Body (JSON):**
```json
{
  "name": "Bisma Abbasi",
  "email": "bisma@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "Bisma Abbasi",
    "email": "bisma@example.com"
  }
}
```

**Copy the token from the response!**

### Step 2: Login (Optional)

**Method:** POST  
**URL:** `http://localhost:5000/api/auth/login`  
**Body (JSON):**
```json
{
  "email": "bisma@example.com",
  "password": "password123"
}
```

### Step 3: Upload CSV File

**Method:** POST  
**URL:** `http://localhost:5000/api/data/upload`  
**Authorization:** Bearer Token (paste the token from Step 1)
- Click "Authorization" tab
- Select "Bearer Token"
- Paste your token

**Body:**
- Select "form-data"
- Key: `file` (change type to "File")
- Value: Select `sample-data.csv` from the project folder

**Response:**
```json
{
  "success": true,
  "message": "CSV data imported successfully",
  "count": 10,
  "data": [...]
}
```

### Step 4: Get All Data

**Method:** GET  
**URL:** `http://localhost:5000/api/data`  
**Authorization:** Bearer Token

### Step 5: Get Statistics

**Method:** GET  
**URL:** `http://localhost:5000/api/data/stats`  
**Authorization:** Bearer Token

## 📁 Project File Structure

```
csv-data-manager/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Auth logic
│   └── dataController.js     # Data & CSV logic
├── middleware/
│   ├── auth.js              # JWT verification
│   ├── upload.js            # Multer config
│   └── errorHandler.js      # Error handling
├── models/
│   ├── User.js              # User schema
│   └── Data.js              # Data schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   └── dataRoutes.js        # Data endpoints
├── uploads/                 # Temp file storage
├── .env                     # Environment variables
├── .gitignore              # Git ignore
├── package.json            # Dependencies
├── sample-data.csv         # Sample CSV file
├── server.js               # Entry point
└── README.md               # Documentation
```

## 🔍 Common Issues & Solutions

### Issue: MongoDB connection error

**Solution:**
- Make sure MongoDB is running
- Check your connection string in `.env`
- For Atlas, check username/password and whitelist your IP

### Issue: Port already in use

**Solution:**
- Change PORT in `.env` to another number (e.g., 5001)
- Or kill the process using port 5000

### Issue: JWT token error

**Solution:**
- Make sure you're sending the token in Authorization header
- Format: `Bearer YOUR_TOKEN_HERE`
- Token expires after 7 days by default

### Issue: CSV upload fails

**Solution:**
- Make sure file is .csv format
- Check that columns match: name, price, quantity, category
- File size must be under 5MB

## 🎯 Next Steps

1. ✅ Test all endpoints in Postman
2. ✅ Upload to GitHub (see GITHUB_GUIDE.md)
3. ✅ Add to your resume
4. ✅ Deploy to Heroku/Railway (optional)

## 📞 Need Help?

If you encounter any issues:
1. Check the error message in the terminal
2. Make sure all dependencies are installed
3. Verify MongoDB is running
4. Check `.env` file configuration

Happy coding! 🎉

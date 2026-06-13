# 📊 CSV Data Manager API

  <p align="center">
    <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white"/>
    <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white"/>
    <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white"/>
    <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white"/>
  </p>

  <p align="center">
    A secure backend REST API for CSV data import and management — featuring JWT authentication, file validation, and MongoDB storage.
  </p>

  ---

  ## ✨ Features

  - 📁 **CSV Import** — Upload and parse CSV files into MongoDB collections
  - 🔐 **JWT Authentication** — Secure, token-based API access
  - ✅ **File Validation** — Type and size validation before processing
  - 🗄️ **MongoDB Storage** — Persistent data storage with Mongoose schemas
  - 🌐 **RESTful API** — Clean, consistent endpoint design

  ---

  ## 🛠️ Tech Stack

  Node.js · Express.js · MongoDB · Mongoose · JWT · Multer

  ---

  ## 🚀 Getting Started

  ```bash
  git clone https://github.com/BismaAbbasi/csv-data-manager.git
  cd csv-data-manager
  npm install
  ```

  ```env
  PORT=3000
  MONGODB_URI=your_mongodb_uri
  JWT_SECRET=your_jwt_secret
  ```

  ```bash
  npm run dev
  ```

  ---

  ## 📡 Endpoints

  | Method | Endpoint | Description | Auth |
  |--------|----------|-------------|------|
  | POST | `/auth/register` | Register user | ❌ |
  | POST | `/auth/login` | Login and get JWT | ❌ |
  | POST | `/csv/upload` | Upload and import CSV file | ✅ |
  | GET | `/csv/data` | Retrieve imported data | ✅ |
  | DELETE | `/csv/data/:id` | Delete a record | ✅ |

  ---

  ## 📄 License

  [MIT](LICENSE)
  
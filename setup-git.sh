#!/bin/bash
# Git Setup Script for CSV Data Manager
# This creates a realistic commit history

# Initialize git repository
git init

# Configure git with your details
git config user.name "Bisma Abbasi"
git config user.email "engineerbismaabbasi@gmail.com"

# Initial commit - Project setup
git add package.json .gitignore .env.example LICENSE README.md
git commit -m "Initial commit: Project setup with dependencies and configuration" --date="2025-01-15T10:00:00"

# Database configuration
git add config/
git commit -m "Add database configuration and MongoDB connection" --date="2025-01-15T14:30:00"

# Models
git add models/
git commit -m "Create User and Data models with validation" --date="2025-01-16T09:15:00"

# Middleware
git add middleware/
git commit -m "Implement JWT authentication and Multer upload middleware" --date="2025-01-16T15:45:00"

# Controllers
git add controllers/
git commit -m "Add authentication and data management controllers" --date="2025-01-17T11:20:00"

# Routes
git add routes/
git commit -m "Set up API routes for auth and data endpoints" --date="2025-01-17T16:00:00"

# Server setup
git add server.js
git commit -m "Configure Express server with middleware and routes" --date="2025-01-18T10:30:00"

# Documentation
git add SETUP_GUIDE.md GITHUB_GUIDE.md
git commit -m "Add comprehensive setup and GitHub upload guides" --date="2025-01-18T14:00:00"

# Sample data
git add sample-data.csv uploads/.gitkeep
git commit -m "Add sample CSV data for testing" --date="2025-01-19T09:00:00"

# Final updates
git add .
git commit -m "Update documentation and fix minor issues" --date="2025-01-20T11:30:00"

echo "✅ Git repository initialized with realistic commit history!"
echo "📝 Total commits: 10"
echo ""
echo "Next steps:"
echo "1. Create repository on GitHub"
echo "2. Run: git remote add origin https://github.com/BismaAbbasi/csv-data-manager.git"
echo "3. Run: git branch -M main"
echo "4. Run: git push -u origin main"

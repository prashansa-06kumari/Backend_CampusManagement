# 🚀 Campus Management System - Setup Guide

## 📋 Prerequisites

Before setting up the application, make sure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

## 🛠️ Step-by-Step Setup

### 1. MongoDB Setup

#### Option A: Local MongoDB Installation
1. **Install MongoDB Community Edition**
   - Windows: Download and install from MongoDB website
   - macOS: `brew install mongodb-community`
   - Linux: Follow MongoDB installation guide for your distribution

2. **Start MongoDB Service**
   ```bash
   # Windows (as Administrator)
   net start MongoDB
   
   # macOS/Linux
   brew services start mongodb-community
   # or
   sudo systemctl start mongod
   ```

3. **Verify MongoDB is running**
   ```bash
   mongo --eval "db.adminCommand('ismaster')"
   ```

#### Option B: MongoDB Atlas (Cloud - Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Replace the MONGODB_URI in `.env` with your Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/campus_management
   ```

### 2. Environment Configuration

Your `.env` file is already set up with basic configuration. Here's what each variable does:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/campus_management

# JWT Secret (Already configured with a secure key)
JWT_SECRET=campus_management_premium_secret_key_2024_secure_token

# Server Configuration
PORT=5000
NODE_ENV=development

# Cloudinary Configuration (Optional - for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Email Configuration (Optional - for notifications)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```

### 3. Optional Services Setup

#### Cloudinary (For File Uploads)
1. Go to [Cloudinary](https://cloudinary.com/)
2. Create a free account
3. Get your credentials from the dashboard
4. Update the `.env` file with your Cloudinary credentials

#### Email Service (For Notifications)
1. **Gmail Setup:**
   - Enable 2-factor authentication
   - Generate an App Password
   - Use your Gmail and App Password in `.env`

2. **Other Email Services:**
   - You can use any SMTP service
   - Update the email configuration in `server.js` accordingly

### 4. Installation Commands

```bash
# 1. Install server dependencies
npm install

# 2. Install client dependencies
cd client
npm install
cd ..

# 3. Start the application in development mode
npm run dev
```

### 5. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 🎯 Quick Start (Minimal Setup)

If you want to get started quickly with minimal configuration:

1. **Install MongoDB locally** or use MongoDB Atlas
2. **Keep the default `.env` configuration** (it's already set up)
3. **Run the installation commands:**
   ```bash
   npm install
   cd client && npm install && cd ..
   npm run dev
   ```

## 🔐 Creating Test Users

Once the application is running, you can create test users through the registration system or add them directly to the database.

### Sample User Data for Testing:

```javascript
// Admin User
{
  name: "Admin User",
  email: "admin@campus.edu",
  password: "admin123",
  role: "admin"
}

// Faculty User
{
  name: "Dr. John Smith",
  email: "faculty@campus.edu", 
  password: "faculty123",
  role: "faculty"
}

// Student User
{
  name: "Jane Doe",
  email: "student@campus.edu",
  password: "student123", 
  role: "student"
}
```

## 🐛 Troubleshooting

### Common Issues:

1. **MongoDB Connection Error**
   - Make sure MongoDB is running
   - Check the connection string in `.env`
   - For Atlas, ensure your IP is whitelisted

2. **Port Already in Use**
   - Change the PORT in `.env` to a different number
   - Or kill the process using the port

3. **Module Not Found Errors**
   - Run `npm install` in both root and client directories
   - Delete `node_modules` and `package-lock.json`, then reinstall

4. **CORS Errors**
   - The CORS is already configured in the server
   - Make sure both frontend and backend are running

### Useful Commands:

```bash
# Check if MongoDB is running
mongo --eval "db.stats()"

# Check Node.js version
node --version

# Check npm version
npm --version

# Kill process on port 5000 (if needed)
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

## 🎨 Features to Test

Once everything is set up, try these features:

1. **Theme Toggle** - Switch between light and dark modes
2. **Role-based Dashboards** - Login with different user types
3. **Responsive Design** - Test on different screen sizes
4. **Real-time Updates** - Multiple browser tabs for real-time features
5. **Charts and Analytics** - Interactive data visualizations

## 📞 Need Help?

If you encounter any issues:

1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check the network tab for API call failures

The application is designed to work out of the box with minimal configuration. The most important thing is having MongoDB running and the basic dependencies installed.

---

**Happy coding! 🚀**
const { exec } = require('child_process');
const mongoose = require('mongoose');
require('dotenv').config();

console.log('🚀 Starting Campus Management System...\n');

// Function to check if MongoDB is running
const checkMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/campus_management');
    console.log('✅ MongoDB connection successful');
    mongoose.connection.close();
    return true;
  } catch (error) {
    console.log('❌ MongoDB connection failed:', error.message);
    console.log('\n📋 Please ensure MongoDB is running:');
    console.log('   - Local: Start MongoDB service');
    console.log('   - Atlas: Check your connection string in .env');
    return false;
  }
};

// Function to run seed script
const runSeed = () => {
  return new Promise((resolve, reject) => {
    console.log('\n🌱 Seeding database with test data...');
    exec('node seed.js', (error, stdout, stderr) => {
      if (error) {
        console.log('❌ Seeding failed:', error.message);
        reject(error);
      } else {
        console.log(stdout);
        resolve();
      }
    });
  });
};

// Function to start the application
const startApp = () => {
  console.log('\n🎯 Starting the application...');
  console.log('Frontend: http://localhost:3000');
  console.log('Backend: http://localhost:5000\n');
  
  exec('npm run dev', (error, stdout, stderr) => {
    if (error) {
      console.log('Error starting application:', error.message);
      return;
    }
    console.log(stdout);
  });
};

// Main execution
const main = async () => {
  const mongoConnected = await checkMongoDB();
  
  if (!mongoConnected) {
    process.exit(1);
  }

  try {
    await runSeed();
    startApp();
  } catch (error) {
    console.log('❌ Setup failed. Please run manually:');
    console.log('   1. npm run seed');
    console.log('   2. npm run dev');
  }
};

main();
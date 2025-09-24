const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Department = require('./models/Department');
const Student = require('./models/Student');
const Faculty = require('./models/Faculty');
// Admin simplified collections used by the Admin UI
const AdminStudent = require('./models/AdminStudent');
const AdminFaculty = require('./models/AdminFaculty');
const AdminCourse = require('./models/AdminCourse');
const Event = require('./models/Event');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/campus_management');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Department.deleteMany({});
    await Student.deleteMany({});
    await Faculty.deleteMany({});
    await AdminStudent.deleteMany({});
    await AdminFaculty.deleteMany({});
    await AdminCourse.deleteMany({});
    await Event.deleteMany({});
    console.log('Cleared existing data');

    // Create default department
    const department = new Department({
      name: 'Computer Science',
      code: 'CS',
      description: 'Department of Computer Science and Engineering',
      establishedYear: 2000
    });
    await department.save();
    console.log('Created default department');

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@campus.edu',
      password: 'admin123',
      role: 'admin'
    });
    await adminUser.save();
    console.log('Created admin user: admin@campus.edu / admin123');

    // Create faculty user
    const facultyUser = new User({
      name: 'Dr. John Smith',
      email: 'faculty@campus.edu',
      password: 'faculty123',
      role: 'faculty'
    });
    await facultyUser.save();

    const faculty = new Faculty({
      user: facultyUser._id,
      employeeId: 'FAC001',
      department: department._id,
      designation: 'Professor',
      qualification: 'PhD in Computer Science'
    });
    await faculty.save();
    console.log('Created faculty user: faculty@campus.edu / faculty123');

    // Create student user
    const studentUser = new User({
      name: 'Jane Doe',
      email: 'student@campus.edu',
      password: 'student123',
      role: 'student'
    });
    await studentUser.save();

    const student = new Student({
      user: studentUser._id,
      studentId: 'STU001',
      department: department._id,
      semester: 3,
      batch: '2024'
    });
    await student.save();
    console.log('Created student user: student@campus.edu / student123');

    // Seed admin simplified Students and Faculty with Indian names (no images)
    const firstNames = ['Aarav','Vivaan','Aditya','Vihaan','Arjun','Reyansh','Mohammad','Sai','Aryan','Krishna','Ishaan','Shaurya','Atharv','Pranav','Advik','Ayaan','Vivaan','Ritvik','Kabir','Dev','Anaya','Aadhya','Aarohi','Saanvi','Anika','Myra','Ira','Ishika','Eva','Riya','Diya','Navya','Kiara','Sara','Pari','Aradhya','Prisha','Aarya','Mahika','Aanya','Hriday','Rohan','Rakesh','Nikhil','Neha','Meera','Lakshmi','Kiran','Anil','Sneha'];
    const lastNames = ['Sharma','Verma','Gupta','Mehta','Iyer','Reddy','Nair','Patel','Kumar','Singh','Das','Shetty','Chopra','Bose','Pandey','Yadav','Mishra','Tripathi','Bhat','Kapoor','Saxena','Agarwal','Gowda','Naidu','Pillai','Menon','Kulkarni','Deshmukh','Jadhav','Gandhi','Joshi','Rastogi','Srinivasan','Mukherjee','Banerjee','Chatterjee','Paul','Roy','Ghosh','Khanna','Sethi','Sabharwal','Sodhi','Gill','Sandhu','Kaur','Arora','Malhotra','Tiwari','Prajapati'];
    const departments = ['Computer Science','Electronics','Mechanical','Civil','Business','Physics','Chemistry','Mathematics'];
    const courses = ['B.Tech CSE','B.Tech ECE','B.Tech ME','B.Tech CE','BBA','B.Sc Physics','B.Sc Chemistry','B.Sc Mathematics'];

    const uniqueEmail = (name, domain = 'uni.edu', idx) =>
      `${name.toLowerCase().replace(/\s+/g,'')}${idx}@${domain}`;

    const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const adminStudents = Array.from({ length: 50 }).map((_, i) => {
      const first = randomFrom(firstNames);
      const last = randomFrom(lastNames);
      const fullName = `${first} ${last}`;
      return {
        name: fullName,
        email: uniqueEmail(`${first}.${last}`, 'campus.edu', i + 1),
        course: randomFrom(courses),
        year: String(1 + (i % 4))
      };
    });

    const adminFaculty = Array.from({ length: 50 }).map((_, i) => {
      const first = randomFrom(firstNames);
      const last = randomFrom(lastNames);
      const fullName = `Dr. ${first} ${last}`;
      return {
        name: fullName,
        email: uniqueEmail(`${first}.${last}`, 'campus.edu', i + 101),
        department: randomFrom(departments),
        load: `${1 + (i % 4)} courses`
      };
    });

    await AdminStudent.insertMany(adminStudents);
    await AdminFaculty.insertMany(adminFaculty);

    // Seed courses for AdminCourse (cards)
    const sampleCourses = [
      { code: 'CSE101', title: 'Intro to Programming', department: 'Computer Science', credits: '4' },
      { code: 'CSE205', title: 'Data Structures', department: 'Computer Science', credits: '4' },
      { code: 'ECE110', title: 'Circuit Theory', department: 'Electronics', credits: '3' },
      { code: 'ECE220', title: 'Signals and Systems', department: 'Electronics', credits: '4' },
      { code: 'ME101', title: 'Engineering Mechanics', department: 'Mechanical', credits: '3' },
      { code: 'CE150', title: 'Surveying Basics', department: 'Civil', credits: '3' },
      { code: 'BBA201', title: 'Marketing Principles', department: 'Business', credits: '3' },
      { code: 'PHY210', title: 'Quantum Mechanics I', department: 'Physics', credits: '4' },
      { code: 'CHM120', title: 'Organic Chemistry', department: 'Chemistry', credits: '3' },
      { code: 'MAT230', title: 'Linear Algebra', department: 'Mathematics', credits: '4' },
      { code: 'CSE310', title: 'Operating Systems', department: 'Computer Science', credits: '4' },
      { code: 'CSE340', title: 'Database Systems', department: 'Computer Science', credits: '3' },
    ];
    await AdminCourse.insertMany(sampleCourses);
    
    // Seed campus events (visible to Admin/Student/Faculty)
    const sampleEvents = [
      { title: 'Orientation Day', date: '2025-10-01', location: 'Auditorium', description: 'Welcome to new students', imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop' },
      { title: 'Tech Talk: AI & Future', date: '2025-10-10', location: 'Seminar Hall', description: 'Industry experts on AI trends', imageUrl: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1200&auto=format&fit=crop' },
      { title: 'Sports Meet', date: '2025-11-05', location: 'Main Ground', description: 'Annual athletic events', imageUrl: 'https://images.unsplash.com/photo-1508599589929-3e4d3e431de1?q=80&w=1200&auto=format&fit=crop' }
    ];
    await Event.insertMany(sampleEvents);

    console.log(`Seeded AdminStudent (${adminStudents.length}), AdminFaculty (${adminFaculty.length}), AdminCourse (${sampleCourses.length}), Events (${sampleEvents.length})`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n🔐 Test Login Credentials:');
    console.log('Admin: admin@campus.edu / admin123');
    console.log('Faculty: faculty@campus.edu / faculty123');
    console.log('Student: student@campus.edu / student123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
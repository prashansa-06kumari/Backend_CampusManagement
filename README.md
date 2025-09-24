# Premium Campus Management System

A next-generation Campus Management System built with the MERN stack, featuring luxury UI/UX design, real-time functionality, and comprehensive role-based dashboards.

## ✨ Features

### 🎨 Premium Design
- **Luxury UI/UX**: Apple-style minimalism with smooth animations
- **Dark/Light Mode**: Seamless theme switching
- **Responsive Design**: Mobile-first approach with elegant layouts
- **Premium Components**: Card-based layouts with crystal-clear iconography

### 👥 Role-Based Dashboards

#### 🔧 Admin Panel
- Student, faculty, and course management
- Analytics dashboards with elegant charts
- Fee management and financial tracking
- Event and announcement management
- Performance tracking and reports

#### 👨‍🏫 Faculty Panel
- Course and class management
- Assignment upload and grading
- Attendance tracking
- Student communication tools
- Premium teaching assistant experience

#### 🎓 Student Panel
- Personalized dashboard with academic overview
- Course enrollment and progress tracking
- Assignment submission and grades
- Attendance and fee details
- Campus events and notifications
- Elegant timetable view

### 🚀 Technical Features
- **Real-time Updates**: Socket.io integration
- **Secure Authentication**: JWT-based auth system
- **Premium Animations**: Framer Motion integration
- **Interactive Charts**: Recharts for data visualization
- **Modern Icons**: Lucide React icons
- **Toast Notifications**: React Hot Toast

## 🛠️ Tech Stack

- **Frontend**: React.js, Framer Motion, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Real-time**: Socket.io
- **Styling**: CSS Variables with Premium Design System

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd campus-management-system
   ```

2. **Install server dependencies**
   ```bash
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/campus_management
   JWT_SECRET=your_premium_jwt_secret_key_here
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system.

6. **Run the application**
   ```bash
   # Development mode (runs both server and client)
   npm run dev
   
   # Or run separately
   npm run server  # Backend only
   npm run client  # Frontend only
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🎯 Usage

### Default Login Credentials
Since this is a demo, you can create accounts through the registration system or use these test credentials:

- **Admin**: admin@campus.edu / password123
- **Faculty**: faculty@campus.edu / password123  
- **Student**: student@campus.edu / password123

### Key Features to Explore

1. **Theme Switching**: Toggle between light and dark modes
2. **Dashboard Analytics**: Interactive charts and real-time data
3. **Responsive Design**: Test on different screen sizes
4. **Smooth Animations**: Notice the premium transitions and effects
5. **Role-based Access**: Different dashboards for each user type

## 🏗️ Project Structure

```
campus-management-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # Context providers
│   │   └── App.js         # Main app component
├── models/                # MongoDB models
├── routes/                # Express routes
├── server.js             # Express server
└── package.json          # Dependencies
```

## 🎨 Design System

The application uses a comprehensive design system with:
- **CSS Variables**: For consistent theming
- **Premium Color Palette**: Carefully selected colors
- **Typography Scale**: Harmonious font sizes
- **Spacing System**: Consistent margins and padding
- **Shadow System**: Elegant depth and elevation
- **Animation Library**: Smooth micro-interactions

## 🔧 Customization

### Adding New Features
1. Create new components in `client/src/components/`
2. Add routes in the appropriate route files
3. Update the navigation in `Sidebar.js`
4. Follow the existing design patterns

### Styling Guidelines
- Use CSS variables for colors and spacing
- Follow the existing component structure
- Maintain responsive design principles
- Use Framer Motion for animations

## 🚀 Deployment

### Frontend (Netlify/Vercel)
1. Build the client: `cd client && npm run build`
2. Deploy the `build` folder

### Backend (Heroku/Railway)
1. Set environment variables
2. Deploy the root directory
3. Ensure MongoDB connection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Follow the existing code style
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from modern enterprise applications
- Icons by Lucide React
- Charts by Recharts
- Animations by Framer Motion

---

**Built with ❤️ for the future of education management**
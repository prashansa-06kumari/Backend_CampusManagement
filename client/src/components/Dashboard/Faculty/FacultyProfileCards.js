import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Star, Clock, Briefcase } from 'lucide-react';
import './FacultyDashboard.css';

const facultyList = [
  {
    id: 1,
    name: 'Dr. A. Sharma',
    designation: 'Associate Professor',
    department: 'Mathematics',
    specialization: 'Calculus, Linear Algebra',
    email: 'asharma@campus.edu',
    phone: '+91 98765 43210',
    rating: 4.6,
    availability: 'Mon-Fri, 2:00 PM - 4:00 PM',
    avatar: 'https://i.pravatar.cc/100?img=5',
  },
  {
    id: 2,
    name: 'Prof. R. Mehta',
    designation: 'Professor',
    department: 'Statistics',
    specialization: 'Probability, Data Analysis',
    email: 'rmehta@campus.edu',
    phone: '+91 98989 12345',
    rating: 4.8,
    availability: 'Tue-Thu, 11:00 AM - 1:00 PM',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    id: 3,
    name: 'Ms. K. Verma',
    designation: 'Assistant Professor',
    department: 'Computer Science',
    specialization: 'Algorithms, Web Dev',
    email: 'kverma@campus.edu',
    phone: '+91 98111 22334',
    rating: 4.5,
    availability: 'Mon, Wed, Fri, 3:00 PM - 5:00 PM',
    avatar: 'https://i.pravatar.cc/100?img=20',
  },
];

const FacultyProfileCards = () => {
  const [ratings, setRatings] = useState(Object.fromEntries(facultyList.map(f => [f.id, f.rating])));

  const setRating = (id, value) => {
    setRatings(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
      {facultyList.map((f, idx) => (
        <motion.div
          key={f.id}
          className="flip-card"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * idx }}
        >
          <div className="flip-card-inner">
            <div className="flip-card-front">
              <div className="fac-top">
                <img src={f.avatar} alt={f.name} className="fac-avatar" />
                <div>
                  <h4 className="fac-name">{f.name}</h4>
                  <div className="fac-designation">{f.designation}</div>
                </div>
              </div>
              <div className="fac-meta">
                <div className="fac-row"><Briefcase size={14} /> {f.department}</div>
                <div className="fac-row">📚 {f.specialization}</div>
              </div>
              <div className="fac-rating" title="Click to rate">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {Array.from({ length: 5 }).map((_, i) => {
                    const active = i < Math.round(ratings[f.id] ?? f.rating);
                    return (
                      <Star
                        key={i}
                        size={16}
                        style={{ cursor: 'pointer' }}
                        color={active ? 'var(--warning-color)' : 'var(--text-muted)'}
                        fill={active ? 'var(--warning-color)' : 'transparent'}
                        onClick={() => setRating(f.id, i + 1)}
                      />
                    );
                  })}
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{(ratings[f.id] ?? f.rating).toFixed(1)} / 5.0</span>
                </div>
              </div>
            </div>
            <div className="flip-card-back">
              <div className="fac-row"><Mail size={14} /> {f.email}</div>
              <div className="fac-row"><Phone size={14} /> {f.phone}</div>
              <div className="fac-row"><Clock size={14} /> {f.availability}</div>
              <button className="btn btn-primary" style={{ marginTop: 10 }}>Message</button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FacultyProfileCards;

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TutoringHub from './components/TutoringHub';
import SkillsMarketplace from './components/SkillsMarketplace';
import ResourceExchange from './components/ResourceExchange';
import StudyGroups from './components/StudyGroups';
import Profile from './components/Profile';

function App() {
  const [currentUser, setCurrentUser] = useState({
    id: '1',
    username: 'studentuser',
    bio: 'Computer Science student passionate about learning and helping others',
    skills: ['JavaScript', 'React', 'Python', 'Mathematics'],
    courses: ['CS101', 'MATH201', 'PHYS151'],
    reputationScore: 85,
    onchainAddress: '0x1234...5678'
  });

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800">
        <Header currentUser={currentUser} />
        <main className="container mx-auto px-4 py-6 max-w-7xl">
          <Routes>
            <Route path="/" element={<Dashboard currentUser={currentUser} />} />
            <Route path="/tutoring" element={<TutoringHub currentUser={currentUser} />} />
            <Route path="/skills" element={<SkillsMarketplace currentUser={currentUser} />} />
            <Route path="/resources" element={<ResourceExchange currentUser={currentUser} />} />
            <Route path="/study-groups" element={<StudyGroups currentUser={currentUser} />} />
            <Route path="/profile" element={<Profile currentUser={currentUser} setCurrentUser={setCurrentUser} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
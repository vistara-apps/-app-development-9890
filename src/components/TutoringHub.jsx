import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Star, 
  Clock, 
  DollarSign, 
  Video, 
  MessageCircle,
  User,
  Calendar,
  CheckCircle
} from 'lucide-react';
import PaymentButton from './PaymentButton';

const TutoringHub = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('find'); // 'find', 'my-sessions', 'become-tutor'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const [tutors] = useState([
    {
      id: 1,
      name: 'Sarah Chen',
      subject: 'Mathematics',
      rating: 4.9,
      sessions: 156,
      price: 25,
      avatar: '👩‍🎓',
      bio: 'Math PhD student with 3+ years tutoring experience',
      skills: ['Calculus', 'Linear Algebra', 'Statistics'],
      available: true
    },
    {
      id: 2,
      name: 'Mike Rodriguez',
      subject: 'Computer Science',
      rating: 4.8,
      sessions: 89,
      price: 30,
      avatar: '👨‍💻',
      bio: 'Full-stack developer and CS teaching assistant',
      skills: ['JavaScript', 'Python', 'Data Structures'],
      available: true
    },
    {
      id: 3,
      name: 'Emma Wilson',
      subject: 'Physics',
      rating: 4.7,
      sessions: 234,
      price: 28,
      avatar: '👩‍🔬',
      bio: 'Physics major specializing in quantum mechanics',
      skills: ['Mechanics', 'Thermodynamics', 'Quantum Physics'],
      available: false
    }
  ]);

  const [mySessions] = useState([
    {
      id: 1,
      tutorName: 'Alex Kim',
      subject: 'Data Structures',
      date: '2024-01-15',
      time: '3:00 PM',
      status: 'upcoming',
      price: 20,
      sessionLink: 'https://meet.google.com/abc-def-ghi'
    },
    {
      id: 2,
      tutorName: 'Lisa Park',
      subject: 'Organic Chemistry',
      date: '2024-01-14',
      time: '1:00 PM',
      status: 'completed',
      price: 25,
      rating: 5
    }
  ]);

  const subjects = ['all', 'Mathematics', 'Computer Science', 'Physics', 'Chemistry', 'Biology', 'Economics'];

  const filteredTutors = tutors.filter(tutor => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutor.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutor.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSubject = selectedSubject === 'all' || tutor.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const TutorCard = ({ tutor }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 card-hover">
      <div className="flex items-start space-x-4">
        <div className="text-4xl">{tutor.avatar}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-semibold text-white">{tutor.name}</h3>
            <div className={`px-2 py-1 rounded-full text-xs ${
              tutor.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {tutor.available ? 'Available' : 'Busy'}
            </div>
          </div>
          <p className="text-purple-400 font-medium mb-2">{tutor.subject}</p>
          <p className="text-white/70 text-sm mb-3">{tutor.bio}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {tutor.skills.map(skill => (
              <span key={skill} className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/80">
                {skill}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-white/70">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>{tutor.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{tutor.sessions} sessions</span>
              </div>
              <div className="flex items-center space-x-1">
                <DollarSign className="w-4 h-4" />
                <span>${tutor.price}/hr</span>
              </div>
            </div>
            <PaymentButton
              amount={tutor.price}
              description={`Tutoring session with ${tutor.name}`}
              onSuccess={() => alert('Booking confirmed! Check your sessions.')}
              disabled={!tutor.available}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                tutor.available 
                  ? 'bg-purple-500 hover:bg-purple-600 text-white' 
                  : 'bg-gray-500 text-gray-300 cursor-not-allowed'
              }`}
            >
              {tutor.available ? 'Book Session' : 'Unavailable'}
            </PaymentButton>
          </div>
        </div>
      </div>
    </div>
  );

  const SessionCard = ({ session }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{session.subject}</h3>
          <p className="text-white/70">with {session.tutorName}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm ${
          session.status === 'upcoming' ? 'bg-blue-500/20 text-blue-400' :
          session.status === 'completed' ? 'bg-green-500/20 text-green-400' :
          'bg-yellow-500/20 text-yellow-400'
        }`}>
          {session.status}
        </div>
      </div>

      <div className="flex items-center space-x-4 text-sm text-white/70 mb-4">
        <div className="flex items-center space-x-1">
          <Calendar className="w-4 h-4" />
          <span>{session.date}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="w-4 h-4" />
          <span>{session.time}</span>
        </div>
        <div className="flex items-center space-x-1">
          <DollarSign className="w-4 h-4" />
          <span>${session.price}</span>
        </div>
      </div>

      <div className="flex space-x-3">
        {session.status === 'upcoming' && session.sessionLink && (
          <a 
            href={session.sessionLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            <Video className="w-4 h-4" />
            <span>Join Session</span>
          </a>
        )}
        {session.status === 'completed' && !session.rating && (
          <button className="flex items-center space-x-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-colors">
            <Star className="w-4 h-4" />
            <span>Rate Session</span>
          </button>
        )}
        <button className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors">
          <MessageCircle className="w-4 h-4" />
          <span>Message</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <h1 className="text-3xl font-bold text-white mb-2">Tutoring Hub</h1>
        <p className="text-white/70">Connect with peer tutors for personalized learning sessions</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20">
        {[
          { id: 'find', label: 'Find Tutors' },
          { id: 'my-sessions', label: 'My Sessions' },
          { id: 'become-tutor', label: 'Become a Tutor' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white/20 text-white'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Find Tutors Tab */}
      {activeTab === 'find' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search tutors, subjects, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {subjects.map(subject => (
                  <option key={subject} value={subject} className="bg-gray-800">
                    {subject === 'all' ? 'All Subjects' : subject}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tutors Grid */}
          <div className="space-y-4">
            {filteredTutors.map(tutor => (
              <TutorCard key={tutor.id} tutor={tutor} />
            ))}
          </div>
        </div>
      )}

      {/* My Sessions Tab */}
      {activeTab === 'my-sessions' && (
        <div className="space-y-4">
          {mySessions.map(session => (
            <SessionCard key={session.id} session={session} />
          ))}
          {mySessions.length === 0 && (
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
              <Clock className="w-12 h-12 text-white/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No sessions yet</h3>
              <p className="text-white/70 mb-6">Book your first tutoring session to get started!</p>
              <button 
                onClick={() => setActiveTab('find')}
                className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Find Tutors
              </button>
            </div>
          )}
        </div>
      )}

      {/* Become Tutor Tab */}
      {activeTab === 'become-tutor' && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="text-center mb-8">
            <User className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Become a Tutor</h2>
            <p className="text-white/70">Share your knowledge and earn money helping fellow students</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">1. Complete Profile</h3>
              <p className="text-white/70 text-sm">Add your subjects, experience, and availability</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">2. Get Verified</h3>
              <p className="text-white/70 text-sm">Submit credentials and pass our quality check</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">3. Start Earning</h3>
              <p className="text-white/70 text-sm">Set your rates and begin accepting students</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-white font-medium mb-2">Subjects I can tutor</label>
              <input
                type="text"
                placeholder="e.g., Mathematics, Computer Science, Physics"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-white font-medium mb-2">My experience</label>
              <textarea
                placeholder="Describe your background, education, and tutoring experience..."
                rows="4"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-medium mb-2">Hourly rate ($)</label>
                <input
                  type="number"
                  placeholder="25"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Availability</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="" className="bg-gray-800">Select availability</option>
                  <option value="weekdays" className="bg-gray-800">Weekdays</option>
                  <option value="weekends" className="bg-gray-800">Weekends</option>
                  <option value="anytime" className="bg-gray-800">Anytime</option>
                </select>
              </div>
            </div>
            <button className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-medium transition-colors">
              Submit Tutor Application
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TutoringHub;
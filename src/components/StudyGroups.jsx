import React, { useState } from 'react';
import { 
  Search, 
  Users, 
  Calendar, 
  MapPin, 
  Clock, 
  Plus,
  MessageCircle,
  Video,
  BookOpen,
  Star,
  Settings,
  UserPlus
} from 'lucide-react';

const StudyGroups = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('discover'); // 'discover', 'my-groups', 'create'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const subjects = ['all', 'Mathematics', 'Computer Science', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Literature'];

  const [studyGroups] = useState([
    {
      id: 1,
      name: 'Advanced Calculus Study Circle',
      subject: 'Mathematics',
      course: 'MATH 301',
      description: 'Weekly meetings to tackle challenging calculus problems and prepare for exams.',
      members: 8,
      maxMembers: 12,
      meetingTime: 'Wednesdays 7:00 PM',
      location: 'Library Room 204',
      isVirtual: false,
      admin: 'Sarah Chen',
      avatar: '📐',
      tags: ['calculus', 'problem-solving', 'exam-prep'],
      nextMeeting: '2024-01-17',
      isPrivate: false,
      rating: 4.8
    },
    {
      id: 2,
      name: 'Web Dev Bootcamp Group',
      subject: 'Computer Science',
      course: 'CS 210',
      description: 'Building projects together and sharing web development tips and tricks.',
      members: 15,
      maxMembers: 20,
      meetingTime: 'Saturdays 2:00 PM',
      location: 'Online (Discord)',
      isVirtual: true,
      admin: 'Mike Rodriguez',
      avatar: '💻',
      tags: ['web-development', 'projects', 'coding'],
      nextMeeting: '2024-01-18',
      isPrivate: false,
      rating: 4.9
    },
    {
      id: 3,
      name: 'Organic Chemistry Warriors',
      subject: 'Chemistry',
      course: 'CHEM 251',
      description: 'Conquering organic chemistry through collaborative problem-solving and mechanism practice.',
      members: 6,
      maxMembers: 10,
      meetingTime: 'Tuesdays 6:00 PM',
      location: 'Science Building 301',
      isVirtual: false,
      admin: 'Emma Wilson',
      avatar: '⚗️',
      tags: ['organic-chemistry', 'mechanisms', 'study-sessions'],
      nextMeeting: '2024-01-16',
      isPrivate: true,
      rating: 4.7
    },
    {
      id: 4,
      name: 'Data Structures & Algorithms',
      subject: 'Computer Science',
      course: 'CS 315',
      description: 'Preparing for technical interviews and mastering DSA concepts together.',
      members: 12,
      maxMembers: 15,
      meetingTime: 'Fridays 5:00 PM',
      location: 'Online (Zoom)',
      isVirtual: true,
      admin: 'Alex Kim',
      avatar: '🔢',
      tags: ['algorithms', 'interview-prep', 'coding-practice'],
      nextMeeting: '2024-01-19',
      isPrivate: false,
      rating: 4.6
    }
  ]);

  const [myGroups] = useState([
    {
      id: 1,
      name: 'Advanced Calculus Study Circle',
      role: 'member',
      lastActivity: '2 hours ago',
      nextMeeting: '2024-01-17',
      unreadMessages: 3
    },
    {
      id: 2,
      name: 'Linear Algebra Masterclass',
      role: 'admin',
      lastActivity: '1 day ago',
      nextMeeting: '2024-01-20',
      unreadMessages: 7
    }
  ]);

  const filteredGroups = studyGroups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || group.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const StudyGroupCard = ({ group }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div className="text-3xl">{group.avatar}</div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-lg font-semibold text-white">{group.name}</h3>
              {group.isPrivate && (
                <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs">
                  Private
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-white/70 mb-2">
              <span className="text-purple-400">{group.course}</span>
              <span>•</span>
              <span>{group.subject}</span>
              <span>•</span>
              <span>by {group.admin}</span>
            </div>
            <p className="text-white/70 text-sm">{group.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-sm text-white/70">
          <Star className="w-4 h-4 text-yellow-400" />
          <span>{group.rating}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {group.tags.map(tag => (
          <span key={tag} className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/80">
            #{tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
        <div className="flex items-center space-x-2 text-white/70">
          <Users className="w-4 h-4" />
          <span>{group.members}/{group.maxMembers}</span>
        </div>
        <div className="flex items-center space-x-2 text-white/70">
          <Clock className="w-4 h-4" />
          <span>{group.meetingTime}</span>
        </div>
        <div className="flex items-center space-x-2 text-white/70">
          {group.isVirtual ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
          <span className="truncate">{group.location}</span>
        </div>
        <div className="flex items-center space-x-2 text-white/70">
          <Calendar className="w-4 h-4" />
          <span>{group.nextMeeting}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-white/70 text-sm">
          Next meeting: {group.nextMeeting}
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors text-sm">
            <MessageCircle className="w-4 h-4" />
            <span>Chat</span>
          </button>
          <button 
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors text-sm ${
              group.members >= group.maxMembers 
                ? 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
                : 'bg-purple-500 hover:bg-purple-600 text-white'
            }`}
            disabled={group.members >= group.maxMembers}
          >
            <UserPlus className="w-4 h-4" />
            <span>{group.members >= group.maxMembers ? 'Full' : 'Join'}</span>
          </button>
        </div>
      </div>
    </div>
  );

  const MyGroupCard = ({ group }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{group.name}</h3>
          <div className="flex items-center space-x-2 text-sm text-white/70">
            <span className={`px-2 py-1 rounded-full text-xs ${
              group.role === 'admin' 
                ? 'bg-purple-500/20 text-purple-400' 
                : 'bg-blue-500/20 text-blue-400'
            }`}>
              {group.role}
            </span>
            <span>Last active: {group.lastActivity}</span>
          </div>
        </div>
        {group.unreadMessages > 0 && (
          <div className="bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
            {group.unreadMessages}
          </div>
        )}
      </div>

      <div className="text-white/70 text-sm mb-4">
        Next meeting: {group.nextMeeting}
      </div>

      <div className="flex space-x-3">
        <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-colors flex items-center justify-center space-x-2">
          <MessageCircle className="w-4 h-4" />
          <span>Open Chat</span>
        </button>
        {group.role === 'admin' && (
          <button className="px-4 bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <h1 className="text-3xl font-bold text-white mb-2">Study Groups</h1>
        <p className="text-white/70">Join or create collaborative study groups for your courses</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20">
        {[
          { id: 'discover', label: 'Discover Groups' },
          { id: 'my-groups', label: 'My Groups' },
          { id: 'create', label: 'Create Group' }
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

      {/* Discover Groups Tab */}
      {activeTab === 'discover' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search study groups, courses, or topics..."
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

          {/* Study Groups Grid */}
          <div className="space-y-4">
            {filteredGroups.map(group => (
              <StudyGroupCard key={group.id} group={group} />
            ))}
          </div>
        </div>
      )}

      {/* My Groups Tab */}
      {activeTab === 'my-groups' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myGroups.map(group => (
              <MyGroupCard key={group.id} group={group} />
            ))}
          </div>
          
          {myGroups.length === 0 && (
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
              <Users className="w-12 h-12 text-white/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No study groups yet</h3>
              <p className="text-white/70 mb-6">Join or create a study group to start collaborating!</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button 
                  onClick={() => setActiveTab('discover')}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Discover Groups
                </button>
                <button 
                  onClick={() => setActiveTab('create')}
                  className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Create Group
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Create Group Tab */}
      {activeTab === 'create' && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="text-center mb-8">
            <Plus className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Create Study Group</h2>
            <p className="text-white/70">Start a new study group and invite fellow students to join</p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-medium mb-2">Group Name</label>
                <input
                  type="text"
                  placeholder="e.g., Advanced Calculus Study Circle"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Course Code</label>
                <input
                  type="text"
                  placeholder="e.g., MATH 301"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-medium mb-2">Subject</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="" className="bg-gray-800">Select subject</option>
                  {subjects.slice(1).map(subject => (
                    <option key={subject} value={subject} className="bg-gray-800">
                      {subject}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Max Members</label>
                <input
                  type="number"
                  placeholder="15"
                  min="2"
                  max="50"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Description</label>
              <textarea
                placeholder="Describe the purpose and goals of your study group..."
                rows="4"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-medium mb-2">Meeting Time</label>
                <input
                  type="text"
                  placeholder="e.g., Wednesdays 7:00 PM"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Meeting Type</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="" className="bg-gray-800">Select type</option>
                  <option value="in-person" className="bg-gray-800">In-Person</option>
                  <option value="virtual" className="bg-gray-800">Virtual</option>
                  <option value="hybrid" className="bg-gray-800">Hybrid</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Meeting Location</label>
              <input
                type="text"
                placeholder="e.g., Library Room 204 or Zoom link"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Tags</label>
              <input
                type="text"
                placeholder="e.g., calculus, exam-prep, problem-solving (separate with commas)"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="private-group"
                className="w-4 h-4 text-purple-600 bg-white/10 border-white/20 rounded focus:ring-purple-500"
              />
              <label htmlFor="private-group" className="text-white">
                Make this group private (invite-only)
              </label>
            </div>

            <button className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-medium transition-colors">
              Create Study Group
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyGroups;
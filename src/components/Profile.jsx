import React, { useState } from 'react';
import { 
  User, 
  Star, 
  DollarSign, 
  BookOpen, 
  Clock, 
  Edit3, 
  Save,
  TrendingUp,
  Award,
  Calendar,
  MessageCircle
} from 'lucide-react';

const Profile = ({ currentUser, setCurrentUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(currentUser);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'activity', 'earnings'

  const handleSave = () => {
    setCurrentUser(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(currentUser);
    setIsEditing(false);
  };

  const [stats] = useState({
    totalEarnings: 1247.50,
    sessionsCompleted: 42,
    studentsHelped: 28,
    averageRating: 4.8,
    resourcesSold: 15,
    studyGroupsJoined: 6,
    skillsShared: 8,
    totalReviews: 35
  });

  const [recentActivity] = useState([
    {
      id: 1,
      type: 'tutoring',
      title: 'Completed JavaScript tutoring session',
      description: 'Helped Alex with React components',
      date: '2024-01-15',
      amount: 25.00,
      rating: 5
    },
    {
      id: 2,
      type: 'resource',
      title: 'Sold Calculus II notes',
      description: 'Student purchased comprehensive study guide',
      date: '2024-01-14',
      amount: 12.99,
      rating: null
    },
    {
      id: 3,
      type: 'skill',
      title: 'Taught Python workshop',
      description: 'Introduction to Data Science workshop',
      date: '2024-01-12',
      amount: 45.00,
      rating: 5
    },
    {
      id: 4,
      type: 'group',
      title: 'Joined Advanced Algorithms group',
      description: 'New member in CS study group',
      date: '2024-01-10',
      amount: null,
      rating: null
    }
  ]);

  const [earnings] = useState([
    { month: 'December', amount: 324.50, sessions: 12 },
    { month: 'November', amount: 289.25, sessions: 10 },
    { month: 'October', amount: 412.75, sessions: 15 },
    { month: 'September', amount: 221.00, sessions: 8 }
  ]);

  const StatCard = ({ icon: Icon, title, value, subtitle, color = "blue" }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <div className="flex items-center space-x-4">
        <div className={`p-3 bg-${color}-500/20 rounded-lg`}>
          <Icon className={`w-6 h-6 text-${color}-400`} />
        </div>
        <div>
          <p className="text-2xl font-bold text-white">{value}</p>
          <p className="text-white/70 text-sm">{title}</p>
          {subtitle && <p className="text-white/50 text-xs">{subtitle}</p>}
        </div>
      </div>
    </div>
  );

  const ActivityItem = ({ activity }) => {
    const getIcon = (type) => {
      switch(type) {
        case 'tutoring': return BookOpen;
        case 'resource': return Star;
        case 'skill': return Award;
        case 'group': return MessageCircle;
        default: return BookOpen;
      }
    };

    const getColor = (type) => {
      switch(type) {
        case 'tutoring': return 'blue';
        case 'resource': return 'green';
        case 'skill': return 'purple';
        case 'group': return 'yellow';
        default: return 'blue';
      }
    };

    const Icon = getIcon(activity.type);
    const color = getColor(activity.type);

    return (
      <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
        <div className={`p-2 bg-${color}-500/20 rounded-lg`}>
          <Icon className={`w-4 h-4 text-${color}-400`} />
        </div>
        <div className="flex-1">
          <h4 className="text-white font-medium">{activity.title}</h4>
          <p className="text-white/60 text-sm">{activity.description}</p>
          <div className="flex items-center space-x-4 mt-1 text-xs text-white/50">
            <span>{activity.date}</span>
            {activity.amount && <span>${activity.amount}</span>}
            {activity.rating && (
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3 text-yellow-400" />
                <span>{activity.rating}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
          {/* Avatar */}
          <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-4xl">
            <User className="w-12 h-12 text-white" />
          </div>

          {/* User Info */}
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editedUser.username}
                  onChange={(e) => setEditedUser({...editedUser, username: e.target.value})}
                  className="text-2xl font-bold bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <textarea
                  value={editedUser.bio}
                  onChange={(e) => setEditedUser({...editedUser, bio: e.target.value})}
                  rows="2"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white/70 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="text"
                  value={editedUser.skills.join(', ')}
                  onChange={(e) => setEditedUser({...editedUser, skills: e.target.value.split(', ')})}
                  placeholder="Skills (comma separated)"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            ) : (
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{currentUser.username}</h1>
                <p className="text-white/70 mb-4">{currentUser.bio}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {currentUser.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-white">{stats.averageRating}</span>
                <span className="text-white/60">({stats.totalReviews} reviews)</span>
              </div>
              <div className="flex items-center space-x-1">
                <DollarSign className="w-4 h-4 text-green-400" />
                <span className="text-white">${stats.totalEarnings}</span>
                <span className="text-white/60">earned</span>
              </div>
              <div className="flex items-center space-x-1">
                <BookOpen className="w-4 h-4 text-blue-400" />
                <span className="text-white">{stats.sessionsCompleted}</span>
                <span className="text-white/60">sessions</span>
              </div>
            </div>
          </div>

          {/* Edit Button */}
          <div className="flex space-x-3">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center space-x-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <span>Cancel</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'activity', label: 'Recent Activity' },
          { id: 'earnings', label: 'Earnings' }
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

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              icon={DollarSign}
              title="Total Earnings"
              value={`$${stats.totalEarnings}`}
              color="green"
            />
            <StatCard
              icon={BookOpen}
              title="Sessions Completed"
              value={stats.sessionsCompleted}
              subtitle={`${stats.studentsHelped} students helped`}
              color="blue"
            />
            <StatCard
              icon={Star}
              title="Average Rating"
              value={stats.averageRating}
              subtitle={`${stats.totalReviews} reviews`}
              color="yellow"
            />
            <StatCard
              icon={Award}
              title="Resources Sold"
              value={stats.resourcesSold}
              color="purple"
            />
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Courses</h3>
              <div className="space-y-2">
                {currentUser.courses.map(course => (
                  <div key={course} className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-blue-400" />
                    <span className="text-white">{course}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Achievements</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Top Tutor</p>
                    <p className="text-white/60 text-sm">Highly rated by students</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Earner</p>
                    <p className="text-white/60 text-sm">$1000+ earned</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <Star className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Resource Creator</p>
                    <p className="text-white/60 text-sm">10+ resources shared</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Tab */}
      {activeTab === 'activity' && (
        <div className="space-y-4">
          {recentActivity.map(activity => (
            <ActivityItem key={activity.id} activity={activity} />
          ))}
        </div>
      )}

      {/* Earnings Tab */}
      {activeTab === 'earnings' && (
        <div className="space-y-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Monthly Earnings</h3>
              <div className="flex items-center space-x-2 text-green-400">
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">+15% this month</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {earnings.map(earning => (
                <div key={earning.month} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div>
                    <p className="text-white font-medium">{earning.month}</p>
                    <p className="text-white/60 text-sm">{earning.sessions} sessions</p>
                  </div>
                  <p className="text-2xl font-bold text-green-400">${earning.amount}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <DollarSign className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Total Earnings</h4>
              <p className="text-3xl font-bold text-green-400">${stats.totalEarnings}</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <Clock className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Avg. per Session</h4>
              <p className="text-3xl font-bold text-blue-400">${(stats.totalEarnings / stats.sessionsCompleted).toFixed(0)}</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <Calendar className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">This Month</h4>
              <p className="text-3xl font-bold text-purple-400">${earnings[0].amount}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
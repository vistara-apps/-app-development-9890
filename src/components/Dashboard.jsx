import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Zap, 
  FileText, 
  DollarSign,
  TrendingUp,
  Calendar,
  Star,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = ({ currentUser }) => {
  const [stats] = useState({
    totalEarnings: 127.50,
    activeSessions: 3,
    reputationScore: currentUser.reputationScore,
    completedSessions: 24,
    resourcesSold: 8,
    studyGroupsJoined: 5
  });

  const [recentActivity] = useState([
    {
      id: 1,
      type: 'tutoring',
      title: 'JavaScript Fundamentals Session',
      amount: 15.00,
      time: '2 hours ago',
      status: 'completed'
    },
    {
      id: 2,
      type: 'resource',
      title: 'Calculus II Notes Sold',
      amount: 8.50,
      time: '1 day ago',
      status: 'completed'
    },
    {
      id: 3,
      type: 'skill',
      title: 'React Workshop Booking',
      amount: 25.00,
      time: '2 days ago',
      status: 'pending'
    }
  ]);

  const [upcomingSessions] = useState([
    {
      id: 1,
      subject: 'Data Structures',
      student: 'Alice Chen',
      time: 'Today, 3:00 PM',
      amount: 20.00
    },
    {
      id: 2,
      subject: 'Linear Algebra',
      student: 'Bob Wilson',
      time: 'Tomorrow, 10:00 AM',
      amount: 18.00
    }
  ]);

  const StatCard = ({ icon: Icon, title, value, change, color = "blue" }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 bg-${color}-500/20 rounded-lg`}>
          <Icon className={`w-6 h-6 text-${color}-400`} />
        </div>
        {change && (
          <div className="flex items-center text-green-400 text-sm">
            <TrendingUp className="w-4 h-4 mr-1" />
            {change}
          </div>
        )}
      </div>
      <h3 className="text-white/70 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
    </div>
  );

  const ActivityItem = ({ activity }) => {
    const getIcon = (type) => {
      switch(type) {
        case 'tutoring': return BookOpen;
        case 'resource': return FileText;
        case 'skill': return Zap;
        default: return BookOpen;
      }
    };

    const Icon = getIcon(activity.type);

    return (
      <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-500/20 rounded-lg">
            <Icon className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <p className="text-white font-medium">{activity.title}</p>
            <p className="text-white/60 text-sm">{activity.time}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-green-400 font-semibold">${activity.amount}</p>
          <p className={`text-xs ${activity.status === 'completed' ? 'text-green-400' : 'text-yellow-400'}`}>
            {activity.status}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {currentUser.username}! 👋
            </h1>
            <p className="text-white/70">
              Ready to learn something new or help a fellow student?
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex flex-wrap gap-3">
            <Link 
              to="/tutoring"
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Start Tutoring</span>
            </Link>
            <Link 
              to="/resources"
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>Browse Resources</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={DollarSign}
          title="Total Earnings"
          value={`$${stats.totalEarnings}`}
          change="+12%"
          color="green"
        />
        <StatCard
          icon={Clock}
          title="Active Sessions"
          value={stats.activeSessions}
          color="blue"
        />
        <StatCard
          icon={Star}
          title="Reputation"
          value={stats.reputationScore}
          change="+5"
          color="yellow"
        />
        <StatCard
          icon={Users}
          title="Study Groups"
          value={stats.studyGroupsJoined}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Recent Activity</h2>
            <Link to="/profile" className="text-purple-400 hover:text-purple-300 flex items-center space-x-1">
              <span>View All</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentActivity.map(activity => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Upcoming Sessions</h2>
            <Link to="/tutoring" className="text-purple-400 hover:text-purple-300 flex items-center space-x-1">
              <span>Manage</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingSessions.map(session => (
              <div key={session.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Calendar className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{session.subject}</p>
                    <p className="text-white/60 text-sm">with {session.student}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm">{session.time}</p>
                  <p className="text-green-400 font-semibold">${session.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/tutoring" className="flex flex-col items-center space-y-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10">
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-400" />
            </div>
            <span className="text-white font-medium">Find Tutor</span>
          </Link>
          <Link to="/skills" className="flex flex-col items-center space-y-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <Zap className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-white font-medium">Learn Skills</span>
          </Link>
          <Link to="/resources" className="flex flex-col items-center space-y-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <FileText className="w-6 h-6 text-green-400" />
            </div>
            <span className="text-white font-medium">Upload Notes</span>
          </Link>
          <Link to="/study-groups" className="flex flex-col items-center space-y-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10">
            <div className="p-3 bg-yellow-500/20 rounded-lg">
              <Users className="w-6 h-6 text-yellow-400" />
            </div>
            <span className="text-white font-medium">Join Group</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
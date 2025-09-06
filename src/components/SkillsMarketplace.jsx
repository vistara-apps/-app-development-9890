import React, { useState } from 'react';
import { 
  Search, 
  Star, 
  Clock, 
  DollarSign, 
  Users, 
  Zap,
  Code,
  Design,
  Music,
  Camera,
  Briefcase,
  Lightbulb,
  Plus
} from 'lucide-react';
import PaymentButton from './PaymentButton';

const SkillsMarketplace = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('browse'); // 'browse', 'my-skills', 'add-skill'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Skills', icon: Zap },
    { id: 'programming', name: 'Programming', icon: Code },
    { id: 'design', name: 'Design', icon: Design },
    { id: 'business', name: 'Business', icon: Briefcase },
    { id: 'creative', name: 'Creative', icon: Lightbulb },
    { id: 'music', name: 'Music', icon: Music },
    { id: 'photography', name: 'Photography', icon: Camera },
  ];

  const [skills] = useState([
    {
      id: 1,
      title: 'React Development Fundamentals',
      instructor: 'Alex Chen',
      category: 'programming',
      rating: 4.9,
      students: 124,
      price: 35,
      duration: '2 hours',
      level: 'Beginner',
      avatar: '👨‍💻',
      description: 'Learn React from scratch with hands-on projects',
      skills: ['React', 'JavaScript', 'HTML/CSS']
    },
    {
      id: 2,
      title: 'UI/UX Design Principles',
      instructor: 'Sarah Kim',
      category: 'design',
      rating: 4.8,
      students: 89,
      price: 45,
      duration: '3 hours',
      level: 'Intermediate',
      avatar: '👩‍🎨',
      description: 'Master the fundamentals of user interface design',
      skills: ['Figma', 'Design Thinking', 'Prototyping']
    },
    {
      id: 3,
      title: 'Public Speaking & Presentation',
      instructor: 'Mike Rodriguez',
      category: 'business',
      rating: 4.7,
      students: 156,
      price: 30,
      duration: '1.5 hours',
      level: 'All Levels',
      avatar: '👨‍💼',
      description: 'Overcome stage fright and deliver compelling presentations',
      skills: ['Communication', 'Confidence', 'Storytelling']
    },
    {
      id: 4,
      title: 'Photography Basics',
      instructor: 'Emma Wilson',
      category: 'photography',
      rating: 4.6,
      students: 67,
      price: 25,
      duration: '2 hours',
      level: 'Beginner',
      avatar: '📸',
      description: 'Learn composition, lighting, and editing techniques',
      skills: ['Composition', 'Lighting', 'Photo Editing']
    }
  ]);

  const [mySkills] = useState([
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      students: 23,
      earnings: 450,
      rating: 4.8,
      status: 'active'
    },
    {
      id: 2,
      title: 'Data Analysis with Python',
      students: 15,
      earnings: 375,
      rating: 4.9,
      status: 'active'
    }
  ]);

  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const SkillCard = ({ skill }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 card-hover">
      <div className="flex items-start space-x-4">
        <div className="text-4xl">{skill.avatar}</div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">{skill.title}</h3>
              <p className="text-purple-400 text-sm">by {skill.instructor}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">${skill.price}</p>
              <p className="text-white/60 text-sm">{skill.duration}</p>
            </div>
          </div>

          <p className="text-white/70 text-sm mb-3">{skill.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {skill.skills.map(skillTag => (
              <span key={skillTag} className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/80">
                {skillTag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-white/70">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>{skill.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{skill.students} students</span>
              </div>
              <div className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs">
                {skill.level}
              </div>
            </div>
            <PaymentButton
              amount={skill.price}
              description={`Skill workshop: ${skill.title}`}
              onSuccess={() => alert('Workshop booked successfully!')}
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Book Workshop
            </PaymentButton>
          </div>
        </div>
      </div>
    </div>
  );

  const MySkillCard = ({ skill }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{skill.title}</h3>
          <div className={`inline-block px-2 py-1 rounded-full text-xs ${
            skill.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
          }`}>
            {skill.status}
          </div>
        </div>
        <button className="text-white/70 hover:text-white">
          ⋮
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-white">{skill.students}</p>
          <p className="text-white/60 text-sm">Students</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-400">${skill.earnings}</p>
          <p className="text-white/60 text-sm">Earned</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400" />
            <p className="text-lg font-bold text-white">{skill.rating}</p>
          </div>
          <p className="text-white/60 text-sm">Rating</p>
        </div>
      </div>

      <div className="flex space-x-3">
        <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-colors">
          Edit
        </button>
        <button className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg transition-colors">
          View Analytics
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <h1 className="text-3xl font-bold text-white mb-2">Skills Marketplace</h1>
        <p className="text-white/70">Learn practical skills from talented peers or teach what you know</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20">
        {[
          { id: 'browse', label: 'Browse Skills' },
          { id: 'my-skills', label: 'My Skills' },
          { id: 'add-skill', label: 'Teach a Skill' }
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

      {/* Browse Skills Tab */}
      {activeTab === 'browse' && (
        <div className="space-y-6">
          {/* Search and Categories */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search skills, instructors, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map(category => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-purple-500 text-white'
                        : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="space-y-4">
            {filteredSkills.map(skill => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </div>
      )}

      {/* My Skills Tab */}
      {activeTab === 'my-skills' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mySkills.map(skill => (
              <MySkillCard key={skill.id} skill={skill} />
            ))}
          </div>
          
          {mySkills.length === 0 && (
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
              <Zap className="w-12 h-12 text-white/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No skills listed yet</h3>
              <p className="text-white/70 mb-6">Start teaching and earning by sharing your expertise!</p>
              <button 
                onClick={() => setActiveTab('add-skill')}
                className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Teach a Skill
              </button>
            </div>
          )}
        </div>
      )}

      {/* Add Skill Tab */}
      {activeTab === 'add-skill' && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="text-center mb-8">
            <Plus className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Teach a Skill</h2>
            <p className="text-white/70">Share your expertise and earn money teaching other students</p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-medium mb-2">Skill Title</label>
                <input
                  type="text"
                  placeholder="e.g., React Development Fundamentals"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Category</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="" className="bg-gray-800">Select category</option>
                  {categories.slice(1).map(category => (
                    <option key={category.id} value={category.id} className="bg-gray-800">
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Description</label>
              <textarea
                placeholder="Describe what students will learn in your workshop..."
                rows="4"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-white font-medium mb-2">Price ($)</label>
                <input
                  type="number"
                  placeholder="35"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Duration</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="" className="bg-gray-800">Select duration</option>
                  <option value="1" className="bg-gray-800">1 hour</option>
                  <option value="1.5" className="bg-gray-800">1.5 hours</option>
                  <option value="2" className="bg-gray-800">2 hours</option>
                  <option value="3" className="bg-gray-800">3 hours</option>
                </select>
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Level</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="" className="bg-gray-800">Select level</option>
                  <option value="beginner" className="bg-gray-800">Beginner</option>
                  <option value="intermediate" className="bg-gray-800">Intermediate</option>
                  <option value="advanced" className="bg-gray-800">Advanced</option>
                  <option value="all" className="bg-gray-800">All Levels</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Skills Covered</label>
              <input
                type="text"
                placeholder="e.g., React, JavaScript, HTML/CSS (separate with commas)"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <button className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-medium transition-colors">
              Create Skill Workshop
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsMarketplace;
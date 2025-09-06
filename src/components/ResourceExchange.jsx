import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Star, 
  Download, 
  Eye, 
  DollarSign, 
  FileText, 
  Upload,
  Calendar,
  User,
  BookOpen,
  Plus
} from 'lucide-react';
import PaymentButton from './PaymentButton';

const ResourceExchange = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('browse'); // 'browse', 'my-resources', 'upload'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    'all', 'Lecture Notes', 'Past Exams', 'Study Guides', 'Project Templates', 
    'Lab Reports', 'Research Papers', 'Textbook Solutions'
  ];

  const [resources] = useState([
    {
      id: 1,
      title: 'Calculus II Complete Notes',
      uploader: 'Sarah Chen',
      category: 'Lecture Notes',
      subject: 'Mathematics',
      price: 12.99,
      rating: 4.9,
      downloads: 156,
      pages: 45,
      uploadDate: '2024-01-10',
      preview: 'Comprehensive notes covering integration techniques, series, and applications...',
      tags: ['calculus', 'integration', 'series'],
      fileType: 'PDF'
    },
    {
      id: 2,
      title: 'Data Structures Exam Solutions',
      uploader: 'Mike Rodriguez',
      category: 'Past Exams',
      subject: 'Computer Science',
      price: 8.50,
      rating: 4.8,
      downloads: 89,
      pages: 12,
      uploadDate: '2024-01-08',
      preview: 'Detailed solutions for the last 3 years of Data Structures exams...',
      tags: ['algorithms', 'trees', 'graphs'],
      fileType: 'PDF'
    },
    {
      id: 3,
      title: 'Organic Chemistry Study Guide',
      uploader: 'Emma Wilson',
      category: 'Study Guides',
      subject: 'Chemistry',
      price: 15.00,
      rating: 4.7,
      downloads: 234,
      pages: 28,
      uploadDate: '2024-01-05',
      preview: 'Essential concepts and reactions for organic chemistry final exam...',
      tags: ['organic', 'reactions', 'mechanisms'],
      fileType: 'PDF'
    },
    {
      id: 4,
      title: 'Physics Lab Report Template',
      uploader: 'Alex Kim',
      category: 'Lab Reports',
      subject: 'Physics',
      price: 5.99,
      rating: 4.6,
      downloads: 67,
      pages: 8,
      uploadDate: '2024-01-03',
      preview: 'Professional template for physics lab reports with examples...',
      tags: ['template', 'format', 'examples'],
      fileType: 'DOCX'
    }
  ]);

  const [myResources] = useState([
    {
      id: 1,
      title: 'Linear Algebra Notes',
      category: 'Lecture Notes',
      price: 10.00,
      downloads: 34,
      earnings: 340.00,
      rating: 4.8,
      status: 'active'
    },
    {
      id: 2,
      title: 'JavaScript Cheat Sheet',
      category: 'Study Guides',
      price: 3.99,
      downloads: 78,
      earnings: 311.22,
      rating: 4.9,
      status: 'active'
    }
  ]);

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.uploader.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const ResourceCard = ({ resource }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <FileText className="w-5 h-5 text-blue-400" />
            <span className="text-white/60 text-sm">{resource.fileType}</span>
            <span className="text-white/60 text-sm">•</span>
            <span className="text-white/60 text-sm">{resource.pages} pages</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">{resource.title}</h3>
          <div className="flex items-center space-x-4 text-sm text-white/70">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{resource.uploader}</span>
            </div>
            <div className="flex items-center space-x-1">
              <BookOpen className="w-4 h-4" />
              <span>{resource.subject}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{resource.uploadDate}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">${resource.price}</p>
          <div className="flex items-center space-x-1 text-sm text-white/70">
            <Star className="w-4 h-4 text-yellow-400" />
            <span>{resource.rating}</span>
          </div>
        </div>
      </div>

      <p className="text-white/70 text-sm mb-4">{resource.preview}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs">
          {resource.category}
        </span>
        {resource.tags.map(tag => (
          <span key={tag} className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/80">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-white/70">
          <div className="flex items-center space-x-1">
            <Download className="w-4 h-4" />
            <span>{resource.downloads} downloads</span>
          </div>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors">
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
          <PaymentButton
            amount={resource.price}
            description={`Resource: ${resource.title}`}
            onSuccess={() => alert('Resource purchased! Download link sent to your email.')}
            className="flex items-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Buy & Download</span>
          </PaymentButton>
        </div>
      </div>
    </div>
  );

  const MyResourceCard = ({ resource }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{resource.title}</h3>
          <span className="text-purple-400 text-sm">{resource.category}</span>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs ${
          resource.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
        }`}>
          {resource.status}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="text-center">
          <p className="text-xl font-bold text-white">{resource.downloads}</p>
          <p className="text-white/60 text-sm">Downloads</p>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-green-400">${resource.earnings}</p>
          <p className="text-white/60 text-sm">Earned</p>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-white">${resource.price}</p>
          <p className="text-white/60 text-sm">Price</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400" />
            <p className="text-lg font-bold text-white">{resource.rating}</p>
          </div>
          <p className="text-white/60 text-sm">Rating</p>
        </div>
      </div>

      <div className="flex space-x-3">
        <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-colors">
          Edit
        </button>
        <button className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg transition-colors">
          Analytics
        </button>
        <button className="px-4 bg-red-500/20 hover:bg-red-500/30 text-red-400 py-2 rounded-lg transition-colors">
          Remove
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <h1 className="text-3xl font-bold text-white mb-2">Resource Exchange</h1>
        <p className="text-white/70">Buy, sell, or trade study materials and academic resources</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20">
        {[
          { id: 'browse', label: 'Browse Resources' },
          { id: 'my-resources', label: 'My Resources' },
          { id: 'upload', label: 'Upload Resource' }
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

      {/* Browse Resources Tab */}
      {activeTab === 'browse' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search resources, subjects, or uploaders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {categories.map(category => (
                  <option key={category} value={category} className="bg-gray-800">
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Resources Grid */}
          <div className="space-y-4">
            {filteredResources.map(resource => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      )}

      {/* My Resources Tab */}
      {activeTab === 'my-resources' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myResources.map(resource => (
              <MyResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
          
          {myResources.length === 0 && (
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
              <FileText className="w-12 h-12 text-white/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No resources uploaded yet</h3>
              <p className="text-white/70 mb-6">Start earning by sharing your study materials!</p>
              <button 
                onClick={() => setActiveTab('upload')}
                className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Upload Resource
              </button>
            </div>
          )}
        </div>
      )}

      {/* Upload Resource Tab */}
      {activeTab === 'upload' && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="text-center mb-8">
            <Upload className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Upload Resource</h2>
            <p className="text-white/70">Share your study materials and earn money from downloads</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-white font-medium mb-2">Resource Title</label>
              <input
                type="text"
                placeholder="e.g., Calculus II Complete Notes"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-white font-medium mb-2">Category</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="" className="bg-gray-800">Select category</option>
                  {categories.slice(1).map(category => (
                    <option key={category} value={category} className="bg-gray-800">
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="e.g., Mathematics"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="12.99"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Description</label>
              <textarea
                placeholder="Describe what's included in your resource..."
                rows="4"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Tags</label>
              <input
                type="text"
                placeholder="e.g., calculus, integration, series (separate with commas)"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Upload File</label>
              <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center hover:border-white/40 transition-colors">
                <Upload className="w-12 h-12 text-white/50 mx-auto mb-4" />
                <p className="text-white/70 mb-2">Drag and drop your file here, or click to browse</p>
                <p className="text-white/50 text-sm">Supported formats: PDF, DOCX, PPT (Max 50MB)</p>
                <input
                  type="file"
                  accept=".pdf,.docx,.ppt,.pptx"
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block mt-4 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg cursor-pointer transition-colors"
                >
                  Choose File
                </label>
              </div>
            </div>

            <button className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-medium transition-colors">
              Upload Resource
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourceExchange;
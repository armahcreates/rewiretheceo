import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Brain, 
  Users, 
  TrendingUp, 
  Calendar,
  MessageSquare,
  Settings,
  Bell,
  Search,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  UserCircle
} from 'lucide-react'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const morningBriefing = {
    date: new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    focusFramework: 'Amazon Leadership Principles',
    keyInsight: "Customer Obsession: Today's meetings offer opportunities to gather customer feedback. Use the '5 Whys' technique to understand root causes.",
    metrics: {
      leadershipScore: 87,
      weeklyGrowth: 5,
      streakDays: 23
    },
    todaysTasks: [
      { id: 1, title: "Apply 'Dive Deep' principle in quarterly review", framework: "Amazon", completed: false },
      { id: 2, title: "Conduct Gemba walk in engineering team", framework: "Japanese", completed: true },
      { id: 3, title: "Review competitive positioning strategy", framework: "Art of War", completed: false }
    ]
  }

  const frameworkCards = [
    {
      title: "Amazon Leadership Principles",
      subtitle: "Decision-Making Excellence",
      color: "orange",
      progress: 78,
      tools: ["Decision Trees", "Bar Raiser Interviews", "Working Backwards"],
      nextAction: "Complete Customer Obsession assessment"
    },
    {
      title: "Japanese Management",
      subtitle: "Continuous Improvement",
      color: "blue", 
      progress: 65,
      tools: ["Kaizen Board", "5S Workplace", "Poka-Yoke"],
      nextAction: "Schedule next Gemba walk"
    },
    {
      title: "Art of War Strategy",
      subtitle: "Strategic Positioning",
      color: "red",
      progress: 82,
      tools: ["SWOT Analysis", "Competitive Intel", "Strategic Canvas"],
      nextAction: "Update competitive landscape"
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-gradient mr-8">Rewire the CEO</Link>
              <nav className="hidden md:flex space-x-8">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`${activeTab === 'overview' ? 'text-blue-600 border-blue-600' : 'text-slate-500 border-transparent'} border-b-2 px-1 pb-4 text-sm font-medium hover:text-blue-600`}
                >
                  Overview
                </button>
                <button 
                  onClick={() => setActiveTab('frameworks')}
                  className={`${activeTab === 'frameworks' ? 'text-blue-600 border-blue-600' : 'text-slate-500 border-transparent'} border-b-2 px-1 pb-4 text-sm font-medium hover:text-blue-600`}
                >
                  Frameworks
                </button>
                <button 
                  onClick={() => setActiveTab('community')}
                  className={`${activeTab === 'community' ? 'text-blue-600 border-blue-600' : 'text-slate-500 border-transparent'} border-b-2 px-1 pb-4 text-sm font-medium hover:text-blue-600`}
                >
                  Community
                </button>
                <button 
                  onClick={() => setActiveTab('analytics')}
                  className={`${activeTab === 'analytics' ? 'text-blue-600 border-blue-600' : 'text-slate-500 border-transparent'} border-b-2 px-1 pb-4 text-sm font-medium hover:text-blue-600`}
                >
                  Analytics
                </button>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search insights..." 
                  className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="p-2 text-slate-400 hover:text-slate-600">
                <Bell size={20} />
              </button>
              <button className="p-2 text-slate-400 hover:text-slate-600">
                <Settings size={20} />
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <UserCircle className="text-white" size={20} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Morning Briefing */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Good Morning!</h2>
                  <p className="text-slate-600">{morningBriefing.date}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{morningBriefing.metrics.leadershipScore}</div>
                    <div className="text-sm text-slate-500">Leadership Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">+{morningBriefing.metrics.weeklyGrowth}</div>
                    <div className="text-sm text-slate-500">This Week</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{morningBriefing.metrics.streakDays}</div>
                    <div className="text-sm text-slate-500">Day Streak</div>
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-primary-50 to-blue-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <Brain className="text-blue-600 mr-2" size={24} />
                    <h3 className="text-lg font-semibold">Today's AI Insight</h3>
                  </div>
                  <p className="text-slate-700 mb-3">{morningBriefing.keyInsight}</p>
                  <div className="bg-white p-3 rounded border-l-4 border-blue-500">
                    <div className="text-sm font-medium text-blue-700">Framework Focus: {morningBriefing.focusFramework}</div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4">Today's Leadership Tasks</h3>
                  <div className="space-y-3">
                    {morningBriefing.todaysTasks.map(task => (
                      <div key={task.id} className="flex items-center p-3 bg-white rounded-lg border">
                        <CheckCircle2 className={`mr-3 ${task.completed ? 'text-green-500' : 'text-slate-300'}`} size={20} />
                        <div className="flex-1">
                          <div className={`${task.completed ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                            {task.title}
                          </div>
                          <div className="text-sm text-blue-600">{task.framework}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Framework Toolkits Grid */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">Your Framework Toolkits</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {frameworkCards.map((framework, index) => (
                  <div key={index} className="card hover:shadow-lg transition-shadow">
                    <div className={`bg-${framework.color}-100 p-4 rounded-lg mb-4`}>
                      <h3 className={`text-lg font-semibold text-${framework.color}-800 mb-1`}>
                        {framework.title}
                      </h3>
                      <p className={`text-${framework.color}-600 text-sm`}>{framework.subtitle}</p>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-slate-600 mb-2">
                        <span>Progress</span>
                        <span>{framework.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className={`bg-${framework.color}-500 h-2 rounded-full`}
                          style={{ width: `${framework.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="text-sm font-medium text-slate-700 mb-2">Active Tools:</div>
                      <div className="flex flex-wrap gap-2">
                        {framework.tools.map((tool, i) => (
                          <span key={i} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="border-t pt-4">
                      <div className="text-sm text-slate-600 mb-2">Next Action:</div>
                      <div className="text-sm font-medium text-slate-900">{framework.nextAction}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-4 gap-4">
              <button className="card hover:shadow-md transition-shadow text-center">
                <MessageSquare className="mx-auto mb-3 text-blue-600" size={32} />
                <h3 className="font-semibold text-slate-900 mb-2">Ask Co-Pilot</h3>
                <p className="text-sm text-slate-600">Get instant leadership advice</p>
              </button>
              
              <button className="card hover:shadow-md transition-shadow text-center">
                <Calendar className="mx-auto mb-3 text-blue-600" size={32} />
                <h3 className="font-semibold text-slate-900 mb-2">Schedule Check-in</h3>
                <p className="text-sm text-slate-600">Book your next coaching session</p>
              </button>
              
              <button className="card hover:shadow-md transition-shadow text-center">
                <BookOpen className="mx-auto mb-3 text-blue-600" size={32} />
                <h3 className="font-semibold text-slate-900 mb-2">Framework Library</h3>
                <p className="text-sm text-slate-600">Explore tools and templates</p>
              </button>
              
              <button className="card hover:shadow-md transition-shadow text-center">
                <Users className="mx-auto mb-3 text-blue-600" size={32} />
                <h3 className="font-semibold text-slate-900 mb-2">Join Community</h3>
                <p className="text-sm text-slate-600">Connect with peers</p>
              </button>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <CheckCircle2 className="text-green-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">Completed: Customer Interview Framework</div>
                    <div className="text-sm text-slate-500">2 hours ago • Amazon Principles</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <TrendingUp className="text-blue-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">Leadership Score increased to 87</div>
                    <div className="text-sm text-slate-500">1 day ago • Performance Metrics</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                    <Users className="text-orange-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">Joined: Strategic Planning Workshop</div>
                    <div className="text-sm text-slate-500">3 days ago • Community Event</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'frameworks' && (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-slate-900 mb-4">Framework Toolkits</h1>
              <p className="text-lg text-slate-600">Master proven methodologies from world-class organizations</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {frameworkCards.map((framework, index) => (
                <div key={index} className="card hover:shadow-xl transition-shadow">
                  <div className={`bg-${framework.color}-100 p-6 rounded-lg mb-6`}>
                    <h3 className={`text-2xl font-bold text-${framework.color}-800 mb-2`}>
                      {framework.title}
                    </h3>
                    <p className={`text-${framework.color}-600`}>{framework.subtitle}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm text-slate-600 mb-2">
                        <span>Mastery Progress</span>
                        <span>{framework.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div 
                          className={`bg-${framework.color}-500 h-3 rounded-full`}
                          style={{ width: `${framework.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-3">Available Tools:</h4>
                      <div className="space-y-2">
                        {framework.tools.map((tool, i) => (
                          <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                            <span className="text-sm font-medium">{tool}</span>
                            <ArrowRight size={16} className="text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <button className="btn-primary w-full">
                      Explore Toolkit <ArrowRight className="ml-2" size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'community' && (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-slate-900 mb-4">Leadership Community</h1>
              <p className="text-lg text-slate-600">Connect, learn, and grow with fellow leaders</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-semibold mb-4">Upcoming Workshops</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <div className="font-medium">Strategic Decision Making</div>
                    <div className="text-sm text-slate-600">Tomorrow, 2:00 PM PST</div>
                    <div className="text-sm text-blue-600">32 registered</div>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4">
                    <div className="font-medium">Kaizen Implementation</div>
                    <div className="text-sm text-slate-600">Friday, 10:00 AM PST</div>
                    <div className="text-sm text-blue-600">28 registered</div>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-xl font-semibold mb-4">Active Discussions</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
                    <div>
                      <div className="font-medium">Scaling Team Culture</div>
                      <div className="text-sm text-slate-600">24 replies • Active 2h ago</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-600 rounded-full"></div>
                    <div>
                      <div className="font-medium">Crisis Leadership Strategies</div>
                      <div className="text-sm text-slate-600">18 replies • Active 4h ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-slate-900 mb-4">Leadership Analytics</h1>
              <p className="text-lg text-slate-600">Track your growth and measure your impact</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="card text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">87</div>
                <div className="text-sm text-slate-600">Leadership Score</div>
                <div className="text-xs text-green-600 mt-1">↑5 points this week</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">23</div>
                <div className="text-sm text-slate-600">Daily Streak</div>
                <div className="text-xs text-green-600 mt-1">Personal best!</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">156</div>
                <div className="text-sm text-slate-600">Tools Used</div>
                <div className="text-xs text-blue-600 mt-1">This month</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
                <div className="text-sm text-slate-600">Workshops Attended</div>
                <div className="text-xs text-orange-600 mt-1">This quarter</div>
              </div>
            </div>
            
            <div className="card">
              <h3 className="text-xl font-semibold mb-6">Framework Mastery Progress</h3>
              <div className="space-y-6">
                {frameworkCards.map((framework, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{framework.title}</span>
                      <span className="text-sm text-slate-600">{framework.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className={`bg-${framework.color}-500 h-2 rounded-full`}
                        style={{ width: `${framework.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard 
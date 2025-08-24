import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  Users, 
  ArrowRight,
  Menu,
  X,
  Shield,
  Sparkles,
  Crown,
  Video,
  Calendar,
  TrendingUp,
  Lock,
  Rocket,
  MessageSquare,
  Clock,
  Users2,
  BarChart3,
  Globe,
  MapPin,
  Star,
  Award,
  Zap,
  CheckCircle2,
  Handshake,
  Phone,
  Mail,
  PlayCircle,
  Mic,
  Target
} from 'lucide-react'

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 1000], [0, -50])
  const y2 = useTransform(scrollY, [0, 1000], [0, -25])

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Floating Elements */}
      <div className="floating-element floating-element-1"></div>
      <div className="floating-element floating-element-2"></div>
      <div className="floating-element floating-element-3"></div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 glass-effect border-b border-slate-800/50"
      >
        <div className="container-padding">
          <div className="flex justify-between items-center h-20">
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex-shrink-0">
                <h1 className="text-3xl font-bold text-gradient-corporate flex items-center">
                  <Crown className="mr-3 text-blue-400" size={32} />
                  Rewire the CEO
                </h1>
              </div>
            </motion.div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-8">
                {['Program', 'Workshops', 'Faculty', 'Apply'].map((item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-slate-300 hover:text-blue-400 px-3 py-2 text-sm font-medium transition-all duration-300 relative group"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {item}
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                  </motion.a>
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                  className="ml-4"
                >
                  <Link to="/dashboard" className="btn-corporate">
                    <Sparkles className="mr-2" size={18} />
                    Member Portal
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </motion.div>
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-300 hover:text-blue-400 transition-colors duration-300"
              >
                <motion.div
                  animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.div>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-effect border-t border-slate-800/50"
          >
            <div className="px-4 py-6 space-y-4">
              {['Program', 'Workshops', 'Faculty', 'Apply'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-slate-300 hover:text-blue-400 py-2 text-base font-medium transition-colors duration-300"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
              <div className="pt-4">
                <Link to="/dashboard" className="btn-corporate w-full text-center">Member Portal</Link>
              </div>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center corporate-bg overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute inset-0 z-0" />
        
        <div className="relative z-10 container-padding section-padding">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hero-content"
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mb-12"
            >
              <div className="inline-flex items-center px-8 py-4 rounded-full glass-effect border border-red-700/50 mb-8 group hover:border-red-600/50 transition-all duration-300">
                <Lock className="mr-3 text-red-400" size={20} />
                <span className="text-slate-300 font-semibold text-lg">INVITATION ONLY • 2.7% ACCEPTANCE RATE</span>
              </div>
              
              <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-12">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">127</div>
                  <div className="text-slate-400 text-sm">Current Members</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-400 mb-2">$2.8B</div>
                  <div className="text-slate-400 text-sm">Combined Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-400 mb-2">$47M</div>
                  <div className="text-slate-400 text-sm">Avg Company Size</div>
                </div>
              </div>
            </motion.div>

            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              className="text-6xl md:text-8xl font-bold mb-8 leading-tight"
            >
              The Global CEO<br />
              <span className="text-gradient-corporate font-display">Mastermind</span>
            </motion.h1>
            
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              className="text-2xl md:text-3xl text-slate-300 mb-12 max-w-5xl mx-auto leading-relaxed"
            >
              A 12-month exclusive journey combining 
              <span className="text-blue-400 font-semibold"> quarterly luxury retreats</span>, 
              <span className="text-purple-400 font-semibold"> weekly live workshops</span>, and 
              <span className="text-emerald-400 font-semibold"> peer advisory circles</span> for verified CEOs of $10M+ companies
            </motion.p>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-16"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/application" className="btn-premium">
                  <Crown className="mr-3" size={28} />
                  Apply for 2025 Cohort
                  <ArrowRight className="ml-3" size={28} />
                </Link>
              </motion.div>
              <motion.button 
                className="btn-outline"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <PlayCircle className="mr-3" size={28} />
                Watch Program Overview
              </motion.button>
            </motion.div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="text-center"
            >
              <p className="text-slate-400 text-lg mb-6">NEXT COHORT STARTS: MARCH 2025 • 18 POSITIONS AVAILABLE</p>
              <div className="w-96 h-3 bg-slate-800 rounded-full mx-auto overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '73%' }}
                  transition={{ duration: 2, delay: 1.5 }}
                />
              </div>
              <p className="text-slate-500 mt-3">73% of available positions filled</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Program Overview */}
      <section id="program" className="section-padding corporate-section">
        <motion.div style={{ y: y2 }} className="absolute inset-0 opacity-20" />
        
        <div className="relative z-10 container-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              The <span className="text-gradient-corporate">Year-Long</span> Journey
            </h2>
            <p className="text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              A carefully curated 12-month transformation designed exclusively for CEOs leading companies with $10M+ in annual revenue
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-3 gap-12 mb-20">
            {[
              {
                icon: MapPin,
                title: "Quarterly Luxury Retreats",
                description: "4 exclusive 4-day retreats in world-class destinations. Intimate groups of 32 members maximum.",
                features: ["Napa Valley • Jackson Hole", "Martha's Vineyard • Kiawah Island", "Private villa accommodations", "Michelin-starred dining experiences"],
                color: "blue"
              },
              {
                icon: Mic,
                title: "Weekly Live Workshops",
                description: "48 interactive sessions throughout the year with industry titans and subject matter experts.",
                features: ["Every Tuesday 2-4 PM EST", "Limited to 30 participants", "Interactive Q&A format", "Recorded for member library"],
                color: "purple"
              },
              {
                icon: Users2,
                title: "Monthly Peer Circles",
                description: "Small confidential groups of 6-8 CEOs for strategic guidance and accountability.",
                features: ["Same group all year", "90-minute deep dives", "Crisis leadership support", "24/7 WhatsApp network"],
                color: "emerald"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                className="card-corporate text-center group"
                whileHover={{ scale: 1.03, y: -8 }}
              >
                <div className={`w-24 h-24 bg-gradient-to-br from-${item.color}-500/20 to-${item.color}-600/20 rounded-3xl mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                  <item.icon className={`text-${item.color}-400`} size={48} />
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-gradient-corporate transition-all duration-300">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">{item.description}</p>
                
                <div className="space-y-3">
                  {item.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center justify-center text-slate-400">
                      <CheckCircle2 className={`mr-3 text-${item.color}-400 flex-shrink-0`} size={18} />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Workshops Schedule */}
      <section id="workshops" className="section-padding bg-slate-900/30">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              <span className="text-gradient-corporate">Live</span> Workshop Series
            </h2>
            <p className="text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              48 weeks of intensive learning with the world's top business leaders, innovators, and subject matter experts
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="card-premium">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Calendar className="text-white" size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-gradient-corporate mb-4">This Month's Sessions</h3>
                </div>
                
                <div className="space-y-4">
                  {[
                    { 
                      date: "Jan 16", 
                      topic: "AI Strategy for Scale-Up CEOs", 
                      speaker: "Dr. Amanda Foster, Former CIO Google",
                      time: "2:00 PM EST"
                    },
                    { 
                      date: "Jan 23", 
                      topic: "Capital Allocation Mastery", 
                      speaker: "Lisa Park, Managing Partner Sequoia",
                      time: "2:00 PM EST"
                    },
                    { 
                      date: "Jan 30", 
                      topic: "Crisis Leadership Playbook", 
                      speaker: "David Kumar, Former CEO Uber",
                      time: "2:00 PM EST"
                    }
                  ].map((session, index) => (
                    <motion.div
                      key={index}
                      className="glass-effect p-6 rounded-xl border border-slate-700/50"
                      whileHover={{ scale: 1.02, borderColor: "rgba(148, 163, 184, 0.4)" }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="text-blue-400 font-bold text-xl">{session.date}</div>
                        <div className="text-purple-400 font-medium">{session.time}</div>
                      </div>
                      <div className="text-white font-bold text-lg mb-2">{session.topic}</div>
                      <div className="text-slate-300 italic">{session.speaker}</div>
                    </motion.div>
                  ))}
                </div>
                
                <motion.button
                  className="btn-premium w-full mt-8"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Mic className="mr-2" size={24} />
                  View Full Workshop Calendar
                </motion.button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="card-corporate">
                <h3 className="text-2xl font-bold text-gradient-corporate mb-6">Workshop Categories</h3>
                <div className="space-y-4">
                  {[
                    { icon: Target, title: "Strategic Planning", count: "8 sessions" },
                    { icon: TrendingUp, title: "Growth & Scaling", count: "12 sessions" },
                    { icon: Users, title: "Leadership Development", count: "10 sessions" },
                    { icon: Rocket, title: "Innovation & Technology", count: "8 sessions" },
                    { icon: Globe, title: "Global Markets", count: "6 sessions" },
                    { icon: Handshake, title: "M&A and Exits", count: "4 sessions" }
                  ].map((category, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-slate-800/50 transition-colors duration-300">
                      <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3 rounded-lg">
                        <category.icon className="text-blue-400" size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-semibold">{category.title}</div>
                        <div className="text-slate-400 text-sm">{category.count}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Faculty Network */}
      <section id="faculty" className="section-padding">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              <span className="text-gradient-corporate">World-Class</span> Faculty Network
            </h2>
            <p className="text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              Learn directly from former Fortune 500 CEOs, bestselling authors, and industry pioneers who've built billion-dollar companies
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
            {[
              {
                name: "Sarah Chen",
                title: "Former CEO, Tesla Energy Division",
                company: "Led $2.8B revenue division",
                expertise: "Clean Energy & Scale-Up Strategy",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                credentials: ["Tesla", "McKinsey", "Stanford MBA"]
              },
              {
                name: "Marcus Rodriguez",
                title: "Co-Founder & Former CEO, Stripe",
                company: "$95B valuation at exit",
                expertise: "Fintech & International Expansion",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                credentials: ["Stripe", "Y Combinator", "MIT"]
              },
              {
                name: "Dr. Amanda Foster",
                title: "Former Chief Innovation Officer, Google",
                company: "Led AI/ML initiatives for 2B+ users",
                expertise: "AI Strategy & Product Innovation",
                image: "https://images.unsplash.com/photo-1494790108755-2616b7f45d1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                credentials: ["Google", "DeepMind", "Harvard PhD"]
              },
              {
                name: "James Mitchell",
                title: "Former CEO, Salesforce International",
                company: "Scaled from $500M to $8B ARR",
                expertise: "SaaS Growth & Global Markets",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                credentials: ["Salesforce", "Oracle", "Wharton MBA"]
              },
              {
                name: "Lisa Park",
                title: "Managing Partner, Sequoia Capital",
                company: "$85B in assets under management",
                expertise: "Venture Capital & Exit Strategy",
                image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                credentials: ["Sequoia", "Goldman Sachs", "Princeton"]
              },
              {
                name: "David Kumar",
                title: "Former CEO, Uber Technologies",
                company: "Led company through IPO",
                expertise: "Crisis Leadership & Transformation",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                credentials: ["Uber", "McKinsey", "Stanford GSB"]
              }
            ].map((faculty, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-corporate text-center group"
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <div className="relative mb-8">
                  <img 
                    src={faculty.image} 
                    alt={faculty.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-slate-700 group-hover:border-blue-400 transition-colors duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-full">
                    <Award className="text-white" size={20} />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gradient-corporate transition-all duration-300">
                  {faculty.name}
                </h3>
                <p className="text-blue-400 font-semibold mb-2 text-lg">{faculty.title}</p>
                <p className="text-slate-400 mb-4">{faculty.company}</p>
                <p className="text-slate-300 mb-6 italic text-lg">{faculty.expertise}</p>
                
                <div className="flex flex-wrap gap-2 justify-center">
                  {faculty.credentials.map((cred, idx) => (
                    <span key={idx} className="bg-slate-800 text-slate-300 px-4 py-2 rounded-full text-sm font-medium">
                      {cred}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center px-12 py-6 glass-effect rounded-full border border-slate-700/50">
              <Users2 className="mr-4 text-purple-400" size={32} />
              <span className="text-slate-300 font-semibold text-xl">Plus 40+ additional expert facilitators and guest speakers</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Application Process */}
      <section id="apply" className="section-padding bg-slate-900/30">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              <span className="text-gradient-corporate">Application</span> Process
            </h2>
            <p className="text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              Our rigorous selection process ensures every member contributes to and benefits from our exclusive community
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              {
                step: "01",
                title: "Initial Application",
                description: "Complete our comprehensive application including company financials, leadership philosophy, and growth objectives.",
                duration: "15 minutes",
                icon: MessageSquare
              },
              {
                step: "02", 
                title: "Financial Verification",
                description: "Provide verified revenue documentation and references. We maintain strict confidentiality throughout this process.",
                duration: "2-3 business days",
                icon: Shield
              },
              {
                step: "03",
                title: "Video Interview",
                description: "One-on-one interview with our selection committee to assess cultural fit and commitment to peer learning.",
                duration: "45 minutes",
                icon: Video
              },
              {
                step: "04",
                title: "Membership Decision",
                description: "Receive decision within 5 business days. Approved members receive welcome package and onboarding.",
                duration: "5 business days",
                icon: Crown
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="card-corporate text-center group"
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="text-blue-400 group-hover:text-purple-400 transition-colors duration-300" size={32} />
                  </div>
                  <div className="absolute -top-3 -right-3 bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold w-10 h-10 rounded-full flex items-center justify-center">
                    {step.step}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-gradient-corporate transition-all duration-300">
                  {step.title}
                </h3>
                <p className="text-slate-300 leading-relaxed mb-6 text-lg">{step.description}</p>
                <div className="inline-flex items-center px-4 py-2 bg-slate-800 rounded-full">
                  <Clock className="mr-2 text-slate-400" size={16} />
                  <span className="text-slate-400">{step.duration}</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="card-premium max-w-5xl mx-auto"
          >
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h3 className="text-4xl font-bold text-gradient-corporate mb-10">Membership Requirements</h3>
                <div className="space-y-8">
                  {[
                    { icon: BarChart3, text: "CEO/Founder of company with $10M+ annual revenue" },
                    { icon: Users, text: "Leading organization with 25+ full-time employees" },
                    { icon: TrendingUp, text: "Demonstrable track record of business growth" },
                    { icon: Handshake, text: "Commitment to peer learning and giving back" },
                    { icon: Globe, text: "Willing to travel for quarterly retreats" },
                    { icon: Lock, text: "Agreement to maintain member confidentiality" }
                  ].map((requirement, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-6"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      viewport={{ once: true }}
                    >
                      <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-4 rounded-xl">
                        <requirement.icon className="text-blue-400" size={28} />
                      </div>
                      <span className="text-white font-medium text-xl">{requirement.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-4xl font-bold text-gradient-corporate mb-10">Why Apply Now?</h3>
                <div className="space-y-8 mb-12">
                  {[
                    "Only 18 positions available for 2025 cohort",
                    "Early bird pricing ends February 15, 2025",
                    "Access to our most experienced faculty roster",
                    "Premium retreat locations already secured",
                    "Founding member benefits and recognition"
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-6"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      viewport={{ once: true }}
                    >
                      <Star className="text-yellow-400 flex-shrink-0" size={24} />
                      <span className="text-slate-300 text-xl">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div
                  className="space-y-6"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button className="btn-premium w-full">
                    <Crown className="mr-3" size={32} />
                    Start Your Application
                    <ArrowRight className="ml-3" size={32} />
                  </button>
                  
                  <div className="flex items-center justify-center space-x-8 text-slate-400">
                    <div className="flex items-center">
                      <Phone className="mr-2" size={18} />
                      <span className="text-lg">(555) 123-4567</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="mr-2" size={18} />
                      <span className="text-lg">apply@rewiretheceo.com</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              Ready to <span className="text-gradient-corporate">Transform</span> Your Leadership?
            </h2>
            <p className="text-2xl text-slate-300 mb-16 leading-relaxed max-w-4xl mx-auto">
              Join an exclusive community of visionary CEOs who are redefining what's possible in business and leadership.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-center mb-20">
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/application" className="btn-premium">
                  <Rocket className="mr-3" size={32} />
                  Apply for 2025 Cohort
                  <ArrowRight className="ml-3" size={32} />
                </Link>
              </motion.div>
              <motion.button 
                className="btn-outline"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <Video className="mr-3" size={32} />
                Schedule Discovery Call
              </motion.button>
            </div>
            
            <motion.div
              className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {[
                { icon: Clock, text: "Applications close March 1st", subtext: "Don't miss out" },
                { icon: Users, text: "18 positions remaining", subtext: "Limited availability" },
                { icon: Zap, text: "Decision within 5 days", subtext: "Fast-track process" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl mb-6">
                    <item.icon className="text-blue-400" size={36} />
                  </div>
                  <div className="text-white font-semibold text-2xl mb-2">{item.text}</div>
                  <div className="text-slate-400 text-lg">{item.subtext}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950/95 text-white py-20 border-t border-slate-800/50">
        <div className="container-padding">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <motion.h3 
                className="text-3xl font-bold text-gradient-corporate mb-6 flex items-center"
                whileHover={{ scale: 1.02 }}
              >
                <Crown className="mr-3 text-blue-400" size={28} />
                Rewire the CEO
              </motion.h3>
              <p className="text-slate-400 leading-relaxed mb-8 text-lg">
                The world's most exclusive CEO mastermind program for leaders of $10M+ companies.
              </p>
              <div className="flex space-x-4">
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300 cursor-pointer">
                  <span className="font-bold">in</span>
                </div>
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300 cursor-pointer">
                  <span className="font-bold">tw</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white text-xl">Program</h4>
              <ul className="space-y-3 text-slate-400">
                {['Year-Long Journey', 'Retreat Locations', 'Live Workshops', 'Member Benefits'].map((item) => (
                  <motion.li key={item} whileHover={{ x: 3, color: '#60a5fa' }}>
                    <a href="#" className="hover:text-blue-400 transition-colors duration-300 text-lg">{item}</a>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white text-xl">Membership</h4>
              <ul className="space-y-3 text-slate-400">
                {['Application Process', 'Requirements', 'Faculty Network', 'FAQ'].map((item) => (
                  <motion.li key={item} whileHover={{ x: 3, color: '#a855f7' }}>
                    <a href="#" className="hover:text-purple-400 transition-colors duration-300 text-lg">{item}</a>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white text-xl">Contact</h4>
              <ul className="space-y-3 text-slate-400">
                <motion.li whileHover={{ x: 3, color: '#10b981' }}>
                  <a href="tel:5551234567" className="hover:text-emerald-400 transition-colors duration-300 text-lg">(555) 123-4567</a>
                </motion.li>
                <motion.li whileHover={{ x: 3, color: '#10b981' }}>
                  <a href="mailto:apply@rewiretheceo.com" className="hover:text-emerald-400 transition-colors duration-300 text-lg">apply@rewiretheceo.com</a>
                </motion.li>
                <motion.li whileHover={{ x: 3, color: '#10b981' }}>
                  <span className="hover:text-emerald-400 transition-colors duration-300 text-lg">New York • Los Angeles • London</span>
                </motion.li>
              </ul>
            </div>
          </div>
          <motion.div 
            className="border-t border-slate-800/50 mt-16 pt-10 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-400 text-lg">
              &copy; 2025 Rewire the CEO. All rights reserved. The Global CEO Mastermind Program.
            </p>
            <p className="text-slate-500 mt-3">
              Privacy Policy • Terms of Service • Member Agreement
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage 
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { Users, TrendingUp, Calendar, AlertTriangle, MessageSquare, Settings, Bell, BookOpen, UserCheck, Activity, Clock, Filter, Download, Eye, EyeOff, Brain } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [quizFrequency, setQuizFrequency] = useState({
    phq9: 'weekly',
    gad7: 'biweekly',
    ghq: 'monthly'
  });
  const [notificationSettings, setNotificationSettings] = useState({
    highRisk: true,
    appointments: true,
    systemAlerts: true
  });

  // Mock data for analytics
  const [dashboardData, setDashboardData] = useState({
    totalStudents: 2847,
    activeUsers: 1923,
    highRiskStudents: 127,
    pendingAppointments: 34,
    completedSessions: 256,
    resourceViews: 5432
  });

  const weeklyData = [
    { name: 'Mon', anxiety: 45, depression: 32, stress: 67 },
    { name: 'Tue', anxiety: 52, depression: 38, stress: 71 },
    { name: 'Wed', anxiety: 49, depression: 35, stress: 69 },
    { name: 'Thu', anxiety: 61, depression: 42, stress: 78 },
    { name: 'Fri', anxiety: 58, depression: 41, stress: 82 },
    { name: 'Sat', anxiety: 34, depression: 28, stress: 51 },
    { name: 'Sun', anxiety: 31, depression: 25, stress: 48 }
  ];

  const riskDistribution = [
    { name: 'Low Risk', value: 68, color: '#10B981' },
    { name: 'Moderate Risk', value: 24, color: '#F59E0B' },
    { name: 'High Risk', value: 8, color: '#EF4444' }
  ];

  const monthlyTrends = [
    { month: 'Jan', users: 1200, sessions: 180, resources: 340 },
    { month: 'Feb', users: 1350, sessions: 220, resources: 410 },
    { month: 'Mar', users: 1480, sessions: 245, resources: 480 },
    { month: 'Apr', users: 1620, sessions: 290, resources: 520 },
    { month: 'May', users: 1750, sessions: 320, resources: 580 },
    { month: 'Jun', users: 1923, sessions: 356, resources: 643 }
  ];

  const handleQuizFrequencyChange = (quiz, frequency) => {
    setQuizFrequency(prev => ({
      ...prev,
      [quiz]: frequency
    }));
  };

  const StatCard = ({ icon: Icon, title, value, change, color }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '↗' : '↘'} {Math.abs(change)}% from last month
            </p>
          )}
        </div>
        <Icon className="w-8 h-8" style={{ color }} />
      </div>
    </div>
  );

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Real-time Alert Banner */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl shadow-lg p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6" />
            <div>
              <h3 className="font-semibold">Crisis Alert</h3>
              <p className="text-sm opacity-90">3 students flagged for immediate intervention in the last 24 hours</p>
            </div>
          </div>
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors">
            View Details
          </button>
        </div>
      </div>

      {/* Enhanced Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          icon={Users}
          title="Total Registered Students"
          value={dashboardData.totalStudents.toLocaleString()}
          change={12}
          color="#3B82F6"
        />
        <StatCard
          icon={Activity}
          title="Active Users (30 days)"
          value={dashboardData.activeUsers.toLocaleString()}
          change={8}
          color="#10B981"
        />
        <StatCard
          icon={AlertTriangle}
          title="High Risk Students"
          value={dashboardData.highRiskStudents}
          change={-5}
          color="#EF4444"
        />
        <StatCard
          icon={Calendar}
          title="Pending Appointments"
          value={dashboardData.pendingAppointments}
          change={-15}
          color="#F59E0B"
        />
        <StatCard
          icon={MessageSquare}
          title="AI Chat Sessions"
          value="1,247"
          change={23}
          color="#8B5CF6"
        />
      </div>

      {/* Advanced Analytics Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-time Activity Feed */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Live Activity Feed</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-600 font-medium">Live</span>
            </div>
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {[
              { time: '2 min ago', action: 'High-risk assessment completed', student: 'STU-2847', level: 'critical' },
              { time: '5 min ago', action: 'Counseling session booked', student: 'STU-1923', level: 'normal' },
              { time: '8 min ago', action: 'Meditation resource accessed', student: 'STU-0456', level: 'normal' },
              { time: '12 min ago', action: 'Peer support message posted', student: 'STU-3421', level: 'normal' },
              { time: '15 min ago', action: 'Crisis intervention triggered', student: 'STU-7890', level: 'critical' },
              { time: '18 min ago', action: 'Weekly check-in completed', student: 'STU-5678', level: 'normal' },
              { time: '22 min ago', action: 'Resource video completed', student: 'STU-9012', level: 'normal' },
              { time: '25 min ago', action: 'Anxiety assessment submitted', student: 'STU-3456', level: 'warning' }
            ].map((activity, index) => (
              <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg ${activity.level === 'critical' ? 'bg-red-50 border-l-4 border-red-500' :
                  activity.level === 'warning' ? 'bg-yellow-50 border-l-4 border-yellow-500' :
                    'bg-gray-50 border-l-4 border-gray-300'
                }`}>
                <div className={`w-2 h-2 rounded-full ${activity.level === 'critical' ? 'bg-red-500' :
                    activity.level === 'warning' ? 'bg-yellow-500' :
                      'bg-green-500'
                  }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{activity.action}</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span>{activity.student}</span>
                    <span>•</span>
                    <span>{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Intervention Success Metrics */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Intervention Outcomes</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Early Intervention Success</span>
                <span className="text-sm font-bold text-green-600">87%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Follow-up Compliance</span>
                <span className="text-sm font-bold text-blue-600">72%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Crisis Prevention Rate</span>
                <span className="text-sm font-bold text-purple-600">94%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-green-800">156 students improved this month</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-red-50 hover:bg-red-100 rounded-lg transition-colors group">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="font-medium text-red-800">Review Crisis Cases</span>
              </div>
              <div className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">3</div>
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors group">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-yellow-600" />
                <span className="font-medium text-yellow-800">Schedule Check-ins</span>
              </div>
              <div className="bg-yellow-600 text-white text-xs px-2 py-1 rounded-full">12</div>
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group">
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-800">Peer Support Requests</span>
              </div>
              <div className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">7</div>
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group">
              <div className="flex items-center space-x-3">
                <BookOpen className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-800">Update Resources</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group">
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-purple-800">System Health Check</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Analytics Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Comprehensive Mental Health Trends */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Institution-Wide Mental Health Trends</h3>
              <p className="text-sm text-gray-600">Aggregated data across all {dashboardData.totalStudents.toLocaleString()} registered students</p>
            </div>
            <div className="flex space-x-2">
              <select className="px-3 py-1 text-xs border border-gray-300 rounded-lg">
                <option>All Departments</option>
                <option>Engineering</option>
                <option>Medicine</option>
                <option>Arts & Science</option>
                <option>Commerce</option>
              </select>
              <button className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">7D</button>
              <button className="px-3 py-1 text-xs bg-blue-500 text-white rounded-full">30D</button>
              <button className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">90D</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis label={{ value: 'Number of Students', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
                formatter={(value, name) => [`${value} students`, name]}
                labelFormatter={(label) => `${label} - Institution Overview`}
              />
              <Area type="monotone" dataKey="stress" stackId="1" stroke="#EF4444" fill="#FEE2E2" name="High Stress Reports" />
              <Area type="monotone" dataKey="anxiety" stackId="1" stroke="#F59E0B" fill="#FEF3C7" name="Anxiety Symptoms" />
              <Area type="monotone" dataKey="depression" stackId="1" stroke="#3B82F6" fill="#DBEAFE" name="Depression Indicators" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">↑12%</div>
              <div className="text-xs text-red-800">Stress reports vs last week</div>
              <div className="text-xs text-gray-500 mt-1">67 students avg/day</div>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">↓8%</div>
              <div className="text-xs text-yellow-800">Anxiety cases vs last week</div>
              <div className="text-xs text-gray-500 mt-1">49 students avg/day</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">→3%</div>
              <div className="text-xs text-blue-800">Depression flags vs last week</div>
              <div className="text-xs text-gray-500 mt-1">35 students avg/day</div>
            </div>
          </div>
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">📊 <strong>Data Context:</strong> Shows daily count of students reporting each condition</span>
              <button className="text-blue-600 hover:text-blue-800 font-medium">View Individual Student Trends →</button>
            </div>
          </div>
        </div>

        {/* Risk Assessment & Predictive Analytics */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Risk Assessment & Predictions</h3>
          <div className="space-y-4">
            {/* Current Risk Distribution */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">1,847</div>
                <div className="text-sm text-green-800">Low Risk</div>
                <div className="text-xs text-green-600 mt-1">68% of total</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-yellow-600">653</div>
                <div className="text-sm text-yellow-800">Moderate Risk</div>
                <div className="text-xs text-yellow-600 mt-1">24% of total</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-red-600">217</div>
                <div className="text-sm text-red-800">High Risk</div>
                <div className="text-xs text-red-600 mt-1">8% of total</div>
              </div>
            </div>

            {/* Predictive Insights */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">AI Predictive Insights</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>Exam period stress likely to increase by 23% next week</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>78 students may need proactive outreach based on patterns</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Meditation resources showing 34% improvement correlation</span>
                </div>
              </div>
            </div>

            {/* Weekly Risk Trend */}
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Weekly Risk Trend</h4>
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={weeklyData}>
                  <Line type="monotone" dataKey="anxiety" stroke="#EF4444" strokeWidth={2} dot={false} />
                  <XAxis dataKey="name" tick={false} axisLine={false} />
                  <YAxis tick={false} axisLine={false} />
                  <Tooltip />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Department Performance & Resource Utilization */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Department Performance</h3>
          <div className="space-y-4">
            {[
              { dept: 'Engineering', students: 1247, risk: 'Moderate', color: '#3B82F6' },
              { dept: 'Medicine', students: 456, risk: 'High', color: '#EF4444' },
              { dept: 'Arts & Science', students: 892, risk: 'Low', color: '#10B981' },
              { dept: 'Commerce', students: 623, risk: 'Moderate', color: '#F59E0B' }
            ].map((dept, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-800">{dept.dept}</div>
                  <div className="text-sm text-gray-600">{dept.students} students</div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-medium px-2 py-1 rounded ${dept.risk === 'High' ? 'bg-red-100 text-red-800' :
                      dept.risk === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                    }`}>
                    {dept.risk}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Resource Utilization</h3>
          <div className="space-y-4">
            {[
              { resource: 'Guided Meditations', usage: 89, trend: 'up' },
              { resource: 'Counselor Sessions', usage: 76, trend: 'up' },
              { resource: 'Peer Support Forums', usage: 54, trend: 'down' },
              { resource: 'Crisis Helpline', usage: 34, trend: 'up' },
              { resource: 'Educational Videos', usage: 67, trend: 'stable' }
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{item.resource}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold">{item.usage}%</span>
                    <span className={`text-xs ${item.trend === 'up' ? 'text-green-600' :
                        item.trend === 'down' ? 'text-red-600' : 'text-gray-500'
                      }`}>
                      {item.trend === 'up' ? '↗' : item.trend === 'down' ? '↘' : '→'}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${item.usage > 75 ? 'bg-green-500' :
                        item.usage > 50 ? 'bg-blue-500' :
                          item.usage > 25 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                    style={{ width: `${item.usage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">System Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-green-800">Server Status</span>
              </div>
              <span className="text-green-600 font-semibold">Online</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="font-medium text-blue-800">Response Time</span>
              </div>
              <span className="text-blue-600 font-semibold">127ms</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="font-medium text-purple-800">Database Health</span>
              </div>
              <span className="text-purple-600 font-semibold">Optimal</span>
            </div>
            <div className="mt-4">
              <h4 className="font-medium text-gray-700 mb-2">Usage This Month</h4>
              <ResponsiveContainer width="100%" height={100}>
                <AreaChart data={monthlyTrends.slice(-7)}>
                  <Area type="monotone" dataKey="users" stroke="#3B82F6" fill="#DBEAFE" />
                  <XAxis dataKey="month" tick={false} axisLine={false} />
                  <YAxis tick={false} axisLine={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const QuizManagementTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">Assessment Quiz Frequency Settings</h3>

        <div className="space-y-8">
          {/* PHQ-9 Settings */}
          <div className="border rounded-lg p-6 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-gray-800">PHQ-9 (Depression Screening)</h4>
                <p className="text-sm text-gray-600">Patient Health Questionnaire for depression assessment</p>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-600">Current: {quizFrequency.phq9}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {['daily', 'weekly', 'biweekly', 'monthly'].map((freq) => (
                <button
                  key={freq}
                  onClick={() => handleQuizFrequencyChange('phq9', freq)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${quizFrequency.phq9 === freq
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  {freq.charAt(0).toUpperCase() + freq.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* GAD-7 Settings */}
          <div className="border rounded-lg p-6 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-gray-800">GAD-7 (Anxiety Screening)</h4>
                <p className="text-sm text-gray-600">Generalized Anxiety Disorder 7-item scale</p>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-600">Current: {quizFrequency.gad7}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {['daily', 'weekly', 'biweekly', 'monthly'].map((freq) => (
                <button
                  key={freq}
                  onClick={() => handleQuizFrequencyChange('gad7', freq)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${quizFrequency.gad7 === freq
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  {freq.charAt(0).toUpperCase() + freq.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* GHQ Settings */}
          <div className="border rounded-lg p-6 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-gray-800">GHQ (General Health)</h4>
                <p className="text-sm text-gray-600">General Health Questionnaire for overall wellbeing</p>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-600">Current: {quizFrequency.ghq}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {['daily', 'weekly', 'biweekly', 'monthly'].map((freq) => (
                <button
                  key={freq}
                  onClick={() => handleQuizFrequencyChange('ghq', freq)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${quizFrequency.ghq === freq
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  {freq.charAt(0).toUpperCase() + freq.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h5 className="font-semibold text-blue-800 mb-2">Quiz Schedule Impact</h5>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• More frequent assessments provide better early detection</li>
            <li>• Consider student workload when setting frequencies</li>
            <li>• High-risk students may receive additional prompts regardless of schedule</li>
            <li>• Changes take effect from the next assessment cycle</li>
          </ul>
        </div>

        <div className="mt-6 flex justify-end space-x-3">
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            Reset to Default
          </button>
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );

  const StudentsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Student Monitoring</h3>
          <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
            <button className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 font-semibold">Student ID</th>
                <th className="text-left py-3 px-4 font-semibold">Risk Level</th>
                <th className="text-left py-3 px-4 font-semibold">Last Assessment</th>
                <th className="text-left py-3 px-4 font-semibold">Engagement</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'STU001', risk: 'High', lastAssessment: '2 days ago', engagement: 'Active' },
                { id: 'STU045', risk: 'Moderate', lastAssessment: '1 week ago', engagement: 'Moderate' },
                { id: 'STU123', risk: 'Low', lastAssessment: '3 days ago', engagement: 'High' },
                { id: 'STU278', risk: 'High', lastAssessment: '1 day ago', engagement: 'Low' },
                { id: 'STU156', risk: 'Moderate', lastAssessment: '5 days ago', engagement: 'Active' }
              ].map((student, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">{student.id}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${student.risk === 'High' ? 'bg-red-100 text-red-800' :
                        student.risk === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                      }`}>
                      {student.risk}
                    </span>
                  </td>
                  <td className="py-3 px-4">{student.lastAssessment}</td>
                  <td className="py-3 px-4">{student.engagement}</td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors">
                        <MessageSquare className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const ResourcesTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Resource Management</h3>
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
            Add New Resource
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <BookOpen className="w-8 h-8 text-blue-600 mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Educational Videos</h4>
            <p className="text-sm text-gray-600 mb-3">45 videos available</p>
            <div className="text-sm text-gray-500">Most viewed: "Stress Management Techniques"</div>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <Activity className="w-8 h-8 text-green-600 mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Audio Resources</h4>
            <p className="text-sm text-gray-600 mb-3">28 guided meditations</p>
            <div className="text-sm text-gray-500">Most popular: "5-Minute Breathing Exercise"</div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <BookOpen className="w-8 h-8 text-purple-600 mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Reading Materials</h4>
            <p className="text-sm text-gray-600 mb-3">67 articles & guides</p>
            <div className="text-sm text-gray-500">Recently added: "Exam Anxiety Guide"</div>
          </div>
        </div>
      </div>
    </div>
  );

  const SettingsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">System Settings</h3>

        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Notification Preferences</h4>
            <div className="space-y-3">
              {Object.entries(notificationSettings).map(([key, value]) => (
                <label key={key} className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setNotificationSettings(prev => ({
                      ...prev,
                      [key]: e.target.checked
                    }))}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-gray-700">
                    {key === 'highRisk' ? 'High Risk Student Alerts' :
                      key === 'appointments' ? 'Appointment Notifications' :
                        'System Alert Notifications'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Data Retention</h4>
            <select className="w-full p-3 border border-gray-300 rounded-lg">
              <option>Keep assessment data for 2 years</option>
              <option>Keep assessment data for 1 year</option>
              <option>Keep assessment data for 6 months</option>
            </select>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Crisis Intervention</h4>
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-red-800 font-medium">Emergency Contact: +91-9999999999</p>
              <p className="text-red-600 text-sm mt-2">Automatically contacted when high-risk indicators are detected</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div className="ml-3">
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-xs text-gray-500">Healing J&K</p>
              </div>
            </div>
          </div>
        </div>
      </header>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8 border-b border-gray-200">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'quizzes', label: 'Quiz Management', icon: Clock },
              { id: 'students', label: 'Students', icon: Users },
              { id: 'resources', label: 'Resources', icon: BookOpen },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'quizzes' && <QuizManagementTab />}
        {activeTab === 'students' && <StudentsTab />}
        {activeTab === 'resources' && <ResourcesTab />}
        {activeTab === 'settings' && <SettingsTab />}
      </div>
    </div>
  );
};

export default AdminDashboard;
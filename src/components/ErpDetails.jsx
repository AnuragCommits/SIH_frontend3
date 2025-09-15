import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  Save, 
  Edit2, 
  Trash2, 
  User, 
  BookOpen, 
  Calendar, 
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Brain,
  Send,
  GraduationCap,
  MapPin,
  Users,
  FileText,
  Activity,
  Clock
} from 'lucide-react';

const JKMentorDashboard = () => {
  // Mock student data specific to J&K Higher Education
  const [allStudents] = useState([
    { 
      id: 1, 
      name: 'Aarav Sharma', 
      rollNo: 'CS/2024/001', 
      department: 'Computer Science & Engineering', 
      semester: 5,
      email: 'aarav.sharma@jkuni.edu.in',
      region: 'Jammu'
    },
    { 
      id: 2, 
      name: 'Zara Khan', 
      rollNo: 'ECE/2024/045', 
      department: 'Electronics & Communication', 
      semester: 3,
      email: 'zara.khan@jkuni.edu.in',
      region: 'Kashmir'
    },
    { 
      id: 3, 
      name: 'Rohan Gupta', 
      rollNo: 'ME/2024/078', 
      department: 'Mechanical Engineering', 
      semester: 7,
      email: 'rohan.gupta@jkuni.edu.in',
      region: 'Jammu'
    },
    { 
      id: 4, 
      name: 'Aaliya Wani', 
      rollNo: 'BBA/2024/123', 
      department: 'Business Administration', 
      semester: 4,
      email: 'aaliya.wani@jkuni.edu.in',
      region: 'Kashmir'
    },
    { 
      id: 5, 
      name: 'Vikram Singh', 
      rollNo: 'CE/2024/056', 
      department: 'Civil Engineering', 
      semester: 6,
      email: 'vikram.singh@jkuni.edu.in',
      region: 'Ladakh'
    },
    { 
      id: 6, 
      name: 'Fatima Mir', 
      rollNo: 'MBA/2024/089', 
      department: 'Master of Business Administration', 
      semester: 2,
      email: 'fatima.mir@jkuni.edu.in',
      region: 'Kashmir'
    }
  ]);

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [academicRecords, setAcademicRecords] = useState([]);
  const [notification, setNotification] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Enhanced form state for mental health analysis
  const [formData, setFormData] = useState({
    attendance: '',
    cgpa: '',
    semester: '',
    subjects: '',
    performanceNotes: '',
    examScores: '',
    assignmentGrades: '',
    projectGrades: '',
    // Additional fields for mental health analysis
    academicStress: '3',
    socialEngagement: '3',
    sleepPattern: '3',
    financialStress: '3',
    familySupport: '3',
    extracurricularActivity: '3',
    mentorInteractions: '',
    behavioralChanges: ''
  });

  // Filter students based on search
  const filteredStudents = allStudents.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Reset form
  const resetForm = () => {
    setFormData({
      attendance: '',
      cgpa: '',
      semester: '',
      subjects: '',
      performanceNotes: '',
      examScores: '',
      assignmentGrades: '',
      projectGrades: '',
      academicStress: '3',
      socialEngagement: '3',
      sleepPattern: '3',
      financialStress: '3',
      familySupport: '3',
      extracurricularActivity: '3',
      mentorInteractions: '',
      behavioralChanges: ''
    });
    setSelectedStudent(null);
    setShowForm(false);
    setEditingRecord(null);
  };

  // Show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Handle student selection
  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
    setShowForm(true);
    setEditingRecord(null);
    resetFormData();
  };

  const resetFormData = () => {
    setFormData({
      attendance: '',
      cgpa: '',
      semester: selectedStudent?.semester || '',
      subjects: '',
      performanceNotes: '',
      examScores: '',
      assignmentGrades: '',
      projectGrades: '',
      academicStress: '3',
      socialEngagement: '3',
      sleepPattern: '3',
      financialStress: '3',
      familySupport: '3',
      extracurricularActivity: '3',
      mentorInteractions: '',
      behavioralChanges: ''
    });
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Save academic record
  const handleSave = () => {
    if (!selectedStudent) return;

    const recordData = {
      id: editingRecord ? editingRecord.id : Date.now(),
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      rollNo: selectedStudent.rollNo,
      department: selectedStudent.department,
      region: selectedStudent.region,
      ...formData,
      lastUpdated: new Date().toISOString().split('T')[0],
      timestamp: new Date().toISOString()
    };

    if (editingRecord) {
      setAcademicRecords(prev => 
        prev.map(record => record.id === editingRecord.id ? recordData : record)
      );
      showNotification('Academic record updated successfully!');
    } else {
      setAcademicRecords(prev => [...prev, recordData]);
      showNotification('Academic record saved successfully!');
    }

    resetForm();
  };

  // Edit record
  const handleEdit = (record) => {
    const student = allStudents.find(s => s.id === record.studentId);
    setSelectedStudent(student);
    setEditingRecord(record);
    setFormData({
      attendance: record.attendance || '',
      cgpa: record.cgpa || '',
      semester: record.semester || '',
      subjects: record.subjects || '',
      performanceNotes: record.performanceNotes || '',
      examScores: record.examScores || '',
      assignmentGrades: record.assignmentGrades || '',
      projectGrades: record.projectGrades || '',
      academicStress: record.academicStress || '3',
      socialEngagement: record.socialEngagement || '3',
      sleepPattern: record.sleepPattern || '3',
      financialStress: record.financialStress || '3',
      familySupport: record.familySupport || '3',
      extracurricularActivity: record.extracurricularActivity || '3',
      mentorInteractions: record.mentorInteractions || '',
      behavioralChanges: record.behavioralChanges || ''
    });
    setShowForm(true);
  };

  // Delete record
  const handleDelete = (recordId) => {
    setAcademicRecords(prev => prev.filter(record => record.id !== recordId));
    showNotification('Academic record deleted successfully!', 'error');
  };

  // Send for Mental Health Analysis
  const handleSendForAnalysis = () => {
    if (academicRecords.length === 0) {
      showNotification('No records available for analysis', 'error');
      return;
    }

    setIsAnalyzing(true);
    
    // Prepare data for analysis
    const analysisPayload = {
      university: "Jammu & Kashmir Higher Education",
      analysisDate: new Date().toISOString(),
      totalStudents: academicRecords.length,
      studentRecords: academicRecords.map(record => ({
        studentId: record.studentId,
        studentName: record.studentName,
        rollNo: record.rollNo,
        department: record.department,
        region: record.region,
        academicData: {
          attendance: parseFloat(record.attendance) || 0,
          cgpa: parseFloat(record.cgpa) || 0,
          semester: parseInt(record.semester) || 0,
          subjects: record.subjects,
          examScores: record.examScores,
          assignmentGrades: record.assignmentGrades
        },
        mentalHealthIndicators: {
          academicStress: parseInt(record.academicStress) || 3,
          socialEngagement: parseInt(record.socialEngagement) || 3,
          sleepPattern: parseInt(record.sleepPattern) || 3,
          financialStress: parseInt(record.financialStress) || 3,
          familySupport: parseInt(record.familySupport) || 3,
          extracurricularActivity: parseInt(record.extracurricularActivity) || 3,
          mentorInteractions: record.mentorInteractions,
          behavioralChanges: record.behavioralChanges
        },
        performanceNotes: record.performanceNotes,
        lastUpdated: record.lastUpdated
      }))
    };

    // Simulate API call
    setTimeout(() => {
      console.log('=== J&K HIGHER EDUCATION - MENTAL HEALTH ANALYSIS PAYLOAD ===');
      console.log(JSON.stringify(analysisPayload, null, 2));
      console.log('=== END PAYLOAD ===');
      
      setIsAnalyzing(false);
      showNotification(`Analysis payload sent for ${academicRecords.length} students. Check console for details.`, 'success');
    }, 2000);
  };

  // Get risk level color
  const getRiskLevelColor = (record) => {
    const attendance = parseFloat(record.attendance) || 0;
    const cgpa = parseFloat(record.cgpa) || 0;
    const stressLevel = parseInt(record.academicStress) || 3;
    
    if (attendance < 75 || cgpa < 6 || stressLevel >= 4) {
      return 'bg-red-100 text-red-800';
    } else if (attendance < 85 || cgpa < 7.5 || stressLevel >= 3) {
      return 'bg-yellow-100 text-yellow-800';
    }
    return 'bg-green-100 text-green-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <GraduationCap className="text-blue-600 mr-3" size={32} />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">J&K Higher Education</h1>
              <p className="text-blue-600 font-medium">Mental Health & Academic Performance Dashboard</p>
            </div>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="mr-1" size={16} />
            <span>Jammu & Kashmir University System</span>
            <Users className="ml-4 mr-1" size={16} />
            <span>{academicRecords.length} Students Monitored</span>
          </div>
        </div>

        {/* Notification */}
        {notification && (
          <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center space-x-2 ${
            notification.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
          }`}>
            {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            <span>{notification.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Student Selection Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <User className="mr-2 text-blue-600" size={20} />
                Select Student
              </h2>
              
              {/* Search Bar */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by name, roll no, department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Student List */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredStudents.map(student => (
                  <div
                    key={student.id}
                    onClick={() => handleStudentSelect(student)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedStudent?.id === student.id
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{student.name}</div>
                    <div className="text-sm text-blue-600 font-medium">{student.rollNo}</div>
                    <div className="text-sm text-gray-600">{student.department}</div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded">Sem {student.semester}</span>
                      <span className="text-xs text-gray-500">{student.region}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Analysis Button */}
            {academicRecords.length > 0 && (
              <div className="mt-6 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
                <h3 className="text-lg font-semibold mb-2 flex items-center">
                  <Brain className="mr-2" size={20} />
                  Mental Health Analysis
                </h3>
                <p className="text-sm mb-4 opacity-90">
                  Send academic and behavioral data for depression risk analysis
                </p>
                <button
                  onClick={handleSendForAnalysis}
                  disabled={isAnalyzing}
                  className="w-full bg-white text-purple-600 py-2 px-4 rounded-lg font-medium hover:bg-gray-100 transition-colors disabled:opacity-50 flex items-center justify-center"
                >
                  {isAnalyzing ? (
                    <>
                      <Activity className="mr-2 animate-spin" size={16} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2" size={16} />
                      Send for Analysis
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-2">
            {showForm && selectedStudent ? (
              <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-green-500">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <BookOpen className="mr-2 text-green-600" size={20} />
                  {editingRecord ? 'Edit' : 'Add'} Record for {selectedStudent.name}
                </h2>
                
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Department:</strong> {selectedStudent.department}</div>
                    <div><strong>Region:</strong> {selectedStudent.region}</div>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-3 flex items-center">
                    <FileText className="mr-2" size={18} />
                    Academic Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Attendance Percentage *
                      </label>
                      <input
                        type="number"
                        name="attendance"
                        value={formData.attendance}
                        onChange={handleInputChange}
                        placeholder="85"
                        min="0"
                        max="100"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CGPA *
                      </label>
                      <input
                        type="number"
                        name="cgpa"
                        value={formData.cgpa}
                        onChange={handleInputChange}
                        placeholder="8.5"
                        min="0"
                        max="10"
                        step="0.1"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Current Semester
                      </label>
                      <select
                        name="semester"
                        value={formData.semester}
                        onChange={handleInputChange}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Semester</option>
                        {[1,2,3,4,5,6,7,8].map(sem => (
                          <option key={sem} value={sem}>Semester {sem}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Subjects Enrolled
                      </label>
                      <input
                        type="text"
                        name="subjects"
                        value={formData.subjects}
                        onChange={handleInputChange}
                        placeholder="Data Structures, DBMS, OS"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Mental Health Indicators */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-3 flex items-center">
                    <Brain className="mr-2 text-purple-600" size={18} />
                    Mental Health Indicators
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { key: 'academicStress', label: 'Academic Stress Level', desc: '1=Low, 5=High' },
                      { key: 'socialEngagement', label: 'Social Engagement', desc: '1=Poor, 5=Excellent' },
                      { key: 'sleepPattern', label: 'Sleep Pattern Quality', desc: '1=Poor, 5=Excellent' },
                      { key: 'financialStress', label: 'Financial Stress', desc: '1=Low, 5=High' },
                      { key: 'familySupport', label: 'Family Support', desc: '1=Poor, 5=Excellent' },
                      { key: 'extracurricularActivity', label: 'Extracurricular Participation', desc: '1=None, 5=Very Active' }
                    ].map(field => (
                      <div key={field.key}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {field.label}
                        </label>
                        <select
                          name={field.key}
                          value={formData[field.key]}
                          onChange={handleInputChange}
                          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          {[1,2,3,4,5].map(num => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                        <p className="text-xs text-gray-500 mt-1">{field.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Mentor Interactions
                      </label>
                      <textarea
                        name="mentorInteractions"
                        value={formData.mentorInteractions}
                        onChange={handleInputChange}
                        placeholder="Frequency and quality of mentor meetings..."
                        rows="3"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Behavioral Changes Observed
                      </label>
                      <textarea
                        name="behavioralChanges"
                        value={formData.behavioralChanges}
                        onChange={handleInputChange}
                        placeholder="Any notable changes in behavior, mood, or performance..."
                        rows="3"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Performance Notes
                  </label>
                  <textarea
                    name="performanceNotes"
                    value={formData.performanceNotes}
                    onChange={handleInputChange}
                    placeholder="Overall assessment and recommendations..."
                    rows="3"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={handleSave}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Save className="mr-2" size={16} />
                    {editingRecord ? 'Update' : 'Save'} Record
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center border-t-4 border-gray-300">
                <GraduationCap className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Student</h3>
                <p className="text-gray-600">Choose a student from the list to add or edit their academic and mental health records</p>
              </div>
            )}
          </div>
        </div>

        {/* Academic Records Table */}
        {academicRecords.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-md overflow-hidden border-t-4 border-orange-500">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <TrendingUp className="mr-2 text-orange-600" size={20} />
                Student Records & Risk Assessment
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Details</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Academic</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Updated</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {academicRecords.map(record => (
                    <tr key={record.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <div className="font-medium text-gray-900">{record.studentName}</div>
                          <div className="text-sm text-blue-600">{record.rollNo}</div>
                          <div className="text-sm text-gray-600">{record.department}</div>
                          <div className="text-xs text-gray-500">{record.region}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">Attendance:</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              parseFloat(record.attendance) >= 75 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {record.attendance}%
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">CGPA:</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              parseFloat(record.cgpa) >= 7 
                                ? 'bg-green-100 text-green-800' 
                                : parseFloat(record.cgpa) >= 5
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {record.cgpa}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">Sem {record.semester}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(record)}`}>
                          <Activity className="mr-1" size={12} />
                          {getRiskLevelColor(record).includes('red') ? 'High Risk' : 
                           getRiskLevelColor(record).includes('yellow') ? 'Medium Risk' : 'Low Risk'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        <div className="flex items-center">
                          <Clock className="mr-1" size={12} />
                          {record.lastUpdated}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                        <button
                          onClick={() => handleEdit(record)}
                          className="text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(record.id)}
                          className="text-red-600 hover:text-red-800 transition-colors inline-flex items-center ml-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JKMentorDashboard;
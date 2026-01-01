import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Users, ArrowLeft, TrendingUp, Award, BookOpen, LogOut, Loader, Settings } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import { Trans, useTranslation } from 'react-i18next';
import { useLanguage } from '../Contexts/LanguageContext';
import { dashboardService } from '../Services/Services';

const COLORS = ['#4f46e5', '#7c3aed', '#ec4899', '#f59e0b', '#ef4444'];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();
  const { lang } = useLanguage();
  const [studentData, setStudentData] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [gradeDistribution, setGradeDistribution] = useState([]);
  const [attendanceTrend, setAttendanceTrend] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

const fetchDashboardData = async () => {
  try {
    const { students, performance, grades, attendance } = 
      await dashboardService.getStudentDashboardData();
    setStudentData(students);
    setPerformanceData(performance);
    setGradeDistribution(grades);
    setAttendanceTrend(attendance);
  } catch (error) {
    console.error(t('studentDashboard.fetchError'), error);
  } finally {
    setIsLoading(false);
  }
};

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader className="w-8 h-8 text-cyan-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl text-gray-900">
              <Trans i18nKey="studentDashboard.title">Student Dashboard</Trans>
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            <Trans i18nKey="studentDashboard.subtitle">Overview of student performance and analytics</Trans>
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">
                <Trans i18nKey="studentDashboard.totalStudents">Total Students</Trans>
              </span>
              <Users className="w-5 h-5 text-cyan-600" />
            </div>
            <p className="text-3xl text-gray-900">{studentData.length}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">
                <Trans i18nKey="studentDashboard.avgAttendance">Avg Attendance</Trans>
              </span>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl text-gray-900">93%</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">
                <Trans i18nKey="studentDashboard.avgGPA">Avg GPA</Trans>
              </span>
              <Award className="w-5 h-5 text-yellow-600" />
            </div>
            <p className="text-3xl text-gray-900">3.6</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">
                <Trans i18nKey="studentDashboard.honorStudents">Honor Students</Trans>
              </span>
              <BookOpen className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl text-gray-900">5</p>
          </div>
        </div>

        {/* Charts  */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Performance */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4 text-gray-900">
              <Trans i18nKey="studentDashboard.performanceBySubject">Average Performance by Subject</Trans>
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey={lang == "ar" ? "Ar_subject" :"subject"} stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Bar dataKey="average" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Grade  */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4 text-gray-900">
              <Trans i18nKey="studentDashboard.gradeDistribution">Grade Distribution</Trans>
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={gradeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance  */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <h2 className="text-xl mb-4 text-gray-900">
            <Trans i18nKey="studentDashboard.attendanceTrend">Attendance Trend (Last 6 Months)</Trans>
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[80, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Line type="monotone" dataKey="rate" stroke="#4f46e5" strokeWidth={3} dot={{ fill: '#4f46e5', r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Student  */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl text-gray-900">
              <Trans i18nKey="studentDashboard.studentList">Student List</Trans>
            </h2>
            <button
              onClick={() => navigate('/system/manage-students')}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
            >
              <Settings className="w-4 h-4" />
              <Trans i18nKey="studentDashboard.manageStudents">Manage Students</Trans>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="studentDashboard.table.id">ID</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="studentDashboard.table.name">Name</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="studentDashboard.table.grade">Grade</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="studentDashboard.table.attendance">Attendance</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="studentDashboard.table.gpa">GPA</Trans>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {studentData.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-900">{student.id}</td>
                    <td className="px-6 py-4 text-gray-900">
                      {lang === "ar" && student.Ar_name ? student.Ar_name : student.name}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm ${
                        student.grade.startsWith('A') ? 'bg-green-100 text-green-700' :
                        student.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {student.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">{student.attendance}%</td>
                    <td className="px-6 py-4 text-gray-900">{student.gpa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
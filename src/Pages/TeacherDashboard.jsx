import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Award, TrendingUp, LogOut, Loader, BookOpen, Settings } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { Trans, useTranslation } from 'react-i18next';
import { useLanguage } from '../Contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { teacherService } from '../Services/Services';

const COLORS = ['#4f46e5', '#7c3aed', '#ec4899', '#f59e0b'];

// Performance metrics 
const performanceMetrics = [
  { metric: 'Teaching', value: 90 },
  { metric: 'Communication', value: 85 },
  { metric: 'Innovation', value: 88 },
  { metric: 'Collaboration', value: 92 },
  { metric: 'Organization', value: 87 },
];
const ArPerformanceMetrics = [
  { metric: 'التدريس', value: 90 },
  { metric: 'التواصل', value: 85 },
  { metric: 'الابداع', value: 88 },
  { metric: 'التعاون', value: 92 },
  { metric: 'التنظيم', value: 87 },
];

const experienceDistribution = [
  { name: '0-5 years', value: 15 },
  { name: '6-10 years', value: 30 },
  { name: '11-15 years', value: 35 },
  { name: '16+ years', value: 20 },
];

const ArExperienceDistribution = [
  { name: '0-5 سنوات', value: 15 },
  { name: '6-10 سنوات', value: 30 },
  { name: '11-15 سنوات', value: 35 },
  { name: '16+ سنوات', value: 20 },
];

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [teacherData, setTeacherData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const data = await teacherService.getAll();
     setTeacherData(data);
    } catch (error) {
      console.error(t('teacherDashboard.fetchError'), error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const subjectEnrollment = teacherData.map(teacher => ({
    subject: lang == "ar" ? teacher.Ar_subject : teacher.subject,
    students: teacher.students
  }));

  const totalStudents = teacherData.reduce((sum, teacher) => sum + teacher.students, 0);
  const avgExperience = teacherData.length > 0
    ? Math.round(teacherData.reduce((sum, teacher) => sum + teacher.experience, 0) / teacherData.length)
    : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader className="w-8 h-8 main-color animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl ">
              <Trans i18nKey="teacherDashboard.title">Teacher Dashboard</Trans>
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            <Trans i18nKey="teacherDashboard.subtitle">Overview of faculty and teaching analytics</Trans>
          </p>
        </div>

        {/*  Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">
                <Trans i18nKey="teacherDashboard.totalTeachers">Total Teachers</Trans>
              </span>
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl ">{teacherData.length}</p>
            <p className="text-sm text-green-600 mt-1">
              <Trans i18nKey="teacherDashboard.activeFaculty">Active faculty</Trans>
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">
                <Trans i18nKey="teacherDashboard.totalStudents">Total Students</Trans>
              </span>
              <TrendingUp className="w-5 h-5 main-color" />
            </div>
            <p className="text-3xl ">{totalStudents}</p>
            <p className="text-sm text-green-600 mt-1">
              <Trans i18nKey="teacherDashboard.acrossAllSubjects">Across all subjects</Trans>
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">
                <Trans i18nKey="teacherDashboard.avgExperience">Avg Experience</Trans>
              </span>
              <Award className="w-5 h-5 text-yellow-600" />
            </div>
            <p className="text-3xl ">{avgExperience} <Trans i18nKey="teacherDashboard.years">yrs</Trans></p>
            <p className="text-sm text-gray-600 mt-1">
              <Trans i18nKey="teacherDashboard.teachingExperience">Teaching experience</Trans>
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">
                <Trans i18nKey="teacherDashboard.avgClasses">Avg Classes</Trans>
              </span>
              <BookOpen className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl ">4.5</p>
            <p className="text-sm text-green-600 mt-1">
              <Trans i18nKey="teacherDashboard.perTeacher">Per teacher</Trans>
            </p>
          </div>
        </div>

        {/* Charts  */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/*  Enrollment */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4 ">
              <Trans i18nKey="teacherDashboard.studentsPerSubject">Students per Subject</Trans>
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectEnrollment}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="subject" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Bar dataKey="students" fill="#7c3aed" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Experience  */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4 ">
              <Trans i18nKey="teacherDashboard.experienceDistribution">Experience Distribution</Trans>
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={lang == "ar" ? ArExperienceDistribution : experienceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {experienceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance  */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <h2 className="text-xl mb-4 ">
            <Trans i18nKey="teacherDashboard.performanceMetrics">Average Faculty Performance Metrics</Trans>
          </h2>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={lang == "ar" ? ArPerformanceMetrics : performanceMetrics }>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="metric" stroke="#6b7280" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
              <Radar name={t('teacherDashboard.performance')} dataKey="value" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.6} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Teacher List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
           <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl ">
              <Trans i18nKey="teacherDashboard.facultyDirectory">Faculty Directory</Trans>
            </h2>
             <button
              onClick={() => navigate('/system/manage-teachers')}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
            >
              <Settings className="w-4 h-4" />
              <Trans i18nKey="teacherDashboard.manageTeachers">Manage Teachers</Trans>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="teacherDashboard.id">ID</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="teacherDashboard.name">Name</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="teacherDashboard.subject">Subject</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="teacherDashboard.students">Students</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="teacherDashboard.experience">Experience</Trans>
                  </th>
                  <th className="px-6 py-3 text-start text-gray-600">
                    <Trans i18nKey="teacherDashboard.classes">Classes</Trans>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {teacherData.map((teacher) => (
                  <tr key={teacher.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 ">{teacher.id}</td>
                    <td className="px-6 py-4 ">{lang === "ar" ? teacher.Ar_name : teacher.name}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700">
                        {lang == "ar" ? teacher.Ar_subject :teacher.subject}
                      </span>
                    </td>
                    <td className="px-6 py-4 ">{teacher.students}</td>
                    <td className="px-6 py-4 ">{teacher.experience} <Trans i18nKey="teacherDashboard.yearsText">years</Trans></td>
                    <td className="px-6 py-4 ">{teacher.classes}</td>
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
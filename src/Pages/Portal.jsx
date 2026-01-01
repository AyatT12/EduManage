import { useNavigate } from 'react-router-dom';
import { Users, BookOpen } from 'lucide-react';
import { Trans, useTranslation } from 'react-i18next';
import { useLanguage } from '../Contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

export default function Portal() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const { lang } = useLanguage();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className='flex items-center justify-center' style={{background:"#98d2c02e", flex:"1"}}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4 ">
            <Trans i18nKey="Portal.title">Select Portal</Trans>
          </h1>
          <p className="text-lg text-gray-600">
            <Trans i18nKey="Portal.subtitle">Select the control panel to view the data</Trans>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Students Card */}
          <button
            onClick={() => navigate('/system/student-dashboard')}
            className="group bg-white p-10 rounded-2xl shadow-md border-2 border-gray-200 hover:border-cyan-500 border-dashed  hover:shadow-xl transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-6 group-hover:main-color-bg transition-colors">
                <Users className="w-10 h-10 main-color group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-3xl mb-3 ">
                <Trans i18nKey="Portal.students">Students</Trans>
              </h2>
              <p className="text-gray-600 mb-6">
                <Trans i18nKey="Portal.studentsDescription">
                  Access student information, performance metrics, and detailed analytics
                </Trans>
              </p>
              <span className="main-color group-hover:text-indigo-700 flex items-center gap-2">
                <Trans i18nKey="Portal.enterDashboard">Enter Dashboard</Trans>
                <span className={`transform group-hover:translate-x-1 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`}>
                 →
                </span>
              </span>
            </div>
          </button>

          {/* Teachers Card */}
          <button
            onClick={() => navigate('/system/teacher-dashboard')}
            className="group bg-white p-10 rounded-2xl shadow-md border-2 border-gray-200 hover:border-cyan-500 border-dashed hover:shadow-xl transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-6  transition-colors">
                <BookOpen className="w-10 h-10 text-purple-600 transition-colors" />
              </div>
              <h2 className="text-3xl mb-3 ">
                <Trans i18nKey="Portal.teachers">Teachers</Trans>
              </h2>
              <p className="text-gray-600 mb-6">
                <Trans i18nKey="Portal.teachersDescription">
                  View teacher list, subjects taught, and performance statistics
                </Trans>
              </p>
              <span className="text-purple-600 group-hover:text-purple-700 flex items-center gap-2">
                <Trans i18nKey="Portal.enterDashboard">Enter Dashboard</Trans>
                <span className={`transform group-hover:translate-x-1 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`}>
                  →
                </span>
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
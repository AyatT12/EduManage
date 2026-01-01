import { BookOpen, Users, Award, BookOpenText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Trans } from 'react-i18next';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { useLanguage } from '../Contexts/LanguageContext';

export default function Home() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const { refreshTrigger } = useLanguage(); 
  const [key, setKey] = useState(0);

  const HandleNavigate = (page) => {
    navigate(page);
  };
  
  useEffect(() => {
    setKey(prev => prev + 1);
  }, [refreshTrigger]);
  
  useEffect(() => {
  }, [i18n.language, refreshTrigger]);
  
  return (
    <div className="min-h-screen">

      {/* HERO */}
      <div className="hero">
        <div className="text-center">
          <h1 className="Title tracking-tight">
            <Trans i18nKey="home.hero.title">
              Online School Management Software
            </Trans>
          </h1>

          <p className="text-xl max-w-3xl mx-auto mb-12">
            <Trans i18nKey="home.hero.description">
              A smart school management platform that simplifies administration,
              enhances communication, and empowers better learning experiences.
            </Trans>
          </p>

          <button
            onClick={() => HandleNavigate('/login')}
            className="bg-white main-color px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors shadow-md"
            style={{ fontSize: "18px", fontWeight: "600" }}
          >
            <Trans i18nKey="home.hero.cta">
              Get Started Now
            </Trans>
          </button>
        </div>
      </div>

      {/* INTRO */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="Title tracking-tight flex items-center justify-center gap-3">
            <BookOpenText className="w-10 h-12" />
           EduManage
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            <Trans i18nKey="home.intro.description">
              Streamline your educational institution with our comprehensive
              management platform. Track students, manage teachers, and monitor
              performance all in one place.
            </Trans>
          </p>

          <img
            src="https://lirp.cdn-website.com/cf94c19e/dms3rep/multi/opt/Devices42024-NewAdminPlus2024-1920w.png"
            alt="Platform Preview"
          />
        </div>

        {/* FEATURES */}
        <section className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">
              <Trans i18nKey="home.features.title">
                Powerful Features
              </Trans>
            </h2>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              <Trans i18nKey="home.features.subtitle">
                Everything you need to manage your educational institution efficiently
              </Trans>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 main-color" />
              </div>

              <h3 className="text-xl mb-3">
                <Trans i18nKey="home.features.studentManagement.title">
                  Student Management
                </Trans>
              </h3>

              <p className="text-gray-600">
                <Trans i18nKey="home.features.studentManagement.description">
                  Comprehensive student tracking with detailed profiles, attendance
                  records, and performance analytics.
                </Trans>
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 main-color" />
              </div>

              <h3 className="text-xl mb-3">
                <Trans i18nKey="home.features.teacherPortal.title">
                  Teacher Portal
                </Trans>
              </h3>

              <p className="text-gray-600">
                <Trans i18nKey="home.features.teacherPortal.description">
                  Dedicated dashboard for teachers to manage subjects, view schedules,
                  and track student progress.
                </Trans>
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 main-color" />
              </div>

              <h3 className="text-xl mb-3">
                <Trans i18nKey="home.features.performanceAnalytics.title">
                  Performance Analytics
                </Trans>
              </h3>

              <p className="text-gray-600">
                <Trans i18nKey="home.features.performanceAnalytics.description">
                  Real-time insights and visualizations to help make data-driven decisions
                  for better outcomes.
                </Trans>
              </p>
            </div>

          </div>
        </section>
      </div>

      {/* TRUST */}
      <section className="mt-32 mb-20 bg-[#7ab537]">
        <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8">

            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                <Trans i18nKey="home.trust.title">
                  Trusted by Schools
                </Trans>
              </h2>

              <p className="text-white/90 leading-relaxed max-w-xl">
                <Trans i18nKey="home.trust.description">
                  Our Software is a leader in school management software for schools.
                </Trans>
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                <Trans i18nKey="home.global.title">
                  …And Around the World!
                </Trans>
              </h2>

              <p className="text-white/90 leading-relaxed max-w-xl">
                <Trans i18nKey="home.global.description">
                  We provide school management systems to International Schools in more
                  than 120 countries around the world.
                </Trans>
              </p>
            </div>

          </div>

          <div className="flex justify-center lg:justify-end">
            <img
              src="https://lirp.cdn-website.com/cf94c19e/dms3rep/multi/opt/Line-Icon_PlusPortals-2da0302c-1920w.png"
              alt="Global School Network"
              className="w-64 md:w-80 object-contain drop-shadow-lg"
            />
          </div>
        </div>
      </section>

      {/*  */}
      <section className="pb-6 flex justify-center">
        <div className="main-color-bg rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl mb-4">
            <Trans i18nKey="home.cta.title">
              Ready to Get Started?
            </Trans>
          </h2>

          <p className="text-xl mb-8 text-indigo-100">
            <Trans i18nKey="home.cta.description">
              Join thousands of educational institutions using EduManage
            </Trans>
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => HandleNavigate('/login')}
              className="bg-white main-color px-8 py-3 rounded-lg"
            >
              <Trans i18nKey="home.cta.signIn">
                Sign In
              </Trans>
            </button>

            <button
              onClick={() => HandleNavigate('/register')}
              className="bg-transparent border-2 border-white px-8 py-3 rounded-lg"
            >
              <Trans i18nKey="home.cta.register">
                Register Now
              </Trans>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

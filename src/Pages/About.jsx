import { useNavigate } from 'react-router-dom';
import { BookOpenText, Users, BookOpen, Award, Target, Heart, Lightbulb } from 'lucide-react';
import { Trans } from 'react-i18next';

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen cover">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-20">
          <h1 className="Title tracking-tight">
            <Trans i18nKey="about.title">About EduManage</Trans>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            <Trans i18nKey="about.description">
              Empowering educational institutions with innovative technology solutions to create better learning environments and outcomes.
            </Trans>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-sm border-2 border-dashed border-gray-500">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 main-color" />
            </div>
            <h2 className="text-2xl mb-4">
              <Trans i18nKey="about.mission.title">Our Mission</Trans>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              <Trans i18nKey="about.mission.description">
                To revolutionize education management by providing intuitive, comprehensive, and efficient tools that enable educators to focus on what matters most - nurturing young minds and fostering academic excellence.
              </Trans>
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border-2 border-dashed border-gray-500">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Lightbulb className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-2xl mb-4">
              <Trans i18nKey="about.vision.title">Our Vision</Trans>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              <Trans i18nKey="about.vision.description">
                To become the leading education management platform globally, recognized for innovation, reliability, and positive impact on educational institutions of all sizes, creating a connected ecosystem for learning.
              </Trans>
            </p>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl text-center mb-12">
            <Trans i18nKey="about.values.title">Our Core Values</Trans>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">

            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 main-color" />
              </div>
              <h3 className="text-xl mb-3">
                <Trans i18nKey="about.values.excellence.title">Excellence</Trans>
              </h3>
              <p className="text-gray-600">
                <Trans i18nKey="about.values.excellence.description">
                  We strive for excellence in everything we do, from product development to customer support.
                </Trans>
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl mb-3">
                <Trans i18nKey="about.values.collaboration.title">Collaboration</Trans>
              </h3>
              <p className="text-gray-600">
                <Trans i18nKey="about.values.collaboration.description">
                  We believe in the power of collaboration between educators, students, and technology.
                </Trans>
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl mb-3">
                <Trans i18nKey="about.values.innovation.title">Innovation</Trans>
              </h3>
              <p className="text-gray-600">
                <Trans i18nKey="about.values.innovation.description">
                  We continuously innovate to stay ahead of educational trends and technological advances.
                </Trans>
              </p>
            </div>

          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-12 rounded-2xl border border-indigo-200">
          <h2 className="text-4xl text-center mb-12">
            <Trans i18nKey="about.whyChoose.title">Why Choose EduManage?</Trans>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">

            <div className="flex gap-4">
              <div className="w-10 h-10 main-color-bg rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl mb-2">
                  <Trans i18nKey="about.whyChoose.studentManagement.title">Comprehensive Student Management</Trans>
                </h3>
                <p className="text-gray-600">
                  <Trans i18nKey="about.whyChoose.studentManagement.description">
                    Track student progress, attendance, grades, and performance with detailed analytics and reporting tools.
                  </Trans>
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 main-color-bg rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl mb-2">
                  <Trans i18nKey="about.whyChoose.teacherPortal.title">Teacher Portal</Trans>
                </h3>
                <p className="text-gray-600">
                  <Trans i18nKey="about.whyChoose.teacherPortal.description">
                    Dedicated tools for teachers to manage classes, subjects, and student interactions efficiently.
                  </Trans>
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 main-color-bg rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl mb-2">
                  <Trans i18nKey="about.whyChoose.performance.title">Performance Analytics</Trans>
                </h3>
                <p className="text-gray-600">
                  <Trans i18nKey="about.whyChoose.performance.description">
                    Real-time insights and visualizations to make data-driven decisions for improved outcomes.
                  </Trans>
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 main-color-bg rounded-lg flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl mb-2">
                  <Trans i18nKey="about.whyChoose.easyUse.title">Easy to Use</Trans>
                </h3>
                <p className="text-gray-600">
                  <Trans i18nKey="about.whyChoose.easyUse.description">
                    Intuitive interface designed for users of all technical skill levels with comprehensive support.
                  </Trans>
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

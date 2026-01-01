import { useNavigate } from 'react-router-dom';
import { BookOpenText, Users, BookOpen, TrendingUp, Calendar, MessageSquare, FileText, Shield } from 'lucide-react';
import { useLanguage } from '../Contexts/LanguageContext';

export default function Services() {
  const navigate = useNavigate();
  const { lang } = useLanguage();

  const services = [
    {
      icon: Users,
      enTitle: 'Student Management',
      arTitle: 'إدارة الطلاب',
      enDescription: 'Comprehensive student database with profiles, attendance, grades, and performance tracking.',
      arDescription: 'قاعدة بيانات شاملة للطلاب مع ملفات تعريف الحضور والدرجات وأداء الطلاب.',
      features: [
        { en: 'Digital student records', ar: 'سجلات الطلاب الرقمية' },
        { en: 'Attendance tracking', ar: 'تتبع الحضور' },
        { en: 'Grade management', ar: 'إدارة الدرجات' },
        { en: 'Performance analytics', ar: 'تحليلات الأداء' }
      ]
    },
    {
      icon: BookOpen,
      enTitle: 'Teacher Portal',
      arTitle: 'بوابة المعلمين',
      enDescription: 'Dedicated dashboard for teachers to manage classes, subjects, and student progress.',
      arDescription: 'لوحة تحكم مخصصة للمعلمين لإدارة الصفوف والمواد وتقدم الطلاب.',
      features: [
        { en: 'Class scheduling', ar: 'جدولة الصفوف' },
        { en: 'Subject management', ar: 'إدارة المواد' },
        { en: 'Assignment tracking', ar: 'تتبع الواجبات' },
        { en: 'Student communication', ar: 'التواصل مع الطلاب' }
      ]
    },
    {
      icon: TrendingUp,
      enTitle: 'Analytics & Reporting',
      arTitle: 'التحليلات والتقارير',
      enDescription: 'Advanced reporting tools with real-time insights and visual dashboards.',
      arDescription: 'أدوات تقارير متقدمة مع رؤى في الوقت الفعلي ولوحات معلومات مرئية.',
      features: [
        { en: 'Custom reports', ar: 'تقارير مخصصة' },
        { en: 'Performance trends', ar: 'اتجاهات الأداء' },
        { en: 'Comparative analysis', ar: 'تحليل مقارن' },
        { en: 'Export capabilities', ar: 'إمكانية التصدير' }
      ]
    },
    {
      icon: Calendar,
      enTitle: 'Schedule Management',
      arTitle: 'إدارة الجداول',
      enDescription: 'Integrated calendar system for managing classes, events, and important dates.',
      arDescription: 'نظام تقويم متكامل لإدارة الصفوف والفعاليات والتواريخ الهامة.',
      features: [
        { en: 'Automated scheduling', ar: 'جدولة تلقائية' },
        { en: 'Event notifications', ar: 'إشعارات الفعاليات' },
        { en: 'Resource booking', ar: 'حجز الموارد' },
        { en: 'Conflict detection', ar: 'كشف التعارضات' }
      ]
    },
    {
      icon: MessageSquare,
      enTitle: 'Communication Hub',
      arTitle: 'مركز التواصل',
      enDescription: 'Centralized communication platform for teachers, students, and parents.',
      arDescription: 'منصة تواصل مركزية للمعلمين والطلاب وأولياء الأمور.',
      features: [
        { en: 'In-app messaging', ar: 'الرسائل داخل التطبيق' },
        { en: 'Announcements', ar: 'الإعلانات' },
        { en: 'Email integration', ar: 'تكامل البريد الإلكتروني' },
        { en: 'Notification system', ar: 'نظام الإشعارات' }
      ]
    },
    {
      icon: FileText,
      enTitle: 'Document Management',
      arTitle: 'إدارة المستندات',
      enDescription: 'Secure storage and organization for all educational documents and resources.',
      arDescription: 'تخزين آمن وتنظيم لجميع المستندات والموارد التعليمية.',
      features: [
        { en: 'Cloud storage', ar: 'التخزين السحابي' },
        { en: 'Version control', ar: 'التحكم بالإصدارات' },
        { en: 'Access permissions', ar: 'أذونات الوصول' },
        { en: 'Quick search', ar: 'بحث سريع' }
      ]
    },
  ];

  return (
    <div className="min-h-screen cover">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <h1 className="Title tracking-tight">
            {lang === 'ar' ? 'خدماتنا' : 'Our Services'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {lang === 'ar'
              ? 'حلول شاملة مصممة لتبسيط كل جانب من إدارة المدرسة وتحسين التجربة التعليمية.'
              : 'Comprehensive solutions designed to streamline every aspect of school management and enhance the educational experience.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm border-2 border-dashed border-gray-500 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 main-color" />
                </div>
                <h3 className="text-2xl mb-3">{lang === 'ar' ? service.arTitle : service.enTitle}</h3>
                <p className="text-gray-600 mb-4">{lang === 'ar' ? service.arDescription : service.enDescription}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="main-color mt-1">✓</span>
                      <span>{lang === 'ar' ? feature.ar : feature.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowLeft, Plus, Edit2, Trash2, X, Save, Loader, Search, Filter, Mail, Users, Phone, Calendar, Award } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Trans, useTranslation } from 'react-i18next';
import { useLanguage } from '../Contexts/LanguageContext';
import { teacherService } from '../Services/Services';

export default function ManageTeachers() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const { lang } = useLanguage();
  const [teachers, setTeachers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [formData, setFormData] = useState({
    name: '',
    Ar_name: '',
    subject: '',
    Ar_subject: '',
    email: '',
    phone: '',
    experience: '',
    classes: '',
    students: '',
    qualification: ''
  });
  const [formErrors, setFormErrors] = useState({});

  const subjectOptions = ['Mathematics', 'Science', 'English', 'History', 'Arts', 'Physical Education', 'Computer Science', 'Physics', 'Chemistry', 'Biology'];
  const qualificationOptions = ['PhD', 'Masters', 'Bachelors', 'Diploma', 'Certification'];

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const data = await teacherService.getAll();
      setTeachers(data);
    } catch (error) {
      console.error(t('manageTeachers.fetchError'), error);
    } finally {
      setIsLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = t('manageTeachers.errors.nameRequired');
    }

    if (!formData.Ar_name.trim()) {
      errors.Ar_name = t('manageTeachers.errors.arNameRequired');
    }

    if (!formData.subject) {
      errors.subject = t('manageTeachers.errors.subjectRequired');
    }

    if (!formData.email) {
      errors.email = t('manageTeachers.errors.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = t('manageTeachers.errors.emailInvalid');
    }

    if (formData.phone && !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(formData.phone)) {
      errors.phone = t('manageTeachers.errors.phoneInvalid');
    }

    const experience = parseInt(formData.experience);
    if (!formData.experience || isNaN(experience) || experience < 0 || experience > 50) {
      errors.experience = t('manageTeachers.errors.experienceRange');
    }

    const classes = parseInt(formData.classes);
    if (!formData.classes || isNaN(classes) || classes < 0) {
      errors.classes = t('manageTeachers.errors.classesRequired');
    }

    const students = parseInt(formData.students);
    if (!formData.students || isNaN(students) || students < 0) {
      errors.students = t('manageTeachers.errors.studentsRequired');
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenModal = (teacher) => {
    if (teacher) {
      setEditingTeacher(teacher);
      setFormData({
        name: teacher.name,
        Ar_name: teacher.Ar_name || '',
        subject: teacher.subject,
        Ar_subject: teacher.Ar_subject || '',
        email: teacher.email || '',
        phone: teacher.phone || '',
        experience: teacher.experience.toString(),
        classes: teacher.classes.toString(),
        students: teacher.students.toString(),
        qualification: teacher.qualification || ''
      });
    } else {
      setEditingTeacher(null);
      setFormData({
        name: '',
        Ar_name: '',
        subject: '',
        Ar_subject: '',
        email: '',
        phone: '',
        experience: '',
        classes: '',
        students: '',
        qualification: ''
      });
    }
    setFormErrors({});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTeacher(null);
    setFormData({
      name: '',
      Ar_name: '',
      subject: '',
      Ar_subject: '',
      email: '',
      phone: '',
      experience: '',
      classes: '',
      students: '',
      qualification: ''
    });
    setFormErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const teacherData = {
      name: formData.name.trim(),
      Ar_name: formData.Ar_name.trim(),
      subject: formData.subject,
      Ar_subject: formData.Ar_subject || formData.subject,
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      experience: parseInt(formData.experience),
      classes: parseInt(formData.classes),
      students: parseInt(formData.students),
      qualification: formData.qualification || 'Bachelors'
    };

    try {
      if (editingTeacher) {
        await teacherService.update(editingTeacher.id, { ...teacherData, id: editingTeacher.id });
      } else {
        await teacherService.create(teacherData);

      }

      fetchTeachers();
      handleCloseModal();
    } catch (error) {
      console.error(t('manageTeachers.saveError'), error);
      alert(t('manageTeachers.saveFailed'));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm(t('manageTeachers.deleteConfirm'))) {
      return;
    }

    try {
      await teacherService.delete(id);
      fetchTeachers();
    } catch (error) {
      console.error(t('manageTeachers.deleteError'), error);
      alert(t('manageTeachers.deleteFailed'));
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const getFilteredAndSortedTeachers = () => {
    let filtered = teachers.filter(teacher => {
      const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
        (teacher.Ar_name && teacher.Ar_name.includes(searchTerm)) ||
        (teacher.email && teacher.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (teacher.subject && teacher.subject.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesSubject = filterSubject === 'all' || teacher.subject === filterSubject;

      return matchesSearch && matchesSubject;
    });

    filtered.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (sortBy === 'name') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return filtered;
  };

  const filteredTeachers = getFilteredAndSortedTeachers();

  const getExperienceBadgeColor = (experience) => {
    if (experience >= 15) return ' text-cyan-700';
    if (experience >= 10) return 'text-blue-700';
    if (experience >= 5) return ' text-green-700';
    return ' text-yellow-700';
  };

  const getQualificationBadge = (qualification) => {
    const colors = {
      'PhD': ' text-red-700',
      'Masters': ' text-cyan-700',
      'Bachelors': 'text-blue-700',
      'Diploma': ' text-green-700',
      'Certification': ' text-yellow-700'
    };
    return colors[qualification] || 'bg-gray-100 text-gray-700';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-cyan-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">{t('manageTeachers.status.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl text-gray-900">
                <Trans i18nKey="manageTeachers.title">Manage Teachers</Trans>
              </h1>
              <p className="text-gray-600 text-lg">
                <Trans i18nKey="manageTeachers.subtitle">Add, edit, or remove teacher records</Trans>
              </p>
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 px-6 py-3 bg-cyan-600 text-white rounded-xl hover:bg-cyan-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              <Trans i18nKey="manageTeachers.addTeacher">Add Teacher</Trans>
            </button>
          </div>
        </div>

        {/*  Filters Bar */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t('manageTeachers.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-3">
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="all">{t('manageTeachers.filters.allSubjects')}</option>
                {subjectOptions.map(subject => (
                  <option key={subject} value={subject}>
                    {lang === 'ar' && subject === 'Mathematics' ? 'الرياضيات' :
                      lang === 'ar' && subject === 'Science' ? 'العلوم' :
                        lang === 'ar' && subject === 'English' ? 'الإنجليزية' :
                          lang === 'ar' && subject === 'History' ? 'التاريخ' :
                            lang === 'ar' && subject === 'Arts' ? 'الفن' :
                              lang === 'ar' && subject === 'Physical Education' ? 'التربية البدنية' :
                                lang === 'ar' && subject === 'Computer Science' ? 'علوم الحاسوب' :
                                  lang === 'ar' && subject === 'Physics' ? 'الفيزياء' :
                                    lang === 'ar' && subject === 'Chemistry' ? 'الكيمياء' :
                                      lang === 'ar' && subject === 'Biology' ? 'الأحياء' : subject}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(searchTerm || filterSubject !== 'all') && (
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />

              {(searchTerm || filterSubject !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterSubject('all');
                  }}
                  className="ml-2 text-cyan-600 hover:text-cyan-700 underline"
                >
                  {t('manageTeachers.filters.clearFilters')}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Teachers Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th
                    className="px-6 py-4 text-start text-gray-700 font-semibold cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => handleSort('id')}
                  >
                    <div className="flex items-center gap-2">
                      <Trans i18nKey="manageTeachers.table.id">ID</Trans>
                      {sortBy === 'id' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th
                    className="px-6 py-4 text-start text-gray-700 font-semibold cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-2">
                      <Trans i18nKey="manageTeachers.table.name">Name</Trans>
                      {sortBy === 'name' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th className="px-6 py-4 text-start text-gray-700 font-semibold">
                    <Trans i18nKey="manageTeachers.table.subject">Subject</Trans>
                  </th>
                  <th
                    className="px-6 py-4 text-start text-gray-700 font-semibold cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => handleSort('experience')}
                  >
                    <div className="flex items-center gap-2">
                      <Trans i18nKey="manageTeachers.table.experience">Experience</Trans>
                      {sortBy === 'experience' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th
                    className="px-6 py-4 text-start text-gray-700 font-semibold cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => handleSort('students')}
                  >
                    <div className="flex items-center gap-2">
                      <Trans i18nKey="manageTeachers.table.students">Students</Trans>
                      {sortBy === 'students' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th className="px-6 py-4 text-start text-gray-700 font-semibold">
                    <Trans i18nKey="manageTeachers.table.qualification">Qualification</Trans>
                  </th>
                  <th className="px-6 py-4 text-start text-gray-700 font-semibold">
                    <Trans i18nKey="manageTeachers.table.email">Email</Trans>
                  </th>
                  <th className="px-6 py-4 text-start text-gray-700 font-semibold">
                    <Trans i18nKey="manageTeachers.table.phone">Phone</Trans>
                  </th>
                  <th className="px-6 py-4 text-end text-gray-700 font-semibold">
                    <Trans i18nKey="manageTeachers.table.actions">Actions</Trans>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTeachers.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <Users className="w-16 h-16 text-gray-300" />
                        <p className="text-gray-500 text-lg">
                          {searchTerm || filterSubject !== 'all' ?
                            <Trans i18nKey="manageTeachers.noResults">No teachers found matching your search.</Trans> :
                            <Trans i18nKey="manageTeachers.noTeachers">No teachers found. Add your first teacher!</Trans>
                          }
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredTeachers.map((teacher) => (
                    <tr key={teacher.id} className="hover:bg-cyan-50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">{teacher.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">
                            {lang === "ar" && teacher.Ar_name ? teacher.Ar_name : teacher.name}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-3 py-1 rounded-lg text-sm font-medium  text-cyan-700">
                          {lang === "ar" && teacher.Ar_subject ? teacher.Ar_subject : teacher.subject}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-lg text-sm font-semibold ${getExperienceBadgeColor(teacher.experience)}`}>
                          {teacher.experience} yrs
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">
                          {teacher.students}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-lg text-sm font-medium ${getQualificationBadge(teacher.qualification)}`}>
                          {teacher.qualification || 'Bachelors'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {teacher.email ? (
                          <a href={`mailto:${teacher.email}`} className="text-cyan-600 hover:text-cyan-700 text-sm flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {teacher.email}
                          </a>
                        ) : (
                          <span className="text-gray-400 text-sm">{t('manageTeachers.status.noEmail')}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {teacher.phone ? (
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {teacher.phone}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-sm">{t('manageTeachers.status.noPhone')}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-end">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenModal(teacher)}
                            className="p-2 text-green-700 hover:bg-cyan-100 rounded-lg transition-all transform hover:scale-110"
                            title={t('manageTeachers.editTitle')}
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(teacher.id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all transform hover:scale-110"
                            title={t('manageTeachers.deleteTitle')}
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50" style={{ background: "#00000080" }}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-cyan-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                  {editingTeacher ?
                    <Trans i18nKey="manageTeachers.modal.editTitle">Edit Teacher</Trans> :
                    <Trans i18nKey="manageTeachers.modal.addTitle">Add New Teacher</Trans>
                  }
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="text-white hover:bg-white hover:text-black hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.name">Name</Trans> *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${formErrors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    placeholder="Dr. Robert Johnson"
                  />
                  {formErrors.name && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.arName">Arabic Name</Trans> *
                  </label>
                  <input
                    type="text"
                    value={formData.Ar_name}
                    onChange={(e) => setFormData({ ...formData, Ar_name: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${formErrors.Ar_name ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    placeholder="د. روبرت جونسون"
                    dir="rtl"
                  />
                  {formErrors.Ar_name && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      {formErrors.Ar_name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.subject">Subject</Trans> *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${formErrors.subject ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                  >
                    <option value="">Select Subject</option>
                    {subjectOptions.map(subject => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                  {formErrors.subject && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      {formErrors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.qualification">Qualification</Trans>
                  </label>
                  <select
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                  >
                    <option value="">Select Qualification</option>
                    {qualificationOptions.map(qual => (
                      <option key={qual} value={qual}>{qual}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.experience">Experience (years)</Trans> *
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${formErrors.experience ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    placeholder="10"
                  />
                  {formErrors.experience && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      {formErrors.experience}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.classes">Number of Classes</Trans> *
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.classes}
                    onChange={(e) => setFormData({ ...formData, classes: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${formErrors.classes ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    placeholder="5"
                  />
                  {formErrors.classes && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      {formErrors.classes}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.students">Number of Students</Trans> *
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.students}
                    onChange={(e) => setFormData({ ...formData, students: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${formErrors.students ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    placeholder="120"
                  />
                  {formErrors.students && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      {formErrors.students}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.email">Email</Trans> *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${formErrors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    placeholder="teacher@school.edu"
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      {formErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageTeachers.form.phone">Phone</Trans>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${formErrors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    placeholder="+1234567890"
                  />
                  {formErrors.phone && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      {formErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
                >
                  <Trans i18nKey="manageTeachers.modal.cancel">Cancel</Trans>
                </button>
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium"
                >
                  <Save className="w-5 h-5" />
                  {editingTeacher ?
                    <Trans i18nKey="manageTeachers.modal.update">Update Teacher</Trans> :
                    <Trans i18nKey="manageTeachers.modal.add">Add Teacher</Trans>
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowLeft, Plus, Edit2, Trash2, X, Save, Loader, Search, Filter, Download, Upload, Mail, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Trans, useTranslation } from 'react-i18next';
import { useLanguage } from '../Contexts/LanguageContext';
import { studentService } from '../Services/Services';

export default function ManageStudents() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const { lang } = useLanguage();
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGrade, setFilterGrade] = useState('all');
  const [filterClass, setFilterClass] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [formData, setFormData] = useState({
    name: '',
    Ar_name: '',
    grade: '',
    class: '',
    attendance: '',
    gpa: '',
    email: ''
  });
  const [formErrors, setFormErrors] = useState({});

  const gradeOptions = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'];
  const classOptions = ['10A', '10B', '10C', '10D', '11A', '11B', '11C', '11D', '12A', '12B', '12C', '12D'];

  useEffect(() => {
    fetchStudents();
  }, []);

const fetchStudents = async () => {
  try {
    const data = await studentService.getAll();
    setStudents(data);
  } catch (error) {
    console.error(t('manageStudents.fetchError'), error);
  } finally {
    setIsLoading(false);
  }
};

  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = t('manageStudents.errors.nameRequired');
    }

    if (!formData.Ar_name.trim()) {
      errors.Ar_name =  t('manageStudents.errors.arNameRequired');
    }
    
    if (!formData.grade) {
      errors.grade = t('manageStudents.errors.gradeRequired');
    }

    if (!formData.class) {
      errors.class =  t('manageStudents.errors.classRequired');
    }
    
    const attendance = parseFloat(formData.attendance);
    if (!formData.attendance || isNaN(attendance) || attendance < 0 || attendance > 100) {
      errors.attendance = t('manageStudents.errors.attendanceRange');
    }
    
    const gpa = parseFloat(formData.gpa);
    if (!formData.gpa || isNaN(gpa) || gpa < 0 || gpa > 4) {
      errors.gpa = t('manageStudents.errors.gpaRange');
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email =  t('manageStudents.errors.emailInvalid');
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenModal = (student) => {
    if (student) {
      setEditingStudent(student);
      setFormData({
        name: student.name,
        Ar_name: student.Ar_name || '',
        grade: student.grade,
        class: student.class || '',
        attendance: student.attendance.toString(),
        gpa: student.gpa.toString(),
        email: student.email || ''
      });
    } else {
      setEditingStudent(null);
      setFormData({
        name: '',
        Ar_name: '',
        grade: '',
        class: '',
        attendance: '',
        gpa: '',
        email: ''
      });
    }
    setFormErrors({});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingStudent(null);
    setFormData({
      name: '',
      Ar_name: '',
      grade: '',
      class: '',
      attendance: '',
      gpa: '',
      email: ''
    });
    setFormErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const studentData = {
      name: formData.name.trim(),
      Ar_name: formData.Ar_name.trim(),
      grade: formData.grade,
      class: formData.class,
      attendance: parseFloat(formData.attendance),
      gpa: parseFloat(formData.gpa),
      email: formData.email.trim()
    };

try {
    if (editingStudent) {
      await studentService.update(editingStudent.id, studentData);
    } else {
      await studentService.create(studentData);
    }
    
    fetchStudents();
    handleCloseModal();
  } catch (error) {
    console.error(t('manageStudents.saveError'), error);
    alert(t('manageStudents.saveFailed'));
  }
};
const handleDelete = async (id) => {
  if (!confirm(t('manageStudents.deleteConfirm'))) return;

  try {
    await studentService.delete(id);
    fetchStudents();
  } catch (error) {
    console.error(t('manageStudents.deleteError'), error);
    alert(t('manageStudents.deleteFailed'));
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

  const getFilteredAndSortedStudents = () => {
    let filtered = students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
        (student.Ar_name && student.Ar_name.includes(searchTerm)) ||
        (student.email && student.email.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesGrade = filterGrade === 'all' || student.grade === filterGrade;
      const matchesClass = filterClass === 'all' || student.class === filterClass;
      
      return matchesSearch && matchesGrade && matchesClass;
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

  const filteredStudents = getFilteredAndSortedStudents();

  const getGradeBadgeColor = (grade) => {
    if (grade.startsWith('A')) return 'text-green-700 ';
    if (grade.startsWith('B')) return ' text-blue-700 ';
    if (grade.startsWith('C')) return ' text-yellow-700 ';
    return 'bg-red-100 text-red-700 ';
  };

  const getAttendanceColor = (attendance) => {
    if (attendance >= 95) return 'text-green-600';
    if (attendance >= 85) return 'text-blue-800';
    if (attendance >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGPAColor = (gpa) => {
    if (gpa >= 3.7) return 'text-green-600';
    if (gpa >= 3.0) return 'text-blue-800';
    if (gpa >= 2.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen  flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-cyan-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">{t('manageStudents.status.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header  */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl text-gray-900">
                <Trans i18nKey="manageStudents.title">Manage Students</Trans>
              </h1>
              <p className="text-gray-600 text-lg">
                <Trans i18nKey="manageStudents.subtitle">Add, edit, or remove student records</Trans>
              </p>
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 px-6 py-3 bg-cyan-600 text-white rounded-xl hover:from-cyan-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              <Trans i18nKey="manageStudents.addStudent">Add Student</Trans>
            </button>
          </div>

        </div>

        {/* Enhanced Filters Bar */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t('manageStudents.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex gap-3">
              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="all">{t('manageStudents.filters.allGrades')}</option>
                {gradeOptions.map(grade => (
                  <option key={grade} value={grade}>{grade}</option>
                ))}
              </select>

              <select
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="all">{t('manageStudents.filters.allClasses')}</option>
                {classOptions.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>
          </div>

          {(searchTerm || filterGrade !== 'all' || filterClass !== 'all') && (
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              <span>Showing {filteredStudents.length} of {students.length} students</span>
              {(searchTerm || filterGrade !== 'all' || filterClass !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterGrade('all');
                    setFilterClass('all');
                  }}
                  className="ml-2 text-cyan-600 hover:text-cyan-700 underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* Students Table */}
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
                      <Trans i18nKey="manageStudents.table.id">ID</Trans>
                      {sortBy === 'id' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th 
                    className="px-6 py-4 text-start text-gray-700 font-semibold cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-2">
                      <Trans i18nKey="manageStudents.table.name">Name</Trans>
                      {sortBy === 'name' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th className="px-6 py-4 text-start text-gray-700 font-semibold">
                    <Trans i18nKey="manageStudents.table.class">Class</Trans>
                  </th>
                  <th 
                    className="px-6 py-4 text-start text-gray-700 font-semibold cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => handleSort('grade')}
                  >
                    <div className="flex items-center gap-2">
                      <Trans i18nKey="manageStudents.table.grade">Grade</Trans>
                      {sortBy === 'grade' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th 
                    className="px-6 py-4 text-start text-gray-700 font-semibold cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => handleSort('attendance')}
                  >
                    <div className="flex items-center gap-2">
                      <Trans i18nKey="manageStudents.table.attendance">Attendance</Trans>
                      {sortBy === 'attendance' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th 
                    className="px-6 py-4 text-start text-gray-700 font-semibold cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => handleSort('gpa')}
                  >
                    <div className="flex items-center gap-2">
                      <Trans i18nKey="manageStudents.table.gpa">GPA</Trans>
                      {sortBy === 'gpa' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                    </div>
                  </th>
                  <th className="px-6 py-4 text-start text-gray-700 font-semibold">
                    <Trans i18nKey="manageStudents.table.email">Email</Trans>
                  </th>
                  <th className="px-6 py-4 text-end text-gray-700 font-semibold">
                    <Trans i18nKey="manageStudents.table.actions">Actions</Trans>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <Users className="w-16 h-16 text-gray-300" />
                        <p className="text-gray-500 text-lg">
                          {searchTerm || filterGrade !== 'all' || filterClass !== 'all' ? 
                            <Trans i18nKey="manageStudents.noResults">No students found matching your search.</Trans> : 
                            <Trans i18nKey="manageStudents.noStudents">No students found. Add your first student!</Trans>
                          }
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-cyan-50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">{student.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">
                            {lang === "ar" && student.Ar_name ? student.Ar_name : student.name}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-3 py-1 rounded-lg text-sm font-medium  text-cyan-700  ">
                          {student.class || 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-lg text-sm font-semibold  ${getGradeBadgeColor(student.grade)}`}>
                          {student.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`font-semibold ${getAttendanceColor(student.attendance)}`}>
                          {student.attendance}%
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`font-semibold ${getGPAColor(student.gpa)}`}>
                          {student.gpa.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {student.email ? (
                          <a href={`mailto:${student.email}`} className="text-cyan-600 hover:text-cyan-700 text-sm flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {student.email}
                          </a>
                        ) : (
                          <span className="text-gray-400 text-sm">N/A</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-end">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenModal(student)}
                            className="p-2 text-green-700 hover:bg-cyan-100 rounded-lg transition-all transform hover:scale-110"
                            title={t('manageStudents.editTitle')}
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(student.id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all transform hover:scale-110"
                            title={t('manageStudents.deleteTitle')}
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
        <div className="fixed inset-0  flex items-center justify-center p-4 z-50 " style={{background:"#00000080"}}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-cyan-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                  {editingStudent ? 
                    <Trans i18nKey="manageStudents.modal.editTitle">Edit Student</Trans> : 
                    <Trans i18nKey="manageStudents.modal.addTitle">Add New Student</Trans>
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
                    <Trans i18nKey="manageStudents.form.name">Name</Trans> *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                      formErrors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="John Doe"
                  />
                  {formErrors.name && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                       {formErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Arabic Name *
                  </label>
                  <input
                    type="text"
                    value={formData.Ar_name}
                    onChange={(e) => setFormData({ ...formData, Ar_name: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                      formErrors.Ar_name ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="جون دو"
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
                    <Trans i18nKey="manageStudents.form.grade">Grade</Trans> *
                  </label>
                  <select
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                      formErrors.grade ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Grade</option>
                    {gradeOptions.map(grade => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                  {formErrors.grade && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                       {formErrors.grade}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Class Level *
                  </label>
                  <select
                    value={formData.class}
                    onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                      formErrors.class ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Class</option>
                    {classOptions.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                  {formErrors.class && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                       {formErrors.class}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageStudents.form.attendance">Attendance (%)</Trans> *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={formData.attendance}
                    onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                      formErrors.attendance ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="95.5"
                  />
                  {formErrors.attendance && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                       {formErrors.attendance}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    <Trans i18nKey="manageStudents.form.gpa">GPA</Trans> *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="4"
                    value={formData.gpa}
                    onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                      formErrors.gpa ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="3.75"
                  />
                  {formErrors.gpa && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                       {formErrors.gpa}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                      formErrors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="student@school.edu"
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                       {formErrors.email}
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
                  <Trans i18nKey="manageStudents.modal.cancel">Cancel</Trans>
                </button>
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-cyan-600 text-white rounded-lg hover:from-cyan-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium"
                >
                  <Save className="w-5 h-5" />
                  {editingStudent ? 
                    <Trans i18nKey="manageStudents.modal.update">Update Student</Trans> : 
                    <Trans i18nKey="manageStudents.modal.add">Add Student</Trans>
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
// services.js
const API_URL = "http://localhost:3001";

//  fetch function
const fetchData = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}/${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
};

// Authentication Services
export const authService = {
  login: async (email, password) => {
    const users = await fetchData('users');
    return users.find(user => user.email === email && user.password === password);
  },

  register: async (userData) => {
    return await fetchData('users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  getCurrentUser: async (userId) => {
    return await fetchData(`users/${userId}`);
  },

  updateUser: async (userId, userData) => {
    return await fetchData(`users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }
};
// News Services
export const newsService = {
  getAll: async () => {
    return await fetchData('news');
  },
   getById: async (id) => {
    return await fetchData(`news/${id}`);
  },

}
// team service
export const teamService = {
  getAll: async () => {
    return await fetchData('team');
  },
}
export const ResourceService = {
  getAll: async () => {
    return await fetchData('resources');
  },
}
// Student Services
export const studentService = {
  getAll: async () => {
    return await fetchData('students');
  },

  getById: async (id) => {
    return await fetchData(`students/${id}`);
  },

  create: async (studentData) => {
    return await fetchData('students', {
      method: 'POST',
      body: JSON.stringify(studentData),
    });
  },

  update: async (id, studentData) => {
    return await fetchData(`students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(studentData),
    });
  },

  delete: async (id) => {
    return await fetchData(`students/${id}`, {
      method: 'DELETE',
    });
  },

  search: async (query) => {
    const students = await fetchData('students');
    return students.filter(student =>
      student.name.toLowerCase().includes(query.toLowerCase()) ||
      student.id.toString().toLowerCase().includes(query.toLowerCase()) ||
      (student.Ar_name && student.Ar_name.includes(query)) ||
      (student.email && student.email.toLowerCase().includes(query.toLowerCase()))
    );
  }
};

// Teacher Services
export const teacherService = {
  getAll: async () => {
    return await fetchData('teachers');
  },

  getById: async (id) => {
    return await fetchData(`teachers/${id}`);
  },

  create: async (teacherData) => {
    return await fetchData('teachers', {
      method: 'POST',
      body: JSON.stringify(teacherData),
    });
  },

  update: async (id, teacherData) => {
    return await fetchData(`teachers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(teacherData),
    });
  },

  delete: async (id) => {
    return await fetchData(`teachers/${id}`, {
      method: 'DELETE',
    });
  },

  getBySubject: async (subject) => {
    const teachers = await fetchData('teachers');
    return teachers.filter(teacher => teacher.subject === subject);
  }
};

// Dashboard Data Services
export const dashboardService = {
  getStudentDashboardData: async () => {
    const [students, performance, grades, attendance] = await Promise.all([
      fetchData('students'),
      fetchData('performanceData'),
      fetchData('gradeDistribution'),
      fetchData('attendanceTrend'),
    ]);
    return { students, performance, grades, attendance };
  },

  getTeacherDashboardData: async () => {
    const [teachers, subjectEnrollment, experienceDistribution, performanceMetrics] = await Promise.all([
      fetchData('teachers'),
      fetchData('subjectEnrollment'),
      fetchData('experienceDistribution'),
      fetchData('performanceMetrics'),
    ]);
    return { teachers, subjectEnrollment, experienceDistribution, performanceMetrics };
  },

  getStats: async () => {
    const [students, teachers] = await Promise.all([
      fetchData('students'),
      fetchData('teachers'),
    ]);

    const totalStudents = students.length;
    const totalTeachers = teachers.length;
    const avgAttendance = students.reduce((sum, student) => sum + student.attendance, 0) / totalStudents;
    const avgGPA = students.reduce((sum, student) => sum + student.gpa, 0) / totalStudents;

    return {
      totalStudents,
      totalTeachers,
      avgAttendance: Math.round(avgAttendance),
      avgGPA: avgGPA.toFixed(1),
    };
  }
};


export default {
   authService,
  studentService,
  teacherService,
  newsService,
  teamService,
  dashboardService,
};
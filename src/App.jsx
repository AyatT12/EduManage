// App.js
import './i18n';
import './App.css'
import { useEffect, Suspense, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, Routes } from "react-router-dom";
import Home from './Pages/Home';
import Root from './Pages/Root';
import About from './Pages/About';
import Services from './Pages/Services';
import Resources from './Pages/Resource';
import Team from './Pages/Team';
import News from './Pages/News';
import NewsDetail from './Pages/NewsDetail';
import Login from './Pages/Login';
import Register from './Pages/Register';
import ProtectedRoute from './Components/ProtectedRoute';
import StudentDashboard from './Pages/StudentDashboard';
import Portal from './Pages/Portal';
import TeacherDashboard from './Pages/TeacherDashboard';
import { LanguageProvider } from './Contexts/LanguageContext';
import System from './Pages/System';
import ManageStudents from './Pages/ManageStudents';
import { AuthProvider } from './contexts/AuthContext';
import ManageTeachers from './Pages/ManageTeachers';

function AppContent() {
  const { i18n } = useTranslation();

  const [key, setKey] = useState(0);

  useEffect(() => {
    const handleLanguageChanged = () => {
      setKey(prev => prev + 1);
    };

    i18n.on('languageChanged', handleLanguageChanged);

    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [i18n]);

  return (
    <div key={key}>
      <Routes>
        <Route element={<Root />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="resources" element={<Resources />} />
          <Route path="team" element={<Team />} />
          <Route path="news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
        </Route>
        <Route path="/web" element={<Root />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="resources" element={<Resources />} />
          <Route path="team" element={<Team />} />
          <Route path="news" element={<News />} />
          <Route path="news/:id" element={<NewsDetail />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/system" element={<System />}>
          <Route
            path="portal"
            element={
              <ProtectedRoute>
                <Portal />
              </ProtectedRoute>
            }
          />
          <Route
            path="student-dashboard"
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="manage-students"
            element={
              <ProtectedRoute>
                <ManageStudents />
              </ProtectedRoute>
            }
          />
          <Route
            path="teacher-dashboard"
            element={
              <ProtectedRoute>
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />
           <Route
            path="manage-teachers"
            element={
              <ProtectedRoute>
                <ManageTeachers />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Suspense fallback={<div>Loading...</div>}>
        <AuthProvider>
          <LanguageProvider>
            <AppContent />
          </LanguageProvider>
        </AuthProvider>
      </Suspense>
    </div>
  );
}

export default App;
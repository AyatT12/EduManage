import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpenText, Mail, Lock, User, ArrowLeft, ArrowRight } from 'lucide-react';
import { Trans, useTranslation } from 'react-i18next';
import { useLanguage } from '../Contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import Nav from '../Components/Login_Register_Nav/Nav';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { lang, changeLanguage } = useLanguage(); 
  const { t, i18n } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError(t('register.passwordMismatch'));
      return;
    }

    if (password.length < 6) {
      setError(t('register.passwordTooShort'));
      return;
    }

    setIsLoading(true);

    const success = await register(email, password, name);

    if (success) {
      navigate('/system/portal');
    } else {
      setError(t('register.emailExists'));
    }

    setIsLoading(false);
  };

  const handleLanguageToggle = (e) => {
    const newLanguage = e;
    changeLanguage(newLanguage);
  };

  useEffect(() => {
    document.body.dir = i18n.dir();
  }, [lang]); 

  return (
    <div className="min-h-screen RegisterCover">
    <Nav/>
      <div className="LoginCardArea max-w-md mx-auto px-6 py-2">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 w-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpenText className="w-8 h-8 main-color" />
            </div>
            <h1 className="text-3xl mb-2 ">
              <Trans i18nKey="register.title">Create Account</Trans>
            </h1>
            <p className="text-gray-600">
              <Trans i18nKey="register.subtitle">Sign up to get started with EduManage</Trans>
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">
                <Trans i18nKey="register.nameLabel">Full Name</Trans>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                <Trans i18nKey="register.emailLabel">Email Address</Trans>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                <Trans i18nKey="register.passwordLabel">Password</Trans>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                <Trans i18nKey="register.confirmPasswordLabel">Confirm Password</Trans>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full main-color-bg text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Trans i18nKey="register.creatingAccount">Creating account...</Trans>
              ) : (
                <Trans i18nKey="register.createAccount">Create Account</Trans>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              <Trans i18nKey="register.haveAccount">
                Already have an account?
              </Trans>
              <Link to="/login" className="main-color hover:text-indigo-700">
                 
              <Trans i18nKey="register.Login">
                  Sign in here
              </Trans>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
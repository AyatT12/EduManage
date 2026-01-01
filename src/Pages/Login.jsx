import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpenText, Mail, Lock, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from "../Contexts/LanguageContext";
import { useEffect } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import Nav from '../Components/Login_Register_Nav/Nav';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { t, i18n } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const success = await login(email, password);

    if (success) {
      navigate('/system/portal');
    } else {
      setError(t('login.error'));
    }

    setIsLoading(false);
  };

  
  return (
    <div className="min-h-screen LoginCover">
      {/* Navigation */}
      <Nav/>

      <div className="LoginCardArea max-w-md mx-auto px-2 py-20">
        <div className="bg-white p-7 rounded-2xl shadow-lg border border-gray-200 w-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-cyanring-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpenText className="w-8 h-8 main-color" />
            </div>
            <h1 className="text-3xl mb-2 ">
              <Trans i18nKey="login.welcome">Welcome Back</Trans>
            </h1>
            <p className="text-gray-600">
              <Trans i18nKey="login.subtitle">Sign in to access your dashboard</Trans>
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
                <Trans i18nKey="login.emailLabel">Email</Trans>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                <Trans i18nKey="login.passwordLabel">Password</Trans>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full main-color-bg text-white py-3 rounded-lg hover:bg-cyanring-cyan-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Trans i18nKey="login.signingIn">Signing in...</Trans>
              ) : (
                <Trans i18nKey="login.signIn">Sign In</Trans>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              <Trans i18nKey="login.noAccount">
                Don't have an account?
              </Trans>
              <Link to="/register" className="main-color hover:text-cyanring-cyan-600">
                 <Trans i18nKey="login.RegisterLink"> Register here</Trans>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
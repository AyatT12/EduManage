import { BookOpenText } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Trans, useTranslation } from 'react-i18next'
import { useLanguage } from '../Contexts/LanguageContext';
import { useEffect, useState } from 'react';

const Footer = () => {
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
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpenText className="w-6 h-6 text-white-400" />
              <span className="text-xl text-white">
                EduManage
              </span>
            </div>
            <p className="text-sm">
              <Trans i18nKey="footer.description">
                Modern school management system for educational institutions.
              </Trans>
            </p>
          </div>

          <div>
            <h3 className="text-white mb-4">
              <Trans i18nKey="footer.quickLinks">Quick Links</Trans>
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigate('/about')} className="hover:text-white transition-colors">
                  <Trans i18nKey="footer.links.about">About Us</Trans>
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/services')} className="hover:text-white transition-colors">
                  <Trans i18nKey="footer.links.services">Services</Trans>
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/resources')} className="hover:text-white transition-colors">
                  <Trans i18nKey="footer.links.resources">Resources</Trans>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">
              <Trans i18nKey="footer.company">Company</Trans>
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigate('/team')} className="hover:text-white transition-colors">
                  <Trans i18nKey="footer.links.team">Our Team</Trans>
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/news')} className="hover:text-white transition-colors">
                  <Trans i18nKey="footer.links.news">News</Trans>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">
              <Trans i18nKey="footer.getStarted">Get Started</Trans>
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigate('/login')} className="hover:text-white transition-colors">
                  <Trans i18nKey="footer.links.login">Login</Trans>
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/register')} className="hover:text-white transition-colors">
                  <Trans i18nKey="footer.links.register">Register</Trans>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p>
            <Trans i18nKey="footer.copyright">
              © 2024 EduManage. All rights reserved.
            </Trans>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

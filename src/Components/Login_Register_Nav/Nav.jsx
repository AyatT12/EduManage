import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpenText, ArrowLeft, ArrowRight, Menu as MenuIcon, X, ChevronDown } from 'lucide-react';
import { Trans, useTranslation } from 'react-i18next';
import { useLanguage } from '../../Contexts/LanguageContext';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';


const Nav = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, changeLanguage } = useLanguage();
  const { t, i18n } = useTranslation();


  const languages = [
    {
      code: 'en',
      name: 'English',
      flag: 'https://flagcdn.com/w40/gb.png'
    },
    {
      code: 'ar',
      name: 'العربية',
      flag: 'https://flagcdn.com/w40/sa.png'
    },
  ]
  const currentLanguage = languages.find(l => l.code === lang) || languages[0];

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleBackToHome = () => {
    navigate('/');
    setIsMobileMenuOpen(false);
  };


  const handleLanguageChange = (languageCode) => {
    changeLanguage(languageCode);
    setIsMobileMenuOpen(false); // Close mobile menu if open
  };

  useEffect(() => {
    document.body.dir = i18n.dir();
  }, [lang, i18n]);

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2">
              <BookOpenText className="w-7 h-7 sm:w-8 sm:h-8 main-color" />
              <span className="text-2xl font-semibold">
                EduManage
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="flex items-center gap-4">
              {/* Desktop Language Selector */}
              <div className="hidden sm:flex lg:ml-8 flex items-center">
                <Menu as="div" className="relative inline-block text-left">
                  <MenuButton className="flex items-center gap-2 text-gray-700 hover:text-gray-800 p-2 rounded-md hover:bg-gray-50">
                    <img
                      alt={currentLanguage.name}
                      src={currentLanguage.flag}
                      className="block h-auto w-5 shrink-0 rounded"
                    />
                    <ChevronDown className="h-4 w-4" />
                  </MenuButton>
                  <MenuItems
                    transition
                    className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 transition focus:outline-none data-closed:scale-95 data-closed:opacity-0 data-enter:duration-100 data-leave:duration-75 data-enter:ease-out data-leave:ease-in"
                  >
                    <div className="py-1">
                      {languages.map((language) => (
                        <MenuItem key={language.code}>
                          {({ active }) => (
                            <button
                              onClick={() => handleLanguageChange(language.code)}
                              className={`${active ? 'bg-gray-100' : ''
                                } ${lang === language.code ? 'text-cyan-700' : 'text-gray-900'
                                } group flex w-full items-center px-4 py-2 text-sm`}
                            >
                              <img
                                alt={language.name}
                                src={language.flag}
                                className="mr-3 h-auto w-5 shrink-0 rounded"
                              />
                              {language.name}
                            </button>
                          )}
                        </MenuItem>
                      ))}
                    </div>
                  </MenuItems>
                </Menu>
                   <button
              onClick={handleBackToHome}
              className="w-full flex items-center justify-between  gap-1.5 text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 rounded-lg transition-colors"
            >
              <span className="font-normal">
                <Trans i18nKey="login.backToHome">Back to Home</Trans>
              </span>
              {lang === "ar" ? (
                <ArrowLeft className="w-5 h-5 font-normal" />
              ) : (
                <ArrowRight className="w-5 h-5 font-normal" />
              )}
            </button>
              </div>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="sm:hidden p-2 text-gray-600 hover:text-cyan-700 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`sm:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen
              ? 'max-h-96 opacity-100'
              : 'max-h-0 opacity-0 overflow-hidden'
            }`}
        >
          <div className="px-4 py-4 bg-gray-50 border-t border-gray-200 space-y-3">
            {/* Mobile Language Selector */}
            <div className="border-b border-gray-200 pb-4">
              <p className="text-sm font-medium text-gray-900 mb-3">Language</p>
              <div className="space-y-2">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => handleLanguageChange(language.code)}
                    className={`flex items-center w-full p-2 rounded-md ${lang === language.code ? 'bg-cyan-50' : 'hover:bg-gray-50'
                      }`}
                  >
                    <img
                      alt={language.name}
                      src={language.flag}
                      className="block h-auto w-6 shrink-0 rounded"
                    />
                    <span className={`ml-3 block text-base font-medium ${lang === language.code ? 'text-cyan-700' : 'text-gray-900'
                      }`}>
                      {language.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleBackToHome}
              className="w-full flex items-center justify-between  gap-1.5 text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 rounded-lg transition-colors"
            >
              <span className="font-normal">
                <Trans i18nKey="login.backToHome">Back to Home</Trans>
              </span>
              {lang === "ar" ? (
                <ArrowLeft className="w-5 h-5 font-normal" />
              ) : (
                <ArrowRight className="w-5 h-5 font-normal" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="sm:hidden fixed inset-0 z-30 top-[73px] bg-black/20"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Nav;
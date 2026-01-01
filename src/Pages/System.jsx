import { Outlet, useLocation, useNavigate } from 'react-router'
import { useLanguage } from '../Contexts/LanguageContext';
import { ArrowLeft, ArrowRight, BookOpenText, LogOut, Menu as MenuIcon, X, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';

const System = () => {
    const navigate = useNavigate();
    const { lang } = useLanguage();
    const { user, logout } = useAuth();
    const { changeLanguage } = useLanguage();
    const { t, i18n } = useTranslation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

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
    ];

    const currentLanguage = languages.find(l => l.code === lang) || languages[0];

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsMobileMenuOpen(false);
    };

    const handleLanguageChange = (languageCode) => {
        changeLanguage(languageCode);
        setIsMobileMenuOpen(false);
    };

    const handleBackToPortal = () => {
        navigate('/system/portal');
        setIsMobileMenuOpen(false);
    };

    useEffect(() => {
        document.body.dir = i18n.dir();
    }, [lang, i18n]);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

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

    return (
        <div className='content' key={lang}>
            {/* Navigation */}
            <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
                <div className=" mx-auto px-4 sm:px-6 py-4">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <div className="flex items-end gap-2">
                            <BookOpenText className="w-7 h-7 sm:w-8 sm:h-8 main-color" />
                            <span className="text-xl sm:text-2xl tracking-tight font-semibold">EduManage</span>
                        </div>

                        <span className="text-gray-700 hidden lg:block text-sm sm:text-base">
                            <Trans i18nKey="welcome">Welcome</Trans>, {user?.name}!
                        </span>

                        <div className="hidden md:flex items-center gap-3 lg:gap-4">
                            {/* Desktop Language Selector */}
                            <Menu as="div" className="relative inline-block text-left">
                                <MenuButton className="flex items-center gap-2 text-gray-700 hover:text-gray-800 p-2 rounded-md hover:bg-gray-50 border-2 border-cyan-700">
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

                            {location.pathname !== '/system/portal' && (
                                <button
                                    onClick={handleBackToPortal}
                                    className="flex items-center gap-2 text-gray-600 hover:text-cyan-700 transition-colors text-sm lg:text-base whitespace-nowrap"
                                >
                                    <Trans i18nKey="portal">Back to Portal</Trans>
                                    {lang === "ar" ? <ArrowLeft className="w-4 h-4 lg:w-5 lg:h-5" /> : <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5" />}
                                </button>
                            )}

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors text-sm lg:text-base"
                            >
                                <Trans i18nKey="Logout">Logout</Trans>
                                {lang === "ar" ? <LogOut className="rotate-180 w-4 h-4 lg:w-5 lg:h-5" /> : <LogOut className="w-4 h-4 lg:w-5 lg:h-5" />}
                            </button>
                        </div>

                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-gray-600 hover:text-cyan-700 hover:bg-gray-100 rounded-lg transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <MenuIcon className="w-6 h-6" />
                            )}
                        </button>
                    </div>

                    <div className="lg:hidden mt-2 text-sm text-gray-600">
                        <Trans i18nKey="welcome">Welcome</Trans>, {user?.name}!
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen
                            ? 'max-h-[500px] opacity-100'
                            : 'max-h-0 opacity-0 overflow-hidden'
                        }`}
                >
                    <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-gray-200 space-y-3">
                        {/* Mobile Language Selector */}
                        <div className="border-b border-gray-200 pb-4">
                            <p className="text-sm font-medium text-gray-900 mb-3">
                                <Trans i18nKey="language">Language</Trans>
                            </p>
                            <div className="space-y-2">
                                {languages.map((language) => (
                                    <button
                                        key={language.code}
                                        onClick={() => handleLanguageChange(language.code)}
                                        className={`flex items-center w-full p-3 rounded-md ${lang === language.code ? 'bg-cyan-50 border-2 border-cyan-700' : 'hover:bg-gray-50 border-2 border-transparent'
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

                        {location.pathname !== '/system/portal' && (
                            <button
                                onClick={handleBackToPortal}
                                className="w-full flex items-center justify-between  text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 rounded-lg transition-colors"
                            >
                                <span className="font-medium">
                                    <Trans i18nKey="portal">Back to Portal</Trans>
                                </span>
                                {lang === "ar" ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
                            </button>
                        )}

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-between  text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                        >
                            <span className="font-medium">
                                <Trans i18nKey="Logout">Logout</Trans>
                            </span>
                            {lang === "ar" ? <LogOut className="rotate-180 w-5 h-5" /> : <LogOut className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {isMobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 z-30 top-[73px] bg-black/20"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            <Outlet />
        </div>
    );
};

export default System;
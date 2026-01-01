'use client'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from '@headlessui/react'
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline'
import { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { BookOpenText } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";
import { useLanguage } from "../Contexts/LanguageContext";

const navigation = {
  pages: [
    { key: "home", path: "/" },
    { key: "about", path: "/about" },
    { key: "services", path: "/services" },
    { key: "resources", path: "/resources" },
    { key: "news", path: "/news" },
    { key: "team", path: "/team" }
  ],
}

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

export default function Example() {
  const { t, i18n } = useTranslation();
  const { lang, changeLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const currentLanguage = languages.find(l => l.code === lang) || languages[0];

  const handleLanguageChange = (languageCode) => {
    changeLanguage(languageCode);
    setOpen(false); // Close mobile menu if open
  };

  useEffect(() => {
    document.body.dir = i18n.dir();
  }, [lang, i18n]); 

  return (
    <div className="bg-white">
      {/* Mobile menu */}
      <Dialog open={open} onClose={setOpen} className="relative z-40 lg:hidden">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/25 transition-opacity duration-300 ease-linear data-closed:opacity-0"
        />
        <div className="fixed inset-0 z-40 flex">
          <DialogPanel
            transition
            className="relative flex w-full max-w-xs transform flex-col overflow-y-auto bg-white pb-12 shadow-xl transition duration-300 ease-in-out data-closed:-translate-x-full"
          >
            <div className="flex px-4 pt-5 pb-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="relative -m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
              >
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="space-y-6 border-t border-gray-200 px-4 py-6">
              {navigation.pages.map((page) => (
                <button
                  key={page.key}
                  onClick={() => {
                    navigate(page.path);
                    setOpen(false);
                  }}
                  className={`block font-medium ${location.pathname === page.path
                    ? "text-cyan-700"
                    : "text-gray-600 hover:text-cyan-700"
                  }`}
                >
                  {t(`nav.${page.key}`)}
                </button>
              ))}
            </div>

            <div className="space-y-6 border-t border-gray-200 px-4 py-6">
              <div className="flow-root">
                <button 
                  className="-m-2 block p-2 font-medium text-gray-900"  
                  onClick={() => {
                    navigate("/login");
                    setOpen(false);
                  }}
                >
                 <Trans i18nKey="home.signIn">
                   Sign in
                 </Trans>
                </button>
              </div>
              <div className="flow-root">
                <button 
                  className="-m-2 block p-2 font-medium text-gray-900"
                  onClick={() => {
                    navigate("/register");
                    setOpen(false);
                  }}
                >
                  <Trans i18nKey="home.register">
                  Create account
                 </Trans>
                </button>
              </div>
            </div>

            {/* Mobile Language Selector */}
            <div className="border-t border-gray-200 px-4 py-6">
              <p className="text-sm font-medium text-gray-900 mb-3">Language</p>
              <div className="space-y-2">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => handleLanguageChange(language.code)}
                    className={`flex items-center w-full p-2 rounded-md ${
                      lang === language.code ? 'bg-cyan-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <img
                      alt={language.name}
                      src={language.flag}
                      className="block h-auto w-6 shrink-0 rounded"
                    />
                    <span className={`ml-3 block text-base font-medium ${
                      lang === language.code ? 'text-cyan-700' : 'text-gray-900'
                    }`}>
                      {language.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      <header className="relative bg-white">
        <nav aria-label="Top" className="mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
           
            
            {/* Logo */}
            <div className="ml-4 flex lg:ml-0 items-center space-x-8">
              <Link to='/'>
                <div className="flex items-center gap-2">
                  <BookOpenText className="w-8 h-8 text-cyan-600" />
                  <span className="text-2xl font-semibold">EduManage</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className='hidden lg:flex items-center h-full space-x-8 mt-2 mx-auto'>
              {navigation.pages.map((page) => (
                <button
                  key={page.key}
                  onClick={() => navigate(page.path)}
                  className={`font-medium ${location.pathname === page.path
                    ? "text-cyan-700"
                    : "text-gray-600 hover:text-cyan-700"
                  }`}
                >
                  {t(`nav.${page.key}`)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:space-x-6">
                <button 
                  className="text-sm font-medium text-gray-700 hover:text-gray-800"  
                  onClick={() => navigate("/login")}
                >
              <Trans i18nKey="home.signIn">
                   Sign in
                 </Trans>
                </button>
                <span aria-hidden="true" className="h-6 w-px bg-gray-200" />
                <button  
                  className="text-sm font-medium text-gray-700 hover:text-gray-800" 
                  onClick={() => navigate("/register")}
                >
                 <Trans i18nKey="home.register">
                  Create account
                 </Trans>
                </button>
              </div>

              {/* Desktop Language Selector */}
              <div className=" hidden lg:flex lg:ml-8">
                <Menu as="div" className="relative inline-block text-left">
                  <MenuButton className="flex items-center gap-2 text-gray-700 hover:text-gray-800 p-2 rounded-md hover:bg-gray-50">
                    <img
                      alt={currentLanguage.name}
                      src={currentLanguage.flag}
                      className="block h-auto w-5 shrink-0 rounded"
                    />
                    <ChevronDownIcon className="h-4 w-4" />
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
                              className={`${
                                active ? 'bg-gray-100' : ''
                              } ${
                                lang === language.code ? 'text-cyan-700' : 'text-gray-900'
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
              </div>
            </div>
             <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative rounded-md bg-white p-2 text-gray-400 lg:hidden"
            >
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
        </nav>
      </header>
    </div>
  )
}
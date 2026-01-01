import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BookOpenText, Calendar, User, Tag, ArrowLeft, Loader } from 'lucide-react';
import { useLanguage } from '../Contexts/LanguageContext'; 
import { newsService } from '../Services/Services';

export default function NewsDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { lang } = useLanguage(); 
  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setIsLoading(true);
        const foundArticle = await newsService.getById(id);
        setArticle(foundArticle || null);
      } catch (error) {
        console.error('Error fetching article:', error);
        setArticle(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    
    const locale = lang === 'ar' ? 'ar-SA' : 'en-US';
    return date.toLocaleDateString(locale, options);
  };

  const getText = (field) => {
    if (!article) return '';
    
    if (lang === 'ar') {
      const arField = `ar${field.charAt(0).toUpperCase() + field.slice(1)}`;
      return article[arField] || article[field];
    }
    return article[field];
  };

  if (isLoading) {
    return (
      <div className="min-h-screen" style={{background:"#98d2c02e"}}>
        <div className="flex items-center justify-center h-screen">
          <Loader className="w-8 h-8 main-color animate-spin" />
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen" style={{background:"#98d2c02e"}}>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <p className="text-gray-500 text-lg mb-4">
              {lang === 'ar' ? 'المقال غير موجود' : 'Article not found'}
            </p>
            <button
              onClick={() => navigate('/news')}
              className="main-color hover:text-cyan-700"
            >
              {lang === 'ar' ? 'رجوع' : 'Back'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{background:"#98d2c02e"}}>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <button
          onClick={() => navigate('/news')}
          className={`flex items-center gap-2 text-gray-600 hover:main-color transition-colors mb-8 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}
        >
          <ArrowLeft className={`w-5 h-5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          {lang === 'ar' ? 'رجوع' : 'Back'}
        </button>

        <article className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="relative h-96 overflow-hidden">
            <img
              src={article.image}
              alt={getText('title')}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-8">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-white rounded-full text-sm mb-4">
                <Tag className="w-3 h-3 main-color" />
                {getText('category')}
              </span>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <h1 className="text-4xl mb-6" style={lang === 'ar' ? { textAlign: 'right', fontFamily: 'Arial, sans-serif' } : {}}>
              {getText('title')}
            </h1>
            
            <div className={`flex items-center gap-6 text-gray-600 mb-8 pb-8 border-b border-gray-200 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{formatDate(article.date)}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{getText('author')}</span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 mb-6 leading-relaxed" 
                 style={lang === 'ar' ? { textAlign: 'right', fontFamily: 'Arial, sans-serif' } : {}}>
                {getText('excerpt')}
              </p>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line"
                 style={lang === 'ar' ? { textAlign: 'right', fontFamily: 'Arial, sans-serif' } : {}}>
                {getText('content')}
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpenText, Calendar, User, Tag, Loader, ArrowRight } from 'lucide-react';
import { useLanguage } from '../Contexts/LanguageContext'; 
import { newsService } from '../Services/Services';

export default function News() {
  const navigate = useNavigate();
  const { lang } = useLanguage(); 
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(lang === 'ar' ? 'الكل' : 'All');

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
       const data = await newsService.getAll();
      setNews(data);
      setNews(data);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setIsLoading(false);
    }
  };


  const getCategories = () => {
    if (news.length === 0) {
      return lang === 'ar' ? ['الكل'] : ['All'];
    }
    
    const englishCategories = ['All', ...Array.from(new Set(news.map(n => n.category)))];
    
    if (lang === 'ar') {

      const arabicCategories = englishCategories.map(category => {
        if (category === 'All') return 'الكل';
        
        const article = news.find(n => n.category === category);
        return article?.arCategory || category;
      });
      
      return [...new Set(arabicCategories)]; 
    }
    
    return englishCategories;
  };

  const categories = getCategories();

  const filteredNews = selectedCategory === 'All' || selectedCategory === 'الكل'
    ? news
    : news.filter(n => {
        if (lang === 'ar') {
          return n.arCategory === selectedCategory;
        } else {
          return n.category === selectedCategory;
        }
      });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    
    // Use Arabic locale for Arabic language
    const locale = lang === 'ar' ? 'ar-SA' : 'en-US';
    return date.toLocaleDateString(locale, options);
  };

  // display text based on language
  const getText = (article, field) => {
    if (lang === 'ar') {
      const arField = `ar${field.charAt(0).toUpperCase() + field.slice(1)}`;
      return article[arField] || article[field];
    }
    return article[field];
  };

  return (
    <div className="min-h-screen cover">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <h1 className="Title tracking-tight">
            {lang === 'ar' ? 'آخر الأخبار' : 'Latest News'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {lang === 'ar' 
              ? 'ابقَ على اطلاع بأحدث الإعلانات والفعاليات والإنجازات'
              : 'Stay updated with the latest announcements, events, and achievements'}
          </p>
        </div>

        {/* Categories */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg transition-colors ${
                selectedCategory === category
                  ? 'bg-[#7ab537] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border '
              }`}
              style={lang === 'ar' ? { fontFamily: 'Arial, sans-serif' } : {}}
            >
              {category}
            </button>
          ))}
        </div>

        {/* News List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="w-8 h-8 main-color animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((article) => (
              <div
                key={article.id}
                onClick={() => navigate(`/news/${article.id}`)}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={article.image}
                    alt={getText(article, 'title')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-white rounded-full text-sm">
                      <Tag className="w-3 h-3 main-color" />
                      {getText(article, 'category')}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(article.date)}
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {getText(article, 'author')}
                    </div>
                  </div>
                  <h3 className="text-xl mb-2 group-hover:main-color transition-colors">
                    {getText(article, 'title')}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {getText(article, 'excerpt')}
                  </p>
                  <div className="flex items-center main-color group-hover:gap-2 transition-all">
                    {lang === 'ar' ? 'اقرأ المزيد' : 'Read more'}
                    <ArrowRight className={`w-4 h-4 ml-1 ${lang === 'ar' ? 'rotate-180' : ''} group-hover:translate-x-1 transition-transform`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredNews.length === 0 && !isLoading && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              {lang === 'ar' ? 'لم يتم العثور على أخبار في هذه الفئة.' : 'No news found in this category.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
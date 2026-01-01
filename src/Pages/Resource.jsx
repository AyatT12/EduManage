import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Clock, Loader, X } from 'lucide-react';
import { useLanguage } from '../Contexts/LanguageContext';
import { ResourceService } from '../Services/Services';

export default function Resources() {
  const navigate = useNavigate();
  const { lang } = useLanguage();

  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
       const data = await ResourceService.getAll();      
      setResources(data);
    } catch (error) {
      console.error('Error fetching resources:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCategories = () => {
    const allCategories = ['All'];
    
    if (resources.length > 0) {
      const englishCategories = [...new Set(resources.map(r => r.category))];
      
      if (lang === 'ar') {

        const arabicCategories = englishCategories.map(engCat => {
          const resource = resources.find(r => r.category === engCat);
          return resource?.Arcategory || engCat;
        });
        return ['الكل', ...arabicCategories];
      } else {
        return ['All', ...englishCategories];
      }
    }
    
    return lang === 'ar' ? ['الكل'] : ['All'];
  };

  const categories = getCategories();

  const filteredResources = selectedCategory === 'All' || selectedCategory === 'الكل'
    ? resources
    : resources.filter(r => {
        if (lang === 'ar') {

            return r.Arcategory === selectedCategory;
        } else {

            return r.category === selectedCategory;
        }
      });

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const getDisplayCategory = (resource) => {
    return lang === 'ar' ? resource.Arcategory : resource.category;
  };

  const getEnglishCategoryFromArabic = (arabicCategory) => {
    const resource = resources.find(r => r.Arcategory === arabicCategory);
    return resource?.category || arabicCategory;
  };

  return (
    <div className="min-h-screen cover">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <h1 className="Title tracking-tight">
            {lang === 'ar' ? 'الموارد التعليمية' : 'Learning Resources'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {lang === 'ar'
              ? 'شاهد فيديوهاتنا التعليمية الشاملة لتعلّم كيفية استخدام EduManage بفعالية'
              : 'Watch our comprehensive video tutorials to learn how to use EduManage effectively'}
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategorySelect(category)}
              className={`px-6 py-2 rounded-lg transition-colors ${
                selectedCategory === category
                  ? 'bg-[#7ab537] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="w-8 h-8 main-color animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map(resource => (
              <div
                key={resource.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative group">
                  <img
                    src={resource.thumbnail}
                    alt={lang === 'ar' ? resource.arTitle : resource.enTitle}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 main-color" />
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {resource.duration}
                  </div>
                </div>

                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm mb-3">
                    {getDisplayCategory(resource)}
                  </div>
                  <h3 className="text-xl mb-2">
                    {lang === 'ar' ? resource.arTitle : resource.enTitle}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {lang === 'ar' ? resource.arDescription : resource.enDescription}
                  </p>
                  <button
                    onClick={() => setActiveVideo(resource)}
                    className="main-color hover:text-amber-300 flex items-center gap-2"
                  >
                    {lang === 'ar' ? 'مشاهدة الفيديو' : 'Watch Video'}
                    <Play className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredResources.length === 0 && !isLoading && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              {lang === 'ar'
                ? 'لا توجد موارد في هذه الفئة.'
                : 'No resources found in this category.'}
            </p>
          </div>
        )}

        {activeVideo && (
          <div
            className="fixed inset-0 flex items-center justify-center z-50"
            style={{ background: '#000000c9' }}
          >
            <div className="bg-white rounded-xl w-full max-w-3xl p-4 relative">
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-3 right-3"
                style={{ background: 'red', color: 'white', padding: '2px', borderRadius: '8px' }}
              >
                <X />
              </button>

              <div className="aspect-video w-full">
                <iframe
                  src={activeVideo.videoUrl}
                  title={lang === 'ar' ? activeVideo.arTitle : activeVideo.enTitle}
                  className="w-full h-full rounded-lg"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>

              <h3 className="mt-4 text-lg font-semibold">
                {lang === 'ar' ? activeVideo.arTitle : activeVideo.enTitle}
              </h3>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
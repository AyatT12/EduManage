import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpenText, Mail, Phone, Loader } from 'lucide-react';
import { useTranslation } from 'react-i18next'; 
import { useLanguage } from '../Contexts/LanguageContext';
import { teamService } from '../Services/Services';

export default function Team() {
  const navigate = useNavigate();
  const { t } = useTranslation(); 
  const { lang } = useLanguage(); 
  const [team, setTeam] = useState([]);
  const [leadTeam, setLeadTeam] = useState([]);
  const [membersTeam, setMembersteam] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
     try {

      const data = await teamService.getAll();      
      setTeam(data);

      const leadership = data.filter(n => n.Role === "Leadership");
      setLeadTeam(leadership);

      const Members = data.filter(n => n.Role === "Member");
      setMembersteam(Members);

    } catch (error) {
      console.error('Error fetching team:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getLocalizedText = (member, field) => {
    if (lang === 'ar') {
      const arField = `ar${field.charAt(0).toUpperCase() + field.slice(1)}`;
      return member[arField] || member[field] || '';
    }
    return member[field] || '';
  };

  return (
    <div className="min-h-screen cover">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-20">
          <h1 className="Title tracking-tight">
            {t('team.pageTitle', 'Meet Our Team')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('team.pageDescription', 'Dedicated professionals committed to delivering excellence in education management')}
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader className="w-8 h-8 animate-spin text-indigo-600" />
          </div>
        ) : (
          <>
            {/* Leadership */}
            <Section title={t('team.leadership', 'Leadership')} />
            <TeamGrid 
              team={leadTeam} 
              bg="bg-indigo-600" 
              getLocalizedText={getLocalizedText}
              lang={lang}
            />

            {/* Members */}
            <Section title={t('team.theTeam', 'The Team')} />
            <TeamGrid 
              team={membersTeam} 
              bg="bg-emerald-600" 
              getLocalizedText={getLocalizedText}
              lang={lang}
            />
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

const Section = ({ title }) => (
  <>
    <div className="h-1 bg-orange-400 my-8" style={{width:"80%"}} />
    <h2 className="text-3xl font-semibold mb-6 text-gray-700">{title}</h2>
  </>
);

const TeamGrid = ({ team, bg, getLocalizedText, lang }) => (
  <div className="flex flex-wrap gap-6">
    {team.map(member => (
      <FlipCard 
        key={member.id} 
        member={member} 
        bg={bg} 
        getLocalizedText={getLocalizedText}
        lang={lang}
      />
    ))}
  </div>
);

const FlipCard = ({ member, bg, getLocalizedText, lang }) => (
  <div className="group w-40 h-40 [perspective:1000px]">
    <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

      {/* Front */}
      <div className="absolute inset-0 rounded-xl overflow-hidden shadow-md [backface-visibility:hidden]">
        <img
          src={member.image}
          alt={getLocalizedText(member, 'name')}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Back */}
      <div
        className={`absolute inset-0 rounded-xl text-white flex flex-col items-center justify-center text-center px-3
        [transform:rotateY(180deg)] [backface-visibility:hidden] ${bg}`}
        style={lang === 'ar' ? { fontFamily: 'Arial, sans-serif' } : {}}
      >
        <h3 className="text-sm font-semibold">{getLocalizedText(member, 'name')}</h3>
        <p className="text-xs opacity-90 mt-1">{getLocalizedText(member, 'position')}</p>
      </div>

    </div>
  </div>
);
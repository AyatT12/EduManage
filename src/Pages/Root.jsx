import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { Outlet } from 'react-router'
import { useLanguage } from '../Contexts/LanguageContext';

const Root = () => {
    const { lang } = useLanguage();

  return (
    <div className='content' key={lang}>
      <Navbar/>
       <Outlet/> 
      <Footer/>
    </div>
  )
}

export default Root

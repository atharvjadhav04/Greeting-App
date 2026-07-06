import { changeLanguage } from 'i18next';
import React from 'react'
import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', lang: 'English' },
  { code: 'fr', lang: 'Français' },
  { code: 'hi', lang: 'हिंदी' },
  { code: 'mr', lang: 'मराठी' }
];

const LanguageSelector = () => {
  const {i18n} = useTranslation();
  const changeLanguage = (lng) =>{

}
  return
   <div className="language-selector">
        {
          languages.map((lng) =>{
            return <button key={lng.code} onClick={()=>changeLanguage()}>{lng.lang}</button>
          })
        }
    </div>
}
export default LanguageSelector
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="app-footer">
      <div className="app-footer-container">
        <div className="app-footer-item">
          <h4>{t('phone')}</h4>
          <p>+20 10 1234 5678</p>
        </div>

        <div className="app-footer-item">
          <h4>{t('address')}</h4>
          <p>{language === 'ar' ? 'القاهرة، مصر' : 'Cairo, Egypt'}</p>
        </div>

        <div className="app-footer-item">
          <h4>{t('about')}</h4>
          <p>{t('aboutDesc1')}</p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { language, t } = useLanguage();

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="home">
      <header className="header">
        <h1>{t('companyName')}</h1>
        <p>{language === 'ar' ? 'تصفح أحدث الأجهزة الكهربائية' : 'Browse the latest home appliances'}</p>
      </header>

      <main>
        <section className="categories-section">
          <h2>{t('categories')}</h2>
          {loading ? (
            <p>{t('loading')}</p>
          ) : (
            <div className="categories-grid">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/c/${cat.slug}`}
                  className="category-card"
                >
                  <h3>{language === 'ar' ? cat.name_ar : cat.name_en}</h3>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

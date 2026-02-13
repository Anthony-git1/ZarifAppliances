import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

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
        <h1>ظريف للأجهزة الكهربائية</h1>
        <p>تصفح أحدث الأجهزة الكهربائية</p>
      </header>

      <main>
        <section className="categories-section">
          <h2>الفئات</h2>
          {loading ? (
            <p>جاري التحميل...</p>
          ) : (
            <div className="categories-grid">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/c/${cat.slug}`}
                  className="category-card"
                >
                  <h3>{cat.name_ar}</h3>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

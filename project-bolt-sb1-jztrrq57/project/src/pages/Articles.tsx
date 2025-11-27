import { useState } from 'react';
import { Clock, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import { articles } from '../data/articles';
import SEO from '../components/SEO';

export default function Articles() {
  const [expandedArticleId, setExpandedArticleId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');

  const categories = ['Tous', ...Array.from(new Set(articles.map(a => a.category)))];

  const filteredArticles = selectedCategory === 'Tous'
    ? articles
    : articles.filter(a => a.category === selectedCategory);

  const toggleArticle = (id: number) => {
    setExpandedArticleId(expandedArticleId === id ? null : id);
  };

  return (
    <>
      <SEO
        title="Articles"
        description="Découvrez nos articles détaillés sur l'histoire de la musique, le jazz, le rock, le hip-hop, la musique électronique et bien plus encore."
        keywords={[
          'articles musique',
          'histoire du jazz',
          'musique électronique',
          'hip-hop culture',
          'albums rock légendaires',
          'neurosciences musique',
          'culture musicale',
          'genres musicaux'
        ]}
        ogType="article"
      />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Articles Musicaux</h1>
        <p className="text-xl text-gray-600">
          Plongez dans l'univers fascinant de la musique à travers nos articles détaillés
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-full font-medium transition-all ${
              selectedCategory === category
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredArticles.map((article) => {
          const isExpanded = expandedArticleId === article.id;

          return (
            <article
              key={article.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>

                <div className="md:w-2/3 p-6 md:p-8">
                  <div className="flex items-center space-x-4 mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      <Tag className="h-4 w-4 mr-1" />
                      {article.category}
                    </span>
                    <span className="inline-flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-1" />
                      {article.readTime}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(article.date).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {article.title}
                  </h2>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>

                  {isExpanded && (
                    <div className="prose prose-lg max-w-none mb-4">
                      {article.content.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => toggleArticle(article.id)}
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-5 w-5 mr-2" />
                        Réduire l'article
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-5 w-5 mr-2" />
                        Lire l'article complet
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-500">Aucun article trouvé dans cette catégorie.</p>
        </div>
      )}
    </>
  );
}

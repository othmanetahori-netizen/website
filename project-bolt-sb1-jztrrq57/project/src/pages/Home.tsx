import { Music2, BookOpen, Mic2, Trophy } from 'lucide-react';
import SEO from '../components/SEO';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      icon: BookOpen,
      title: 'Articles Enrichissants',
      description: 'Découvrez des articles détaillés sur l\'histoire de la musique, les genres, et les artistes qui ont marqué l\'histoire.',
      action: () => onNavigate('articles')
    },
    {
      icon: Mic2,
      title: 'Webconférence Live',
      description: 'Participez à nos sessions live avec des professionnels de la musique pour apprendre et échanger.',
      action: () => onNavigate('webinar')
    },
    {
      icon: Trophy,
      title: 'Quiz Musical',
      description: 'Testez vos connaissances musicales avec notre quiz interactif et découvrez votre niveau.',
      action: () => onNavigate('quiz')
    }
  ];

  return (
    <>
      <SEO
        title="Accueil"
        description="MusiqueÉtude - Votre portail universitaire dédié à la découverte et l'apprentissage de la musique. Articles, webconférences et quiz interactifs."
        keywords={[
          'musique',
          'éducation musicale',
          'histoire de la musique',
          'jazz',
          'rock',
          'hip-hop',
          'musique électronique',
          'quiz musical',
          'webconférence musique',
          'culture musicale',
          'projet universitaire'
        ]}
      />

      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-2xl mb-12">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative px-8 py-16 md:py-24 text-center">
          <div className="flex justify-center mb-6">
            <Music2 className="h-16 w-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Explorez l'Univers de la Musique
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Un projet universitaire passionné dédié à la découverte, l'apprentissage et le partage de la culture musicale
          </p>
          <button
            onClick={() => onNavigate('articles')}
            className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all hover:scale-105 shadow-lg"
          >
            Découvrir nos articles
          </button>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Que propose MusiqueÉtude ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
                onClick={feature.action}
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre Mission
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              MusiqueÉtude est né de la passion de trois étudiants pour la musique et les technologies web. Notre objectif est de créer un espace éducatif et interactif où chacun peut approfondir ses connaissances musicales.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              À travers des articles rigoureusement recherchés, des webconférences avec des professionnels et des quiz ludiques, nous souhaitons rendre la culture musicale accessible à tous.
            </p>
            <button
              onClick={() => onNavigate('about')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Rencontrer l'équipe
            </button>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
              alt="Musique et passion"
              className="rounded-xl shadow-lg w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl shadow-lg p-8 md:p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Prêt à tester vos connaissances ?
        </h2>
        <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
          Participez à notre quiz musical et découvrez votre niveau de culture musicale !
        </p>
        <button
          onClick={() => onNavigate('quiz')}
          className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-50 transition-all hover:scale-105 shadow-lg"
        >
          Commencer le quiz
        </button>
      </section>
    </>
  );
}

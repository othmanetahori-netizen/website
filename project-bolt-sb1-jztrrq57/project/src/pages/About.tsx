import { GraduationCap, Target, Heart } from 'lucide-react';
import { students } from '../data/team';
import SEO from '../components/SEO';

export default function About() {
  return (
    <>
      <SEO
        title="À propos"
        description="Découvrez l'équipe de trois étudiants passionnés derrière MusiqueÉtude, un projet universitaire dédié à la culture musicale et aux technologies web."
        keywords={[
          'projet universitaire musique',
          'étudiants musique',
          'équipe MusiqueÉtude',
          'projet web musique',
          'culture musicale',
          'technologies web',
          'SEO musique'
        ]}
      />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">À Propos de MusiqueÉtude</h1>
        <p className="text-xl text-gray-600">
          Un projet universitaire né de la passion pour la musique et l'innovation web
        </p>
      </div>

      <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl p-8 md:p-12 text-white mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <GraduationCap className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6">Notre Projet Universitaire</h2>
          <p className="text-xl text-blue-100 leading-relaxed mb-4">
            MusiqueÉtude est né dans le cadre d'un cours universitaire sur les technologies web modernes et le référencement naturel (SEO). Notre mission était de créer un site web complet et optimisé, centré sur une thématique qui nous passionne : la musique.
          </p>
          <p className="text-lg text-blue-100 leading-relaxed">
            Au-delà des exigences académiques, ce projet nous a permis de combiner nos compétences techniques avec notre amour pour la musique, créant ainsi une plateforme éducative et interactive que nous sommes fiers de partager.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nos Objectifs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Éduquer</h3>
            <p className="text-gray-600 leading-relaxed">
              Rendre la culture musicale accessible à tous à travers des articles riches et documentés
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Innover</h3>
            <p className="text-gray-600 leading-relaxed">
              Utiliser les dernières technologies web pour créer une expérience utilisateur moderne et engageante
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Partager</h3>
            <p className="text-gray-600 leading-relaxed">
              Créer une communauté de passionnés autour de la musique et de ses multiples facettes
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Notre Équipe</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {students.map((student, index) => (
            <article key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={student.image}
                alt={student.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{student.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{student.role}</p>
                <p className="text-gray-600 leading-relaxed">{student.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Technologies Utilisées
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Frontend</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span><strong>React</strong> - Framework JavaScript moderne pour interfaces dynamiques</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span><strong>TypeScript</strong> - Pour un code plus robuste et maintenable</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span><strong>Tailwind CSS</strong> - Design system moderne et responsive</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span><strong>Vite</strong> - Build tool rapide et performant</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Optimisations</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span><strong>SEO</strong> - Métadonnées, structure sémantique, mots-clés optimisés</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span><strong>Responsive Design</strong> - Adaptation à tous les écrans</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span><strong>Performance</strong> - Temps de chargement optimisés</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span><strong>Accessibilité</strong> - Navigation intuitive et inclusive</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Un projet en constante évolution</h2>
        <p className="text-xl text-purple-100 mb-6 max-w-2xl mx-auto">
          Nous continuons d'enrichir MusiqueÉtude avec de nouveaux contenus et fonctionnalités. Restez connectés pour découvrir nos prochaines innovations !
        </p>
      </section>
    </>
  );
}

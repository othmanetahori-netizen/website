import { Calendar, Clock, Radio, ExternalLink, User } from 'lucide-react';
import { webinarInfo } from '../data/team';
import SEO from '../components/SEO';

export default function Webinar() {
  return (
    <>
      <SEO
        title="Webconférence"
        description="Participez à notre webconférence live avec DJ Sonic Wave. Découvrez les techniques de mixage, l'évolution de la musique électronique et échangez en direct."
        keywords={[
          'webconférence musique',
          'DJ live',
          'mixage DJ',
          'musique électronique',
          'cours de DJ',
          'production musicale',
          'streaming live musique',
          'DJ Sonic Wave'
        ]}
      />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Webconférence Live</h1>
        <p className="text-xl text-gray-600">
          Rejoignez-nous pour une session exceptionnelle avec un professionnel de la musique
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 text-white">
            <div className="flex items-center space-x-3 mb-4">
              <Radio className="h-8 w-8 animate-pulse" />
              <h2 className="text-3xl font-bold">{webinarInfo.title}</h2>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5" />
                <span className="text-lg">{webinarInfo.date}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5" />
                <span className="text-lg">{webinarInfo.time}</span>
              </div>
            </div>

            <p className="text-purple-100 leading-relaxed mb-6">
              {webinarInfo.description}
            </p>

            <a
              href={webinarInfo.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-full font-bold text-lg hover:bg-purple-50 transition-all hover:scale-105 shadow-lg"
            >
              <ExternalLink className="h-5 w-5 mr-2" />
              Rejoindre la session live
            </a>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Au programme de cette session
            </h2>

            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Techniques de mixage avancées</h3>
                  <p className="text-gray-600">
                    Découvrez les secrets du beatmatching, de l'égalisation et des transitions fluides
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
                <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Évolution de la musique électronique</h3>
                  <p className="text-gray-600">
                    Un voyage à travers les décennies, des pionniers aux tendances actuelles
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
                <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Production musicale moderne</h3>
                  <p className="text-gray-600">
                    Les outils, logiciels et techniques utilisés par les professionnels
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-orange-50 rounded-lg">
                <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Session questions/réponses</h3>
                  <p className="text-gray-600">
                    Posez toutes vos questions en direct et obtenez des conseils personnalisés
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-pink-50 rounded-lg">
                <div className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  5
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Live DJ Set</h3>
                  <p className="text-gray-600">
                    Profitez d'un set live exclusif pour clôturer la session en beauté
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <div className="flex items-center space-x-3 mb-4">
              <User className="h-6 w-6 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Votre intervenant</h2>
            </div>

            <div className="mb-4">
              <img
                src="https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg"
                alt={webinarInfo.djName}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {webinarInfo.djName}
              </h3>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              {webinarInfo.djBio}
            </p>

            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Informations pratiques</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Aucune inscription requise</li>
                <li>• Accès gratuit et ouvert à tous</li>
                <li>• Session enregistrée et disponible en replay</li>
                <li>• Chat en direct activé</li>
                <li>• Durée : 2 heures</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ne manquez pas cette opportunité unique !</h2>
        <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
          Une session interactive pour tous les passionnés de musique, débutants comme confirmés.
        </p>
        <a
          href={webinarInfo.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-blue-50 transition-all hover:scale-105 shadow-lg"
        >
          <Radio className="h-5 w-5 mr-2" />
          Accéder à la webconférence
        </a>
      </section>
    </>
  );
}

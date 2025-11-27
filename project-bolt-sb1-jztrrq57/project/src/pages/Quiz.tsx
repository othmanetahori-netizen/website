import { useState } from 'react';
import { Trophy, CheckCircle, XCircle, RotateCcw, Sparkles } from 'lucide-react';
import { quizQuestions } from '../data/quiz';
import SEO from '../components/SEO';

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(
    new Array(quizQuestions.length).fill(false)
  );

  const question = quizQuestions[currentQuestion];

  const handleAnswerSelect = (answerIndex: number) => {
    if (answeredQuestions[currentQuestion]) return;

    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    const newAnsweredQuestions = [...answeredQuestions];
    newAnsweredQuestions[currentQuestion] = true;
    setAnsweredQuestions(newAnsweredQuestions);

    if (answerIndex === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
    setAnsweredQuestions(new Array(quizQuestions.length).fill(false));
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage === 100) return "Parfait ! Vous êtes un expert musical !";
    if (percentage >= 80) return "Excellent ! Votre culture musicale est impressionnante !";
    if (percentage >= 60) return "Très bien ! Vous avez de solides connaissances musicales !";
    if (percentage >= 40) return "Pas mal ! Continuez à explorer l'univers de la musique !";
    return "Bon début ! Il y a encore beaucoup à découvrir !";
  };

  const getScoreColor = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-blue-600";
    if (percentage >= 40) return "text-yellow-600";
    return "text-orange-600";
  };

  if (quizCompleted) {
    return (
      <>
        <SEO
          title="Quiz Musical - Résultats"
          description="Découvrez vos résultats au quiz musical de MusiqueÉtude et testez vos connaissances sur l'histoire de la musique."
          keywords={['quiz musical', 'résultats quiz', 'culture musicale', 'test musique']}
        />

        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl shadow-2xl p-8 md:p-12 text-white text-center">
            <Trophy className="h-20 w-20 mx-auto mb-6" />
            <h1 className="text-4xl font-bold mb-4">Quiz Terminé !</h1>
            <div className="bg-white bg-opacity-20 rounded-xl p-6 mb-6">
              <p className="text-6xl font-bold mb-2">
                {score} / {quizQuestions.length}
              </p>
              <p className="text-2xl font-semibold">{getScoreMessage()}</p>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleRestartQuiz}
                className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 rounded-full font-bold text-lg hover:bg-orange-50 transition-all hover:scale-105 shadow-lg"
              >
                <RotateCcw className="h-5 w-5 mr-2" />
                Recommencer le quiz
              </button>
            </div>
          </div>

          <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Récapitulatif de vos réponses</h2>
            <div className="space-y-4">
              {quizQuestions.map((q, index) => {
                const wasCorrect = answeredQuestions[index];
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-lg border-2 ${
                      wasCorrect ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      {wasCorrect ? (
                        <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="h-6 w-6 text-gray-400 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 mb-1">
                          Question {index + 1}: {q.question}
                        </p>
                        <p className="text-sm text-gray-600">
                          Réponse correcte: {q.options[q.correctAnswer]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Quiz Musical"
        description="Testez vos connaissances musicales avec notre quiz interactif de 15 questions sur l'histoire de la musique, les genres, les artistes et bien plus."
        keywords={[
          'quiz musical',
          'test culture musicale',
          'questions musique',
          'jeu musical',
          'connaissances musicales',
          'quiz jazz rock hip-hop',
          'culture générale musique'
        ]}
      />

      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Sparkles className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-semibold text-gray-900">
                Question {currentQuestion + 1} / {quizQuestions.length}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <span className={`text-lg font-bold ${getScoreColor()}`}>
                Score: {score}
              </span>
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">{question.question}</h2>

          <div className="space-y-4">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correctAnswer;
              const showResult = showExplanation;

              let buttonClass = "w-full text-left p-5 rounded-xl font-medium transition-all ";

              if (!showResult) {
                buttonClass += "bg-white bg-opacity-20 hover:bg-opacity-30 text-white";
              } else if (isCorrect) {
                buttonClass += "bg-green-500 text-white shadow-lg";
              } else if (isSelected && !isCorrect) {
                buttonClass += "bg-red-500 text-white shadow-lg";
              } else {
                buttonClass += "bg-white bg-opacity-10 text-white";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={answeredQuestions[currentQuestion]}
                  className={buttonClass}
                >
                  <div className="flex items-center space-x-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-white bg-opacity-30 rounded-full flex items-center justify-center font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {showResult && isCorrect && <CheckCircle className="h-6 w-6" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="h-6 w-6" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {showExplanation && (
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-6 animate-fade-in">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Explication</h3>
            <p className="text-gray-700 leading-relaxed mb-6">{question.explanation}</p>

            <button
              onClick={handleNextQuestion}
              className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
            >
              {currentQuestion < quizQuestions.length - 1
                ? 'Question suivante'
                : 'Voir les résultats'}
            </button>
          </div>
        )}

        {!showExplanation && (
          <div className="bg-blue-50 rounded-xl p-6 text-center">
            <p className="text-gray-600">Sélectionnez votre réponse pour continuer</p>
          </div>
        )}
      </div>
    </>
  );
}

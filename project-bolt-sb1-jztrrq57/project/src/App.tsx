import { useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Articles from './pages/Articles';
import Webinar from './pages/Webinar';
import Quiz from './pages/Quiz';
import About from './pages/About';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'articles':
        return <Articles />;
      case 'webinar':
        return <Webinar />;
      case 'quiz':
        return <Quiz />;
      case 'about':
        return <About />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;

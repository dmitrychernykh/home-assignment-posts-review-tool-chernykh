import { Routes, Route } from 'react-router-dom';

import PostsPage from './pages/PostsPage';
import { FiltersProvider } from './providers/FiltersProvider';
import './styles/components/layout.css';

function App() {
  return (
    <div className='app'>
      <header className='header'>
        <h1 className='header__title'>Posts Review Tool</h1>
      </header>
      <main className='main'>
        <FiltersProvider>
          <Routes>
            <Route path='/' element={<PostsPage />} />
            <Route path='/posts' element={<PostsPage />} />
          </Routes>
        </FiltersProvider>
      </main>
    </div>
  );
}

export default App;

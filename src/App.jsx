import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PokeGridPage from './pages/PokeGridPage';
import PokedexPage from './pages/PokedexPage';
import { FavoritesProvider } from './context/FavoritesContext';

function App() {
  return (
      <FavoritesProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/pokegrid" element={<PokeGridPage />} />
            <Route path="/pokemon/:pokemonName" element={<PokedexPage />} />
          </Routes>
        </Router>
      </FavoritesProvider>
  );
}

export default App;
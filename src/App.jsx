import { Routes, Route } from 'react-router'
import MyNavbar from './components/MyNavbar'
import MyFooter from './components/MyFooter'
import Home from './pages/Home'
import TvShows from './pages/TvShows'
import Settings from './pages/Settings'
import MovieDetails from './pages/MovieDetails'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div className="bg-black min-vh-100">
      <MyNavbar />
      {/* Ogni Route collega un indirizzo (path) a una pagina */}
      <Routes>
        {/* Rotte statiche */}
        <Route path="/" element={<Home />} />
        <Route path="/tv-shows" element={<TvShows />} />
        <Route path="/settings" element={<Settings />} />
        {/* Rotta dinamica: :movieId cambia a seconda del film */}
        <Route path="/movie-details/:movieId" element={<MovieDetails />} />
        {/* "*" cattura tutti gli indirizzi non esistenti: pagina 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <MyFooter />
    </div>
  )
}

export default App

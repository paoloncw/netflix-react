import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import Spinner from 'react-bootstrap/Spinner'
import Alert from 'react-bootstrap/Alert'
import Image from 'react-bootstrap/Image'
import Button from 'react-bootstrap/Button'

// Pagina dinamica: legge l'imdbID dall'indirizzo (/movie-details/:movieId)
function MovieDetails() {
  const { movieId } = useParams()
  const navigate = useNavigate() // serve per il bottone Indietro

  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  // Ogni volta che cambia movieId scarico i dettagli del film
  useEffect(() => {
    fetch(
      'https://www.omdbapi.com/?apikey=' +
        import.meta.env.VITE_OMDB_KEY +
        '&i=' +
        movieId
    )
      .then((response) => response.json())
      .then((data) => {
        if (data.Response === 'True') {
          setMovie(data)
        } else {
          throw new Error('Film non trovato')
        }
      })
      .catch(() => setIsError(true))
      .finally(() => setIsLoading(false))
  }, [movieId])

  return (
    <div className="px-3 mt-4 text-light">
      {/* navigate(-1) = torna alla pagina precedente */}
      <Button variant="outline-light" className="mb-3" onClick={() => navigate(-1)}>
        ← Indietro
      </Button>
      {isLoading && <Spinner animation="border" variant="danger" />}
      {isError && (
        <Alert variant="danger">Errore nel caricamento del film</Alert>
      )}
      {movie && !isLoading && !isError && (
        <div className="d-flex flex-column flex-md-row gap-4">
          <Image src={movie.Poster} alt={movie.Title} height="450" />
          <div>
            <h2>
              {movie.Title} <small className="text-secondary">({movie.Year})</small>
            </h2>
            <p>{movie.Plot}</p>
            <p><strong>Genere:</strong> {movie.Genre}</p>
            <p><strong>Regista:</strong> {movie.Director}</p>
            <p><strong>Attori:</strong> {movie.Actors}</p>
            <p><strong>Durata:</strong> {movie.Runtime}</p>
            <p><strong>Voto IMDb:</strong> {movie.imdbRating}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default MovieDetails

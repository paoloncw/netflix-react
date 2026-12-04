import { Component } from 'react'
import Locandina from 'react-bootstrap/Image'
import Spinner from 'react-bootstrap/Spinner'
import Alert from 'react-bootstrap/Alert'

class Gallery extends Component {
  state = {
    films: [],
    isLoading: true,
    isError: false,
  }

  componentDidMount() {
    fetch(
      'https://www.omdbapi.com/?apikey=' +
        import.meta.env.VITE_OMDB_KEY +
        '&s=' +
        this.props.saga
    )
      .then((response) => response.json())
      .then((data) => {
        if (data.Response === 'True') {
          this.setState({ films: data.Search, isLoading: false })
        } else {
          throw new Error('Nessun risultato')
        }
      })
      .catch(() => {
        this.setState({ isLoading: false, isError: true })
      })
  }

  render() {
    return (
      <div className="px-3 mt-4">
        <h4 className="text-light">{this.props.saga}</h4>
        {this.state.isLoading && <Spinner animation="border" variant="danger" />}
        {this.state.isError && (
          <Alert variant="danger">Errore nel caricamento dei film</Alert>
        )}
        <div className="d-flex gap-2 overflow-auto">
          {this.state.films.map((film) => (
            <Locandina
              key={film.imdbID}
              src={film.Poster}
              alt={film.Title}
              height="250"
            />
          ))}
        </div>
      </div>
    )
  }
}

export default Gallery
import { Component } from 'react'
import Locandina from 'react-bootstrap/Image'

class Gallery extends Component {
  state = {
    films: [],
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
        this.setState({ films: data.Search })
      })
  }

  render() {
    return (
      <div className="px-3 mt-4">
        <h4 className="text-light">{this.props.saga}</h4>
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
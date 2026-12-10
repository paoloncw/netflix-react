import { Link } from 'react-router'

// Pagina 404: mostrata quando l'indirizzo non esiste
function NotFound() {
  return (
    <div className="px-3 mt-5 text-center text-light">
      <h1 className="display-1 text-danger">404</h1>
      <p>Pagina non trovata</p>
      <Link to="/" className="btn btn-danger">
        Torna alla Home
      </Link>
    </div>
  )
}

export default NotFound

import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import Container from 'react-bootstrap/Container'
import { Link, NavLink } from 'react-router'

function MyNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container fluid>
        {/* Link cambia pagina senza ricaricare il browser */}
        <Link to="/" className="navbar-brand text-danger fw-bold">
          NETFLIX
        </Link>
        <Nav className="me-auto">
          {/* NavLink aggiunge la classe "active" alla pagina corrente */}
          <NavLink to="/" end className="nav-link">Home</NavLink>
          <NavLink to="/tv-shows" className="nav-link">Serie TV</NavLink>
          <NavLink to="/settings" className="nav-link">Impostazioni</NavLink>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default MyNavbar

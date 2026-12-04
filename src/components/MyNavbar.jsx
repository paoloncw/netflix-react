import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import Container from 'react-bootstrap/Container'

function MyNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container fluid>
        <Navbar.Brand href="#" className="text-danger fw-bold">
          NETFLIX
        </Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">Serie TV</Nav.Link>
          <Nav.Link href="#">Film</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default MyNavbar
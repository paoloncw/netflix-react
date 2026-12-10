import Gallery from '../components/Gallery'

// Pagina Home: contiene le gallerie dei film
function Home() {
  return (
    <>
      <Gallery saga="Harry Potter" />
      <Gallery saga="Lord of the Rings" />
      <Gallery saga="Star Wars" />
    </>
  )
}

export default Home

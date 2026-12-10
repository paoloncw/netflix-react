import Gallery from '../components/Gallery'

// Pagina Serie TV: una semplice galleria di serie
function TvShows() {
  return (
    <>
      <h2 className="text-light px-3 mt-4">Serie TV</h2>
      <Gallery saga="Breaking Bad" />
      <Gallery saga="Stranger Things" />
    </>
  )
}

export default TvShows

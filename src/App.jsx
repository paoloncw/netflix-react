import MyNavbar from './components/MyNavbar'
import Gallery from './components/Gallery'
import MyFooter from './components/MyFooter'

function App() {
  return (
    <div className="bg-black min-vh-100">
      <MyNavbar />
      <Gallery saga="Harry Potter" />
      <Gallery saga="Lord of the Rings" />
      <Gallery saga="Star Wars" />
      <MyFooter />
    </div>
  )
}

export default App
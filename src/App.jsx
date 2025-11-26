import Navbar from './components/navbar/Navbar'
import Home from './components/home/Home'
import Prodotti from './components/prodotti/Prodotti'
import Valori from './components/valori/Valori';
import Contact from './components/contact/Contact';
import Footer from './components/footer/footer';
import './App.scss'

function App() {

  return (
    <>
    <div className="app">
      <section className="container-home">
        <div className="home">
          <Navbar/>
          <Home/>
        </div>
      </section>
      <section className="container-prodotti">
        <div className="prodotti">
          <Prodotti/>

        </div>
      </section>
      <section className="container-valore">
        <div className="valore">
          <Valori/>
        </div>
      </section>
      <section className="container-contact">
       <div className="contact">
         <Contact/>
       </div>
      </section>
      <section className="footer-container">
        <div className="footer">
          <Footer/>
        </div>
      </section>
    </div>
    </>
  )
}

export default App

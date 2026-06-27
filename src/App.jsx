import './App.scss'
import Footer from "./companent/Layout/Footer/Footer";
import Header from "./companent/Layout/Header/Header";
import Hero from "./companent/Pages/Hero/Hero";
import Hug from "./companent/Pages/Hug/Hug";

function App() {
  return <>
  <div className="img-hed">
     <Header/>

    <Hero/>

  </div>
 <main>
  <Hug/>
 </main>



  <Footer/>
  
  </>
}
export default App;
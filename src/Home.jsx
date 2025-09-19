import './App.css'
import Navbar from './Components/Navbar'
import Front from './Components/Front'
import Location from './Components/Location'
import Brands from './Components/Brands'
import Why from './Components/Why'
import Footer from './Components/Footer'
import Contact from './Components/Contact'
import ShopCarousel from './Components/ShopCarousel'

function Home() {

  return (
    <div>
        <Front/>   
        <Contact/>
        <Brands/>
        <ShopCarousel/>
        <Why/>
        <Location/>
        <Footer/> 
  
      </div>
    
  
  )
}

export default Home

import './App.css'
import Navbar from './Components/navbar'
import Front from './Components/Front'
import Location from './Components/Location'
import Brands from './Components/Brands'
import Why from './Components/Why'
import Footer from './Components/Footer'
import Contact from './Components/Contact'
import Things from './Components/Things'
import AppLoader from './Components/AppLoader'; 
import ShopCarousel from './Components/ShopCarousel'

function App() {

  return (
    <div>
       {/* <AppLoader>       */}
            <Navbar/>
          <Front/>   
          <Contact/>
          <Brands/>
          <ShopCarousel/>
          {/* <Things/> */}
          <Why/>
          <Location/> 
          <Footer/>
      {/* </AppLoader>
 */}
      </div>
    
  
  )
}

export default App

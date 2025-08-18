
import Hero from './Hero'
import SearchBar from './SearchBar'
import About from './About'
import Rooms from './Rooms'
import Services from './Services'
import useDarkMode from '../../hooks/useDarkMode'
import HotelVideo from './HotelVideo'
import HotelDiscount from './HotelDiscount'

const Home = () => {
       const [isDark, toggleDark] = useDarkMode()
  return (
     <div className={isDark ? "dark" : ""}>
      
      <div className=" bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300 min-h-screen">
      
        <Hero />
        <SearchBar />
        <About />
        <Rooms />
        <Services />
        <HotelVideo/>
        <HotelDiscount/>
      </div>
    </div>
  )
}

export default Home

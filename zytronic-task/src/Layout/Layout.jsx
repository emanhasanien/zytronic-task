import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import useDarkMode from "../hooks/useDarkMode"
import Footer from "../components/Footer"


const Layout = () => {
    const [isDark, toggleDark] = useDarkMode()
  return (
    <div>
          <Navbar toggleDarkMode={toggleDark} isDark={isDark} />
        <div>
          <Outlet />
        </div>
        <Footer />
    </div>
  )
}

export default Layout


import { createHashRouter, RouterProvider } from 'react-router-dom';
import Home from './components/Home/Home'
import Pages from './pages/pages'
import ServicesPage from './pages/ServicesPage'
import Layout from './Layout/layout';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Blog from './pages/Blog';

function App() {
  
    const routes = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/pages", element:<Pages/>},
      { path: "/services", element: <ServicesPage/> },
      { path: "/blog", element: <Blog/> },
      { path: "/contact", element: <Contact/> },
         { path: "*", element: <NotFound/> },
    ],
  },
 

]);

  return (
   <RouterProvider router={routes} />
  )
}

export default App

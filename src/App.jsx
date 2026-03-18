import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Home from './Pages/Home'
import Header from './Pages/Header'
import Footer from './Pages/Footer'
import { useEffect } from 'react'
import Blog from './Pages/Blog'
import Usting from './Pages/Usting'
import Contact from './Pages/Contact'
import UstingDetail from './Pages/UstingDetail'
import { ToastContainer } from 'react-toastify'



export default function App() {
  // AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      once: false
    })
  }, [])

  return (
    <BrowserRouter>
    <ToastContainer />
      <Header />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/usting' element={<Usting />}></Route>
        <Route path='/usting/:id' element={<UstingDetail />}></Route>
        <Route path='/blog' element={<Blog />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
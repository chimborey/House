import { useContext, useEffect, useState } from "react"
import { PiWarehouseFill } from "react-icons/pi";
import { CiMenuFries } from "react-icons/ci";
import { MdOutlineCloseFullscreen } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import { FaCartShopping, FaHeart } from "react-icons/fa6";
import { ShopContext } from "../Contexts/ShopContext";
export default function Navbar() {


      const {quantity, likeQuantity} = useContext (ShopContext)
      // navbar
      const navbar = [
            {
                  id: 1,
                  Link: 'home',
                  path: '/'
            },
            {
                  id: 2,
                  Link: 'usting',
                  path: '/usting'
            },
            {
                  id: 3,
                  Link: 'blog',
                  path: '/blog'
            },
            {
                  id: 4,
                  Link: 'contact',
                  path: '/contact'
            },

      ]
      // scrolled
      const [scrolled, setscrolled] = useState(false)
      useEffect(() => {
            const handlescroll = () => {
                  setscrolled(window.screenY > 50)
            }
            window.addEventListener("scroll", handlescroll)
            return () => {
                  window.removeEventListener("scroll", handlescroll)
            }
      })
      // active
      const location = useLocation();
      const active = (path) => location.pathname === path;
      const linkClass = (path) =>
            `px-4 py-2 text-md capitalize transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:transition-all after:duration-300 ${active(path)
                  ? "text-amber-600 after:w-full after:bg-amber-500"
                  : "text-white hover:text-amber-600 after:w-0 hover:after:w-full hover:after:bg-amber-300"
            }`;
      // click meun
      const [clickMenu, setclickMenu] = useState(false)
      return (
            <section className={` w-full top-0 left-0 z-50 fixed shadow-md shadow-gray-500 backdrop-blur-3xl ${scrolled ? '' : ''}`}>
                  <nav className="flex justify-between items-center h-14 container" data-aos='fade-down' data-aos-delay='300'>
                        {/* logo */}
                        <div className="flex items-center gap-1">
                              <PiWarehouseFill size={25} className="text-blue-700" />
                              <Link to={'/'} className="text-gray-500 font-bold capitalize text-2xl">house</Link>
                        </div>
                        {/* menu */}
                        <div className="py-14 hidden md:block">
                              <div className="flex justify-between items-center gap-7">
                                    {
                                          navbar.map((link) => (
                                                <Link key={link.id} to={link.path} className={linkClass(link.path)}>{link.Link}</Link>
                                          ))
                                    }
                              </div>
                        </div>
                        {/* click menu */}
                        <div className="flex gap-5 items-center">
                              <button className="relative hover:scale-95 delay-300 transition-all">
                                    <FaCartShopping size={25} className="text-gray-500 font-bold"/>
                                    <span className="absolute -top-3 -right-2 text-md text-gray-500 font-bold">{quantity}</span>
                              </button>
                              <button className="relative hover:scale-95 delay-300 transition-all">
                                    <FaHeart size={25} className="text-gray-500 font-bold"/>
                                    <span className="absolute -top-3 -right-2 text-md text-gray-500 font-bold">{likeQuantity}</span>
                              </button>
                              <button className="text-md capitalize py-2 px-7 text-center rounded-lg bg-black text-white font-bold hover:text-amber-500 hover:bg-blue-400 cursor-pointer duration-700 transition-all">
                                    login
                              </button>
                              <button className="md:hidden sm:blck py-4 hover:scale-95 delay-300 transition-all">
                                    {
                                          clickMenu ?
                                                <MdOutlineCloseFullscreen size={25} className="text-gray-500 font-bold" onClick={() => setclickMenu(!clickMenu)} />
                                                :
                                                <CiMenuFries size={25} className="text-gray-500 font-bold" onClick={() => setclickMenu(!clickMenu)} />
                                    }
                              </button>
                        </div>
                  </nav>
                  {/* click menu */}
                  <div className={` w-full md:hidden`} onClick={() => setclickMenu(false)}>
                        <div className={`fixed top-14 py-14 w-full justify-center items-center z-50 shadow-md shadow-gray-500 backdrop-blur-3xl  bg-slate-950 md:hidden flex flex-col transition-transform duration-300 ease-in-out ${clickMenu ? "-translate-x-0" : "-translate-x-full"}`}>
                              {
                                    navbar.map((link) => (
                                          <Link key={link.id} to={link.path} className={linkClass(link.path)}>{link.Link}</Link>
                                    ))
                              }
                        </div>
                  </div>
            </section>
      )
}
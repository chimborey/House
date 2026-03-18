import React from 'react'
import { Link } from 'react-router-dom'
import { RiTwitterXFill } from "react-icons/ri";
import { MdFacebook } from "react-icons/md";
import { FaInstagram } from "react-icons/fa6";
export default function Footer() {

      return (
            <section className='w-full py-14 overflow-hidden bg-blue-950'>
                  <main className='mt-12 container'>
                        {/* footer */}
                        <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
                              {/* footer-header */}
                              {/* grid01 */}
                              <div className='flex flex-col text-start'>
                                    {/* Logo */}
                                    <Link to="/" className="flex items-center gap-2 group" data-aos='fade-up' data-aos-delay='300'>
                                          <span className="text-xl font-black tracking-tight" style={{ fontFamily: "'Georgia', serif" }}>
                                                <span className="text-amber-600">Angkor</span>
                                                <span className="text-orange-800">13</span>
                                          </span>
                                    </Link>
                                    <p className='font-desc' data-aos='fade-up' data-aos-delay='600'>Angkor13 is your trusted online bookstore, offering a curated collection of books across productivity, business, self-help, and more. Discover your next great read and grow every day.</p>
                              </div>
                              {/* grid01 */}
                              <div className='flex flex-col text-center' data-aos='fade-up' data-aos-delay='300'>
                                    <h3 className="text-xl font-black tracking-tight capitalize text-amber-600" style={{ fontFamily: "'Georgia', serif" }}>links</h3>
                                    <div>
                                          <div className='flex flex-col items-center gap-2' data-aos='fade-up' data-aos-delay='600'>
                                                <Link to={'/'} className='text-white hover:text-amber-600 capitalize'>home</Link>
                                                <Link to={'/blog'} className='text-white hover:text-amber-600 capitalize'>lasting</Link>
                                                <Link to={'/blog'} className='text-white hover:text-amber-600 capitalize'>blog</Link>
                                                <Link to={'/contact'} className='text-white hover:text-amber-600 capitalize'>contact</Link>
                                          </div>
                                    </div>
                              </div>
                              {/* grid02 */}
                              <div className='flex flex-col text-center md:text-start sm:text-center'>
                                    <h3 className="text-xl font-black tracking-tight capitalize text-amber-600" style={{ fontFamily: "'Georgia', serif" }} data-aos='fade-up' data-aos-delay='300'>description</h3>
                                    <div className='flex flex-col py-3 md:items-start sm:text-center space-y-2' data-aos='fade-up' data-aos-delay='600'>
                                          <h3 className='text-white hover:text-amber-600 capitalize'>hero section</h3>
                                          <h3 className='text-white hover:text-amber-600 capitalize'>proudct</h3>
                                          <h3 className='text-white hover:text-amber-600 capitalize'>category Us</h3>
                                          <h3 className='text-white hover:text-amber-600 capitalize'>services us</h3>
                                          <h3 className='text-white hover:text-amber-600 capitalize'>contact Us</h3>
                                    </div>
                              </div>
                              {/* grid04 */}
                              <div className='flex flex-col items-center' data-aos='fade-up' data-aos-delay='300'>
                                    <h3 className="text-xl font-black tracking-tight capitalize text-amber-600" style={{ fontFamily: "'Georgia', serif" }}>follow us</h3>
                                    <div className='flex flex-col text-center items-center space-y-3 mt-5 cursor-pointer' data-aos='fade-up' data-aos-delay='600'>
                                          < MdFacebook className='text-white rounded-full w-7 h-7' />
                                          <RiTwitterXFill className='text-white rounded-full w-7 h-7' />
                                          <FaInstagram className='text-white rounded-full w-7 h-7' />
                                    </div>
                              </div>
                        </div>
                        {/* footer-footer */}
                        <div className='text-center mx-auto mt-7 mb-7' data-aos='fade-up' data-aos-delay='300'>
                              <span className='text-sm text-white'>@copyright angkor13 by <span className='text-yellow-300'>technology-developer</span> | All rights reserved</span>
                        </div>
                  </main>
            </section>
      )
}


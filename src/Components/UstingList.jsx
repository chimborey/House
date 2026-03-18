import AOS from "aos"
import { useContext, useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ShopContext } from "../Contexts/ShopContext"
import { FaShoppingCart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";



// Skeleton
function SkeletonCard({ index }) {
      return (
            <div
                  className="w-full flex flex-col space-y-3 rounded-lg bg-slate-800 shadow overflow-hidden"
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
            >
                  <div className="w-full h-48 bg-slate-700 animate-pulse" />
                  <div className="mx-4 h-4 bg-slate-700 rounded animate-pulse" />
                  <div className="mx-8 h-4 bg-slate-700 rounded animate-pulse" />
                  <div className="flex items-center px-3 justify-between py-5">
                        <div className="w-12 h-4 bg-slate-700 rounded animate-pulse" />
                        <div className="w-12 h-4 bg-slate-700 rounded animate-pulse" />
                  </div>
            </div>
      )
}

export default function UstingList() {
      const { setSearch, category, setCategory, addToCart, filterProducts, likeCart, toggleLike, } = useContext(ShopContext)
      const categories = ['house', 'apartment', 'vila', 'townhouse']
      // loding
      const [loading, setLoading] = useState(true)
      const navigate = useNavigate()
      useEffect(() => {
            const timer = setTimeout(() => setLoading(false, 1500))
            return (() => {
                  clearTimeout(timer)
            })
      }, [])
      // AOS
      useEffect(() => {
            setTimeout(() => AOS.refresh(100))
      }, [loading])
      return (
            <section className="w-full overflow-hidden py-14">
                  <main className="mt-12 container">
                        <div>
                              {/* search */}
                              <div className=" flex justify-between items-center"  data-aos='fade-up' data-aos-delay='300'>
                                    <input type="text" onChange={(e) => setSearch(e.target.value)} placeholder="Seacrh..." className="py-2 rounded-lg w-64 sm:w-80 px-3 md:w-96 text-md capitalize bg-gray-500 text-white" />
                                    <span className="text-md text-gray-400 capitalize">25 popular</span>
                              </div>
                              {/* catory */}
                              <div className="mt-3 flex justify-between items-center w-full bg-red-200 rounded-lg px-2 py-2"  data-aos='fade-up' data-aos-delay='600'>
                                    <button onClick={() => setCategory(false)} style={{ color: !category ? 'yellow' : 'gray' }} className=" text-md capitalize">All</button>
                                    {
                                          categories.map((cat) => (
                                                <button key={cat.id} onClick={() => setCategory(cat)} style={{ color: category === cat ? 'yellow' : 'gray' }} className=" capitalize text-md">{cat}</button>
                                          ))
                                    }
                              </div>
                        </div>
                        {/* products and Like */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-7">
                              {
                                    loading ? Array(8).fill(0).map((_, i) => <SkeletonCard key={i} index={i} />)
                                          :
                                          filterProducts.map((products, index) => {
                                                const { id, name, img, bed, bath, room, kit, rating, description, price, iconbed, iconbath, iconkit, iconroom } = products
                                                const isLike = likeCart.some((item) => item.id === id)
                                                return (
                                                      <div
                                                            key={id}
                                                            data-aos="fade-up"
                                                            data-aos-delay={index * 60}
                                                      >
                                                            <div className="w-full overflow-hidden relative flex flex-col bg-gray-200 rounded-lg shadow cursor-pointer hover:-translate-y-3 duration-300 transition-all group group-hover:opacity-100">
                                                                  <Link>
                                                                        <img src={img} alt="" className="w-full h-44 hover:scale-110 duration-300 transition-all" />
                                                                  </Link>

                                                                  <div className="flex justify-between items-center px-3 py-3">
                                                                        <h3 className="text-black capitalize font-bold">{name}</h3>
                                                                        <h5 className="text-yellow-500 font-bold">$ {price}</h5>
                                                                  </div>

                                                                  <div className="px-3">
                                                                        <p className="text-sm text-gray-400">{description}</p>
                                                                  </div>

                                                                  <div className="flex justify-between items-center px-3 mt-2 mb-7">
                                                                        <div className="flex items-center gap-2">
                                                                              <span className="text-gray-600 text-md">{iconbed}</span>
                                                                              <span className="text-gray-600 text-md font-bold">{bed}</span>
                                                                        </div>
                                                                        |
                                                                        <div className="flex items-center gap-2">
                                                                              <span className="text-gray-600 text-md">{iconbath}</span>
                                                                              <span className="text-gray-600 text-md font-bold">{bath}</span>
                                                                        </div>
                                                                        |
                                                                        <div className="flex items-center gap-2">
                                                                              <span className="text-gray-600 text-md">{iconkit}</span>
                                                                              <span className="text-gray-600 text-md font-bold">{kit}</span>
                                                                        </div>
                                                                        |
                                                                        <div className="flex items-center gap-2">
                                                                              <span className="text-gray-600 text-md">{iconroom}</span>
                                                                              <span className="text-gray-600 text-md font-bold">{room}</span>
                                                                        </div>
                                                                  </div>

                                                                  <div className="mb-2 hidden md:block">
                                                                        <Link to={`/usting/${products.id}`}>
                                                                              <FaShoppingCart onClick={() => addToCart(products)} className=" absolute top-3 right-3 hover:scale-95 duration-300 transition-all text-red-500 text-3xl group translate-x-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" />
                                                                        </Link>
                                                                        <FaHeart className={` absolute bottom-2 right-3 text-3xl hover:scale-95 duration-300 transition-all group translate-x-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 ${isLike ? 'text-red-500' : 'text-gray-600'}`} onClick={() => toggleLike(products)} />
                                                                        <div className="flex items-center gap-1 absolute top-3 left-3 hover:scale-95 duration-300 transition-all text-yellow-300 text-sm font-bold group translate-x-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-0">
                                                                              <FaStar className=" " />
                                                                              <span className="">{rating}</span>
                                                                        </div>
                                                                  </div>

                                                                  <div>
                                                                        <FaHeart className={` text-3xl absolute top-2 right-3 md:hidden block  ${isLike ? 'text-red-500' : 'text-gray-600'}`} onClick={() => toggleLike(products)} />
                                                                        <div className="flex items-center gap-1 absolute top-3 left-3 text-yellow-300 text-sm font-bold" />
                                                                  </div>

                                                                  <Link className="md:hidden block" to={`/usting/${products.id}`}>
                                                                        <button onClick={() => addToCart(products)} className="text-xl py-2 px-9 rounded-lg bg-gray-300 text-black hover:text-red-500 capitalize hover:bg-blue-300">add to cart</button>
                                                                  </Link>
                                                            </div>
                                                      </div>
                                                )
                                          })
                              }
                        </div>
                  </main>
            </section>
      )
}
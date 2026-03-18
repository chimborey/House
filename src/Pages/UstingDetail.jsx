import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { productData } from "../Data/data";
import { ShopContext } from "../Contexts/ShopContext";

// ✅ Skeleton Component
function ProductDetailSkeleton() {
      return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="w-full h-96 rounded-lg bg-slate-700 animate-pulse" />

                  <div className="flex flex-col space-y-4 justify-center">
                        
                        <div className="h-6 bg-slate-700 rounded animate-pulse w-3/4" />
                        
                        <div className="space-y-2">
                              <div className="h-4 bg-slate-700 rounded animate-pulse" />
                              <div className="h-4 bg-slate-700 rounded animate-pulse" />
                              <div className="h-4 bg-slate-700 rounded animate-pulse w-2/3" />
                        </div>
                        
                        <div className="flex justify-between items-center">
                              <div className="h-5 w-16 bg-slate-700 rounded animate-pulse" />
                              <div className="h-5 w-16 bg-slate-700 rounded animate-pulse" />
                        </div>
                      
                        <div className="h-10 w-32 bg-slate-700 rounded animate-pulse" />
                        
                        <div className="flex justify-between items-center gap-2">
                              {Array(4).fill(0).map((_, i) => (
                                    <div key={i} className="w-44 h-36 rounded-lg bg-slate-700 animate-pulse" />
                              ))}
                        </div>
                  </div>
            </div>
      )
}

export default function ProductDetail() {
      const { addToCart } = useContext(ShopContext)
      const { id } = useParams()
      const products = productData.find((products) => products.id === parseInt(id));

      // ✅ loading state
      const [loading, setLoading] = useState(true)
      useEffect(() => {
            setLoading(true) // reset ពេល id ផ្លាស់ប្តូរ
            const timer = setTimeout(() => setLoading(false), 1000)
            return () => clearTimeout(timer)
      }, [id]) // ← depend on id ដើម្បី re-trigger ពេល navigate subBook

      return (
            <section className="w-full overflow-hidden py-14">
                  <main className="mt-12 container">
                        {loading
                              ? <ProductDetailSkeleton />
                              : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                          <div data-aos='fade-up' data-aos-delay='1500'>
                                                <img src={products?.img} alt="" className="w-full shadow h-96 rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed" />
                                          </div>
                                          <div className="flex flex-col space-y-4 justify-center">
                                                <h3 className="text-white  text-3xl capitalize font-bold" data-aos='fade-up' data-aos-delay='300'>{products?.name}</h3>
                                                <p className="text-sm text-gray-400" data-aos='fade-up' data-aos-delay='600'>{products?.description}</p>
                                                <div className="flex justify-between items-center" data-aos='fade-up' data-aos-delay='900'>
                                                      <h5 className="text-yellow-500 font-bold">${products?.price}</h5>
                                                      <h5 className="text-yellow-500 text-md font-bold flex gap-2 items-center">
                                                            <span>{products?.rating}</span>
                                                            <span><FaStar /></span>
                                                      </h5>
                                                </div>
                                                <div data-aos='fade-up' data-aos-delay='1200'>
                                                      <button onClick={() => addToCart(products)} className="text-xl py-2 px-9 rounded-lg bg-gray-300 text-black hover:text-red-500 capitalize hover:bg-blue-300">add to cart</button>
                                                </div>
                                          </div>
                                    </div>
                              )
                        }
                  </main>
            </section>
      )
}
import React, { useEffect, useState } from 'react'
import { productData } from '../Data/data'

const SimpleSlider = () => {

  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(1)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => {
        const next = prev + isTransitioning
        if(next >= productData.length - 3){
          setIsTransitioning(-1)
        }
        if(next <= 0){
          setIsTransitioning(1)
        }
        return next
      })
    }, 5000)
    return () => clearInterval(timer)
  }, [isTransitioning])

  return (
    <section className='w-full overflow-hidden py-14'>
      <main className='mt-14 container'>
        <div className='flex' style={{ transform: `translateX(-${current * 99}%)`, transition: isTransitioning ? 'transform 0.3s ease-in-out' : 'none' }}>
          {
            productData.map((item) => (
              <div key={item.id} className='min-w-[33.33%] px-2 flex-shrink-0'>
                <img src={item.img} alt="" className='w-full h-48 object-cover rounded-lg' />
              </div>
            ))
          }
        </div>
      </main>
    </section>
  )
}

export default SimpleSlider
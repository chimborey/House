import B1 from '../assets/Blog/b1.jpg'
import B2 from '../assets/Blog/b2.jpg'
import B3 from '../assets/Blog/b3.jpg'
import B4 from '../assets/Blog/b4.jpg'
import B5 from '../assets/Blog/b5.jpg'
import B6 from '../assets/Blog/b6.jpg'


export default function BlogUs() {
      const BlogData = [
            {
                  id: 1,
                  img: B1,
                  name: 'Blog',
                  desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis dolor soluta odio, voluptatibus modi earum eaque ratione provident magnam aut id quaerat nostrum, distinctio quis maxime corrupti non a fugit voluptatem! Asperiores autem iste praesentium laborum magnam earum eligendi maxime officia commodi? Odit voluptatibus sunt, ullam maiores minima harum.'
            },
            {
                  id: 2,
                  img: B2,
                  name: 'Blog',
                  desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis dolor soluta odio, voluptatibus modi earum eaque ratione provident magnam aut id quaerat nostrum, distinctio quis maxime corrupti non a fugit voluptatem! Asperiores autem iste praesentium laborum magnam earum eligendi maxime officia commodi? Odit voluptatibus sunt, ullam maiores minima harum.'
            },
            {
                  id: 3,
                  img: B3,
                  name: 'Blog',
                  desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis dolor soluta odio, voluptatibus modi earum eaque ratione provident magnam aut id quaerat nostrum, distinctio quis maxime corrupti non a fugit voluptatem! Asperiores autem iste praesentium laborum magnam earum eligendi maxime officia commodi? Odit voluptatibus sunt, ullam maiores minima harum.'
            },

            {
                  id: 4,
                  img: B4,
                  name: 'Blog',
                  desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis dolor soluta odio, voluptatibus modi earum eaque ratione provident magnam aut id quaerat nostrum, distinctio quis maxime corrupti non a fugit voluptatem! Asperiores autem iste praesentium laborum magnam earum eligendi maxime officia commodi? Odit voluptatibus sunt, ullam maiores minima harum.'
            },
            {
                  id: 5,
                  img: B5,
                  name: 'Blog',
                  desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis dolor soluta odio, voluptatibus modi earum eaque ratione provident magnam aut id quaerat nostrum, distinctio quis maxime corrupti non a fugit voluptatem! Asperiores autem iste praesentium laborum magnam earum eligendi maxime officia commodi? Odit voluptatibus sunt, ullam maiores minima harum.'
            },
            {
                  id: 6,
                  img: B6,
                  name: 'Blog',
                  desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis dolor soluta odio, voluptatibus modi earum eaque ratione provident magnam aut id quaerat nostrum, distinctio quis maxime corrupti non a fugit voluptatem! Asperiores autem iste praesentium laborum magnam earum eligendi maxime officia commodi? Odit voluptatibus sunt, ullam maiores minima harum.'
            },
      ]
      return (
            <section className="w-full overflow-hidden py-14">
                  <main className="mt-12 container">
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                              {
                                    BlogData.map((blog) => {
                                          const { id, img, name, desc } = blog
                                          return (
                                                <div  data-aos='fade-up' data-aos-delay='600'>
                                                      <div key={id} className='w-full overflow-hidden flex flex-col justify-center rounded-lg bg-yellow-50 shadow cursor-pointer hover:scale-110 transition-all duration-300'>
                                                            <img src={img} alt="" className='w-full h-48' />
                                                            <h3 className='text-2xl py-3 text-center capitalize'>{name}</h3>
                                                            <p className='text-sm text-gray-500 px-3'>{desc}</p>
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
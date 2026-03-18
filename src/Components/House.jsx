import H2 from '../assets/h2.jpg'
import { SiBroadcom } from "react-icons/si";
import FaqUs from './FaqUs';
export default function House() {
      return (
            <section className="w-full overflow-hidden py-14">
                  <main className="mt-12 container">
                        {/* home */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* home-left-img  */}
                              <div data-aos='fade-up' data-aos-delay='600'>
                                    <div className='relative rounded-lg hover:scale-95 shadow duration-300 transition-all cursor-not-allowed'>
                                          <img src={H2} alt="" className='w-full h-96 rounded-lg md:h-[730px] ' />
                                          <div className=' absolute top-0 w-[95%] px-3 flex gap-3 justify-between items-center mx-auto right-0 left-0 bg-white rounded-xl'>
                                                <SiBroadcom className='text-[150px]' />
                                                <div className='flex flex-col'>
                                                      <h3 className='text-md text-black capitalize'>trudtef real estate experts</h3>
                                                      <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat voluptate quas ab, doloribus molestiae in laudantium mollitia repudiandae, aut accusantium nesciunt? Alias, perferendis voluptates. Quaerat, cupiditate voluptatem!</p>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                              {/* home -right-text */}
                              <div className=' flex flex-col items-start'>
                                    <span className='text-md text-yellow-500 font-bold' data-aos='fade-up' data-aos-delay='900'>homes made for living</span>
                                    <h3 className='text-[45px] font-bold text-black capitalize' data-aos='fade-up' data-aos-delay='1200'>simplifying your property <br /> search every step</h3>
                                    <p className='text-sm text-gray-400' data-aos='fade-up' data-aos-delay='1500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam, eius vitae nostrum doloribus odio voluptatibus ut reprehenderit. Error dignissimos obcaecati reiciendis nemo eius!</p>
                                    <FaqUs />
                              </div>
                        </div>
                  </main>
            </section>
      )
}
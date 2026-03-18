import A1 from '../assets/a1.jpg'
import A2 from '../assets/a2.jpg'
import A3 from '../assets/a3.jpg'
import A4 from '../assets/a4.jpg'
import A5 from '../assets/a5.avif'
import A6 from '../assets/a6.jpg'
import { HiCalendarDateRange } from "react-icons/hi2";
import { SiSimpleanalytics } from "react-icons/si";
import { RiMoneyPoundCircleFill } from "react-icons/ri";
import { PiNotebookFill } from "react-icons/pi";
import { FaStar } from 'react-icons/fa6'
import { PiSealCheckLight } from "react-icons/pi";
export default function AboutUs() {
      const About = [
            {
                  id: 0,
                  icon: <HiCalendarDateRange />,
                  name: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero.',
            },
            {
                  id: 1,
                  icon: <SiSimpleanalytics />,
                  name: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero.',
            },
            {
                  id: 2,
                  icon: <PiNotebookFill />,
                  name: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero.',
            },
            {
                  id: 3,
                  icon: <RiMoneyPoundCircleFill />,
                  name: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero.',
            },
      ]
      return (
            <section className='w-full overflow-hidden py-14'>
                  <main className='mt-12 container'>
                        {/* about */}
                        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                              {/* about-left-text */}
                              <div className='flex flex-col items-start'>
                                    <span className='text-sm text-yellow-500 font-bold capitalize' data-aos='fade-up' data-aos-delay='300'>your trused real estate pariner</span>
                                    <h3 className='text-[45px] font-bold text-black capitalize' data-aos='fade-up' data-aos-delay='600'>helping you every step of <br /> the way</h3>
                                    <p className='text-sm text-gray-400' data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam, eius vitae nostrum doloribus odio voluptatibus ut reprehenderit. Error dignissimos obcaecati reiciendis nemo eius!</p>
                                    {
                                          About.map((item) => (
                                                <div key={item.id} className='flex flex-col space-y-4 mt-4' data-aos='fade-up' data-aos-delay='1200'>
                                                      <div className='flex items-center gap-2'>
                                                            <span className='text-sm text-yellow-500'>
                                                                  {item.icon}
                                                            </span>
                                                            <p className='text-gray-400'>
                                                                  {item.name}
                                                            </p>
                                                      </div>
                                                </div>
                                          ))
                                    }
                                    <div className='mt-5 flex justify-between items-center' data-aos='fade-up' data-aos-delay='1200'>
                                          <div className='flex items-center'>
                                                <img src={A3} alt="" className='w-12 h-12 rounded-full' />
                                                <img src={A4} alt="" className='w-12 h-12 rounded-full -translate-x-3' />
                                                <img src={A5} alt="" className='w-12 h-12 rounded-full -translate-x-6' />
                                                <img src={A6} alt="" className='w-12 h-12 rounded-full -translate-x-9' />
                                          </div>
                                          <div className=' w-0.5 h-12 bg-gray-500'></div>
                                          <div className=' ml-8 flex flex-col items-center gap-2'>
                                                <div className='flex items-center gap-2'>
                                                      <div className='flex items-center'>
                                                            <FaStar className='text-yellow-500' size={18} />
                                                            <FaStar className='text-yellow-500' size={18} />
                                                            <FaStar className='text-yellow-500' size={18} />
                                                            <FaStar className='text-yellow-500' size={18} />
                                                            <FaStar className='text-yellow-500' size={18} />
                                                      </div>
                                                      <span className='text-md text-gray-500'>5.0</span>
                                                </div>
                                                <h5 className='text-sm text-gray-500 capitalize'>trusted <span>1000,000+ users</span></h5>
                                          </div>
                                    </div>
                              </div>
                              {/* about-right-img */}
                              <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                                    <div data-aos='fade-up' data-aos-delay='1500'>
                                          <img src={A1} alt="" className='hover:scale-95 rounded-lg shadow duration-300 transition-all cursor-not-allowed w-96 h-72' />
                                          <div className='w-full bg-yellow-500 mt-5 rounded-xl py-3  px-3 flex gap-3 items-center'>
                                                <PiSealCheckLight size={35}/>
                                                <div className='flex items-center gap-1'>
                                                      <span className='text-md text-black font-bold'>35+</span>
                                                      <p className='text-sm'>years of dedicated home sales experiences</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div>
                                          <img src={A2} alt="" className='hover:scale-95 rounded-lg shadow duration-300 transition-all cursor-not-allowed h-96' data-aos='fade-up' data-aos-delay='1800' />
                                    </div>
                              </div>
                        </div>
                  </main>
            </section>
      )
}
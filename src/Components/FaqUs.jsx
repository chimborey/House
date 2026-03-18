import { useState } from "react"
import { TiArrowSortedUp, TiArrowSortedDown } from "react-icons/ti";

export default function FaqUs() {
      const FaqData = [
            {
                  id: 1,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum, laboriosam. Sit sunt cumque dolor nihil doloremque, reprehenderit quas blanditiis tempore atque aliquid possimus facilis mollitia eum dolores illo, vitae ratione, temporibus animi nisi aperiam. Dolore doloremque, cum voluptate tenetur obcaecati alias neque id eligendi, deleniti repellat assumenda, minima blanditiis!'
            },
            {
                  id: 2,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum, laboriosam. Sit sunt cumque dolor nihil doloremque, reprehenderit quas blanditiis tempore atque aliquid possimus facilis mollitia eum dolores illo, vitae ratione, temporibus animi nisi aperiam. Dolore doloremque, cum voluptate tenetur obcaecati alias neque id eligendi, deleniti repellat assumenda, minima blanditiis!'
            },
            {
                  id: 3,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum, laboriosam. Sit sunt cumque dolor nihil doloremque, reprehenderit quas blanditiis tempore atque aliquid possimus facilis mollitia eum dolores illo, vitae ratione, temporibus animi nisi aperiam. Dolore doloremque, cum voluptate tenetur obcaecati alias neque id eligendi, deleniti repellat assumenda, minima blanditiis!'
            },
            {
                  id: 4,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum, laboriosam. Sit sunt cumque dolor nihil doloremque, reprehenderit quas blanditiis tempore atque aliquid possimus facilis mollitia eum dolores illo, vitae ratione, temporibus animi nisi aperiam. Dolore doloremque, cum voluptate tenetur obcaecati alias neque id eligendi, deleniti repellat assumenda, minima blanditiis!'
            },
            {
                  id: 5,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum, laboriosam. Sit sunt cumque dolor nihil doloremque, reprehenderit quas blanditiis tempore atque aliquid possimus facilis mollitia eum dolores illo, vitae ratione, temporibus animi nisi aperiam. Dolore doloremque, cum voluptate tenetur obcaecati alias neque id eligendi, deleniti repellat assumenda, minima blanditiis!'
            },

            {
                  id: 6,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum, laboriosam. Sit sunt cumque dolor nihil doloremque, reprehenderit quas blanditiis tempore atque aliquid possimus facilis mollitia eum dolores illo, vitae ratione, temporibus animi nisi aperiam. Dolore doloremque, cum voluptate tenetur obcaecati alias neque id eligendi, deleniti repellat assumenda, minima blanditiis!'
            },
            {
                  id: 7,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum, laboriosam. Sit sunt cumque dolor nihil doloremque, reprehenderit quas blanditiis tempore atque aliquid possimus facilis mollitia eum dolores illo, vitae ratione, temporibus animi nisi aperiam. Dolore doloremque, cum voluptate tenetur obcaecati alias neque id eligendi, deleniti repellat assumenda, minima blanditiis!'
            },
      ]
      const [openIndex, setOpenIndex] = useState(false)
      const toggleIndex = (index) => {
            setOpenIndex(index === openIndex ? null : index)
      }
      return (
            <section className="w-full overflow-hidden">
                  <main className=" mt-3 container">
                        <div className="space-y-5" data-aos='fade-up' data-aos-delay='1800'>
                              {
                                    FaqData.map((faq, index) => {
                                          const { id, question, answer } = faq
                                          return (
                                                <div key={id} className="w-full relative overflow-hidden py-2 px-2 rounded-lg bg-yellow-100 cursor-pointer shadow">
                                                      <button onClick={() => toggleIndex(index)} className="text-2xl text-gray-800 capitalize font-bold">{question}
                                                            <span className=" absolute top-2 right-2">
                                                                  {
                                                                        openIndex === index ?
                                                                              (<TiArrowSortedDown size={18} className="text-black" />)
                                                                              :
                                                                              (<TiArrowSortedUp size={18} className="text-black" />)
                                                                  }
                                                            </span>
                                                      </button>
                                                      {index === openIndex && (<div className="text-sm text-gray-400">{answer}</div>)}
                                                </div>
                                          )
                                    })
                              }
                        </div>
                  </main>
            </section>
      )
}
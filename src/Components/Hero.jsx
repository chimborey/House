import H1 from '../assets/h1.webp'

export default  function Hero (){
      return(
            <section className='w-full h-[100vh] bg-center bg-cover bg-no-repeat py-14' style={{backgroundImage: `url(${H1})`}}>
                  <main className='mt-12 container'></main>
            </section>
      )
}
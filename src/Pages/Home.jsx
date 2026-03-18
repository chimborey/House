import AboutUs from "../Components/AboutUs";
import BlogUs from "../Components/BlogUs";
import Hero from "../Components/Hero";
import House from "../Components/House";
import SimpleSlider from "../Components/SimpleSlider";
import UstingList from "../Components/UstingList";


export default  function Home (){
      return(
            <main>
                  <Hero />
                  <AboutUs />
                  <SimpleSlider />
                  <House />
                  <UstingList />
                  <BlogUs />
                  {/* data-aos='fade-down' data-aos-delay='300' */}
            </main>
      )
}
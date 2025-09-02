import Category from "./components/Category"
import DividerBanner from "./components/DividerBanner"
import Footer from "./components/Footer"
import HeroYouTubeSlider from "./components/HeroSlider"
import Navbar from "./components/Navbar"
import Newsletter from "./components/NewsLetter"
import GamingSection from "./components/SectionJoiner"
import TopBar from "./components/TopBar"
import TrendingGames from "./components/TrendingGames"


function App() {


  return (
    <>
      <Navbar/>
      <TopBar/>
      <HeroYouTubeSlider/>
      <TrendingGames/>
      <GamingSection/>
      <DividerBanner 
      image="./assets/_ (1).jpeg"
    title="Esports Highlights"
    subtitle="Catch the action from tournaments around the globe"
      />
      <Category/>
      <Newsletter/>
      <Footer/>
    </>
  )
}

export default App

import {Routes, Route} from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Weather from "./pages/Weather"
import WeatherCard from "./components/WeatherCard"
import NotFound from "./pages/NotFound"
function App(){
  return(
    <div>
      <>
      <Navbar/>
      <WeatherCard/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/weather/:city" element={<Weather/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      </>

    </div>
  )
}
export default App
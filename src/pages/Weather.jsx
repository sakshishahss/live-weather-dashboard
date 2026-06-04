import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchWeather } from "../services/Api";
import WeatherCard from "../components/WeatherCard";
function Weather(){
    const {city} = useParams()
    const navigate = useNavigate()
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(()=>{
        fetchWeather(city)
        .then((data)=>{
        if(data.cod !== 200){
            setError("City is not found")
        }
        else{
            setWeather(data)
        }
        setLoading(false)
        })
    },[city])

    if(loading) return (
        <div className="min-h-screen flex items-center justify-center bg-blue-50">
            <h2 className="text-2xl text-indigo-500 font-semibold animate-pulse">
                Fetching weather... ⛅
            </h2>
        </div>
    )

    if(error) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50">
            <h2 className="text-2xl text-red-500 font-semibold mb-4">{error}</h2>
            <button
                onClick={() => navigate("/")}
                className="bg-indigo-500 text-white px-6 py-2 rounded-xl hover:bg-indigo-600"
            >
                Go Back
            </button>
        </div>
    )

    return(
        <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
            <div className="w-full max-w-md">
                <WeatherCard weather={weather} />
                <button
                    onClick={() => navigate("/")}
                    className="mt-4 w-full bg-white text-indigo-600 font-semibold py-3 rounded-xl hover:bg-indigo-50 transition"
                >
                    Search Another City
                </button>
            </div>
        </div>
    )
}
export default Weather

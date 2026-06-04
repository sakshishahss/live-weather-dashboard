import { BsThermometer } from "react-icons/bs"
import { WiHumidity } from "react-icons/wi"
import { FiWind } from "react-icons/fi"
import { FaMapMarkerAlt } from "react-icons/fa"

function WeatherCard({ weather }) {
    if(!weather) return null

    const { name, main, wind } = weather
    const description = weather.weather[0].description
    const icon = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`

    return (
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">

            <h2 className="text-3xl font-bold text-indigo-600 mb-1 flex items-center justify-center gap-2">
                <FaMapMarkerAlt /> {name}
            </h2>

            <p className="text-gray-400 capitalize mb-4">
                {description}
            </p>

            <img
                src={icon}
                alt="weather icon"
                className="mx-auto w-24 h-24"
            />

            <h1 className="text-6xl font-extrabold text-indigo-500 my-4 flex items-center justify-center gap-2">
                <BsThermometer />
                {Math.round(main.temp)}°C
            </h1>

            <div className="grid grid-cols-3 gap-4 mt-6">

                <div className="bg-blue-50 rounded-xl p-4">
                    <BsThermometer className="mx-auto text-indigo-400 text-2xl mb-1" />
                    <p className="text-sm text-gray-400">Feels Like</p>
                    <p className="text-lg font-bold text-indigo-600">
                        {Math.round(main.feels_like)}°C
                    </p>
                </div>

                <div className="bg-blue-50 rounded-xl p-4">
                    <WiHumidity className="mx-auto text-indigo-400 text-2xl mb-1" />
                    <p className="text-sm text-gray-400">Humidity</p>
                    <p className="text-lg font-bold text-indigo-600">
                        {main.humidity}%
                    </p>
                </div>

                <div className="bg-blue-50 rounded-xl p-4">
                    <FiWind className="mx-auto text-indigo-400 text-2xl mb-1" />
                    <p className="text-sm text-gray-400">Wind</p>
                    <p className="text-lg font-bold text-indigo-600">
                        {wind.speed} m/s
                    </p>
                </div>

            </div>
        </div>
    )
}

export default WeatherCard
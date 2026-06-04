import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FiSearch } from "react-icons/fi"
import { WiDaySunny } from "react-icons/wi"

function Home() {
    const [city, setCity] = useState("")
    const navigate = useNavigate()

    function handleSearch() {
        if(city.trim() === "") return
        navigate(`/weather/${city}`)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md text-center">

                <WiDaySunny className="mx-auto text-indigo-500 text-8xl" />

                <h1 className="text-4xl font-bold text-indigo-600 mb-2">
                    Weather App
                </h1>

                <p className="text-gray-400 mb-6">
                    Enter a city to get the weather
                </p>

                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="e.g. Ahmedabad, Mumbai..."
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-4"
                />

                <button
                    onClick={handleSearch}
                    className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-xl text-lg transition flex items-center justify-center gap-2"
                >
                    <FiSearch />
                    Search
                </button>

            </div>
        </div>
    )
}

export default Home
import { useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa"
import { WiDayCloudy } from "react-icons/wi"

function NotFound(){
    const navigate = useNavigate()
    return(
        <div  className="min-h-screen bg-blue-50 flex flex-col items-center justify-center">

        <WiDayCloudy className="text-indigo-300 text-9xl" />

        <h1 className="text-9xl font-extrabold text-indigo-300 mt-4">
                404
        </h1>
        <p className="text-2xl text-gray-500 mt-4">
                Oops! Page not found 😕
        </p>   
        <p className="text-gray-400 mt-2">
                The page you are looking for doesn't exist!
        </p>

        <button
                onClick={() => navigate("/Home")}
                className="mt-8 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition"
            >
                <FaHome />
                Go Back Home
            </button>

        </div>
    )
}
export default NotFound
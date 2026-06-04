import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa"
import { WiDaySunny } from "react-icons/wi"
function Navbar(){
    return(
        <nav className="bg-indigo-600 px-6 py-4 shadow-md">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
                <Link to="/" className="text-white text-2xl font-bold flex items-center gap-2">
                  <WiDaySunny className="text-3xl" />
                   Weather App
                </Link>

                <div className="flex gap-6">
                    <Link to="/"
                    className="text-white hover:text-indigo-200 font-medium transition flex items-center gap-1">
                        <FaHome /> Home
                    </Link>

                </div>

            </div>

        </nav>
    )   
}
export default Navbar
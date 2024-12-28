import Link from "next/link";
import { useState } from "react";

function AdminNavbar() {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [countNotifications, setCountNotifications] = useState(3);

    const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

    return (<div className="fixed bg-gray-800 z-10 text-white p-4 flex justify-between items-center" style={{ width: "calc(100% - 15rem)" }}>
        <div className="flex flex-col items-start space-x-4 text-3xl animate__animated animate__fadeIn animate__delay-0.5s">
            Welcome Yasser
            <p className="text-sm mt-3 animate__animated animate__fadeIn animate__delay-1s">
                Let’s make your experience even better today!
            </p>
        </div>

        <div className="flex items-center space-x-6">
            <Link href={"/"} className="relative group">
                <button className="bg-gray-700 text-white p-2 rounded-md">
                    <i className="fas fa-globe"></i>
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Go to Website
                </div>
            </Link>


            <div className="relative group">
                <button className="bg-gray-700 text-white p-2 rounded-md">
                    <i className="fa-regular fa-moon"></i>
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Change Theme
                </div>
            </div>

            <div className="relative group">
                <button className="bg-gray-700 text-white p-2 rounded-md">
                    <i className="fas fa-language"></i> EN
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Change Language
                </div>
            </div>



            <div className="relative group">
                <button className="bg-gray-700 text-white p-2 rounded-md relative">
                    <i className="fas fa-bell"></i>
                    {countNotifications > 0 && (
                        <span className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                            {countNotifications}
                        </span>
                    )}
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    You have {countNotifications} notifications
                </div>
            </div>


            <div className="relative group">
                <button className="bg-gray-700 text-white p-2 rounded-md">
                    <i className="fas fa-cog animate-spin"></i>
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Settings
                </div>
            </div>


            <div className="relative">
                <button
                    onClick={toggleDropdown}
                    className="text-white bg-gray-600 p-2 rounded-full focus:outline-none"
                >
                    <i className="fas fa-user"></i>
                </button>

                {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-700 text-white rounded-md shadow-lg z-10">
                        <ul>
                            <li className="px-4 py-2 hover:bg-gray-600 cursor-pointer">Profile</li>
                            <li className="px-4 py-2 hover:bg-gray-600 cursor-pointer">Settings</li>
                            <li className="px-4 py-2 hover:bg-gray-600 cursor-pointer">Logout</li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    </div>);
}

export default AdminNavbar;
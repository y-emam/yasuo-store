import Link from "next/link";

function AdminNavbar() {
    return (<div className="w-full bg-gray-800 text-white p-4 flex justify-between items-center">
        {/* Center Section (Search Bar or Actions) */}
        <div className="flex items-center space-x-6">
            <input
                type="text"
                className="p-2 bg-gray-700 text-white rounded-md"
                placeholder="Search"
            />
        </div>

        {/* Right Section (Profile, Notifications, etc.) */}
        <div className="flex items-center space-x-6">
            {/* Theme Toggle Button */}
            <button className="bg-gray-700 text-white p-2 rounded-md">
                <i className="fas fa-moon"></i>
            </button>

            {/* Language Selector */}
            <button className="bg-gray-700 text-white p-2 rounded-md">
                <i className="fas fa-language"></i> EN
            </button>

            {/* Notifications Icon */}
            <button className="bg-gray-700 text-white p-2 rounded-md relative">
                <i className="fas fa-bell"></i>
                <span className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    3
                </span>
            </button>

            {/* Settings Icon */}
            <button className="bg-gray-700 text-white p-2 rounded-md">
                <i className="fas fa-cogs"></i>
            </button>

            {/* User Profile Dropdown */}
            <div className="relative">
                <button className="bg-gray-700 text-white p-2 rounded-md">
                    <i className="fas fa-user-circle"></i>
                </button>
                Dropdown
                <div className="absolute right-0 mt-2 bg-gray-800 text-white p-2 rounded-md shadow-lg w-48">
                    <button className="block px-4 py-2">Profile</button>
                    <button className="block px-4 py-2">Logout</button>
                </div>
            </div>
        </div>
    </div>);
}

export default AdminNavbar;
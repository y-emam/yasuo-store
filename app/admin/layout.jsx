"use client";

import AdminNavbar from "@/components/admin/Navbar";
import AdminSidebar from "@/components/admin/Sidebar";

export default function Layout({ children }) {
    return (
        <div className="w-full text-white flex flex-row overflow-x-hidden">
            <AdminSidebar />
            <div id="admin-content" className="w-full ml-60 transition-all duration-200 ease-in-out">
                <AdminNavbar />
                <div className="p-10 mt-24">{children}</div>
            </div>
        </div>
    )
}
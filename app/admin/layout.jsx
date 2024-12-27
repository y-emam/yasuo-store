"use client";

import AdminNavbar from "@/components/admin/Navbar";
import AdminSidebar from "@/components/admin/Sidebar";

export default function Layout({ children }) {
    return (
        <div className="w-full text-white flex flex-row">
            <AdminSidebar className='w-1/4' />
            <div className="p-10 w-3/4">
                <AdminNavbar />
                <div>{children}</div>
            </div>
        </div>
    )
}
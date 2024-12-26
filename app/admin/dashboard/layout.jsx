"use client";

import AdminNavbar from "../../../components/admin/Navbar";
import AdminSidebar from "../../../components/admin/Sidebar";

export default function Layout({ children }) {
    return (
        <div className="container text-white">
            <AdminNavbar />
            <div className="flex flex-row">
                <AdminSidebar />
                <div>{children}</div>
            </div>
        </div>
    )
}
/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import AdminNavbar from "@/components/admin/Navbar";
import AdminSidebar from "@/components/admin/Sidebar";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";


export default function Layout({ children }) {
    const { data: session } = useSession();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!session) {
            router.push('/signin');
            return;
        } else if (session.role === 'admin') {
            return;
        } else {
            router.push('/');
            return;
        }

    }, [session]);

    return (
        <div className="w-full text-white flex flex-row overflow-x-hidden">
            <AdminSidebar pathname={pathname} />
            <div id="admin-content" className="w-full ml-60 transition-all duration-200 ease-in-out">
                <AdminNavbar />
                <div className="p-10 mt-24">{children}</div>
            </div>
        </div>
    )
}
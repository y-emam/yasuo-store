"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

function RenderLayoutComponents({ children }) {
    const path = usePathname();

    const isAdmin = path.startsWith("/admin");
    return (<>
        {isAdmin ? null : <Navbar />}
        {isAdmin ? null : <div className="h-16"></div>}
        {children}
        {isAdmin ? null : <Footer />}
    </>);
}

export default RenderLayoutComponents;
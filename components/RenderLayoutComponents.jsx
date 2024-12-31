"use client";
import { usePathname } from "next/navigation";
import Nav from "./Navbar";
import Footer from "./Footer";

function RenderLayoutComponents({ children }) {
    const path = usePathname();

    const isAdmin = path.startsWith("/admin");
    return (<>
        {isAdmin ? null : <Nav />}
        <div className="h-16"></div>
        {children}
        {isAdmin ? null : <Footer />}
    </>);
}

export default RenderLayoutComponents;
"use client";
import { usePathname } from "next/navigation";
import Nav from "./Navbar";
import Footer from "./Footer";

function RenderLayoutComponents({ children }) {
    const path = usePathname();

    const isAdmin = path.startsWith("/admin");
    return (<>
        {isAdmin ? null : <Nav />}
        {children}
        {isAdmin ? null : <Footer />}
    </>);
}

export default RenderLayoutComponents;
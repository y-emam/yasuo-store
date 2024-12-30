import Link from "next/link";
import Logo from "../Logo";

function AdminSidebar() {
    return (<div id="admin-sidebar" className="bg-gray-900 w-60 h-screen shadow-lg shadow-gray-500 fixed transition-transform duration-200 ease-in-out">
        <Link href={"/admin"} className="flex items-center justify-center h-16 cursor-pointer">
            <Logo size={"text-5xl"} />
        </Link>
        <div className="flex flex-col h-[70vh] text-left p-4">
            <ul className="text-gray-300">
                <li className="my-4 font-bold text-white cursor-pointer">
                    <Link href="/admin/dashboard">
                        Dashboard Overview
                    </Link>
                </li>
                <li className="my-4 cursor-pointer">
                    <Link href="/admin/orders">
                        Orders
                    </Link>
                </li>
                <li className="my-4 cursor-pointer">
                    <Link href="/admin/products">
                        Products
                    </Link>
                </li>
                <li className="my-4 cursor-pointer">
                    <Link href="/admin/payments">
                        Payments
                    </Link>
                </li>
                <li className="my-4 cursor-pointer">
                    <Link href="/admin/customers">
                        Customers
                    </Link>
                </li>
                <li className="my-4 cursor-pointer">
                    <Link href="/admin/analytics">
                        Analytics
                    </Link>
                </li>
                <li className="my-4 cursor-pointer">
                    <Link href="/admin/reviews">
                        Reviews
                    </Link>
                </li>
            </ul>
        </div>
        <div>Settings</div>
    </div>);
}

export default AdminSidebar;
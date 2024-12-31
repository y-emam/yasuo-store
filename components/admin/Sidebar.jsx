import Link from "next/link";
import Logo from "../Logo";

function AdminSidebar({ pathname }) {

    console.log(pathname);


    return (
        <div
            id="admin-sidebar"
            className="bg-gray-900 w-60 h-screen shadow-lg shadow-gray-500 fixed transition-transform duration-200 ease-in-out"
        >
            <Link
                href={"/admin"}
                className="flex items-center justify-center h-16 cursor-pointer"
            >
                <Logo size={"text-5xl"} />
            </Link>
            <div className="flex flex-col h-[70vh] text-left p-4">
                <ul className="text-gray-300">
                    <li
                        id="tab-dashboard"
                        className={`my-4 cursor-pointer ${pathname.startsWith("/admin/dashboard") ? "font-bold text-white" : ""
                            }`}
                    >
                        <Link href="/admin/dashboard">Dashboard Overview</Link>
                    </li>
                    <li
                        id="tab-orders"
                        className={`my-4 cursor-pointer ${pathname.startsWith("/admin/orders") ? "font-bold text-white" : ""}`}
                    >
                        <Link href="/admin/orders">Orders</Link>
                    </li>
                    <li
                        id="tab-products"
                        className={`my-4 cursor-pointer ${pathname.startsWith("/admin/products") ? "font-bold text-white" : ""}`}
                    >
                        <Link href="/admin/products">Products</Link>
                    </li>
                    <li
                        id="tab-payments"
                        className={`my-4 cursor-pointer ${pathname.startsWith("/admin/payments") ? "font-bold text-white" : ""}`}
                    >
                        <Link href="/admin/payments">Payments</Link>
                    </li>
                    <li
                        id="tab-customers"
                        className={`my-4 cursor-pointer ${pathname.startsWith("/admin/customers") ? "font-bold text-white" : ""}`}
                    >
                        <Link href="/admin/customers">Customers</Link>
                    </li>
                    <li
                        id="tab-analytics"
                        className={`my-4 cursor-pointer ${pathname.startsWith("/admin/analytics") ? "font-bold text-white" : ""}`}
                    >
                        <Link href="/admin/analytics">Analytics</Link>
                    </li>
                    <li
                        id="tab-reviews"
                        className={`my-4 cursor-pointer ${pathname.startsWith("/admin/reviews") ? "font-bold text-white" : ""}`}
                    >
                        <Link href="/admin/reviews">Reviews</Link>
                    </li>
                </ul>
            </div>
            <div>Settings</div>
        </div>
    );
}

export default AdminSidebar;

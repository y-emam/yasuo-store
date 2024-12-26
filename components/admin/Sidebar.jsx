import Logo from "../Logo";

function AdminSidebar() {
    return (<div className="bg-gray-900 w-1/5 h-screen">
        <div className="flex items-center justify-center h-16">
            <Logo size={"text-5xl"} />
        </div>
        <div className="flex flex-col items-center h-screen">
            <ul className="text-gray-300">
                <li className="my-2">Dashboard</li>
                <li className="my-2">Users</li>
                <li className="my-2">Products</li>
                <li className="my-2">Categories</li>
                <li className="my-2">Orders</li>
            </ul>
        </div>
    </div>);
}

export default AdminSidebar;
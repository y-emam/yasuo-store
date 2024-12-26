export default function Layout({ children }) {
    return (
        <div className="container text-white">
            <div>Admin Navbar</div>
            <div className="flex flex-row">
                <div>Side menu</div>
                <div>{children}</div>
            </div>
            <div></div>
        </div>
    )
}
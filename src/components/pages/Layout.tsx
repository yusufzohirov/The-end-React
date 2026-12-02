import { removeToken } from "@/lib/Token";
import { Link, Outlet, useNavigate } from "react-router";

function Layout() {
  const navigate = useNavigate();
  const linkClass = "px-3 py-2 text-sm hover:underline";

  function handleLogout() {
    removeToken();
    localStorage.removeItem("auth_user");
    navigate("/login");
  }

  return (
    <div className="min-h-screen">
      <nav className="flex flex-wrap items-center gap-2 border-b px-6 py-3">
        <Link className={linkClass} to="/catalogs">Catalog</Link>
        <Link className={linkClass} to="/products">Product</Link>
        <Link className={linkClass} to="/users">Users</Link>
        <button type="button" className={linkClass} onClick={handleLogout}>
          Logout
        </button>
      </nav>
      <Outlet />
    </div>
  );
}

export default Layout;

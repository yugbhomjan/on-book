import { Link, Outlet } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, ShoppingBag } from 'lucide-react';

const AdminLayout = () => {
  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      <aside className="w-64 bg-white border-r border-gray-100 hidden md:block">
        <div className="p-4 space-y-2">
          <Link to="/admin/dashboard" className="flex items-center gap-2 p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <LayoutDashboard className="w-5 h-5" />
            <span>Overview</span>
          </Link>
          <Link to="/admin/books" className="flex items-center gap-2 p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <BookOpen className="w-5 h-5" />
            <span>Books</span>
          </Link>
          <Link to="/admin/orders" className="flex items-center gap-2 p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <ShoppingBag className="w-5 h-5" />
            <span>Orders</span>
          </Link>
          <Link to="/admin/users" className="flex items-center gap-2 p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <Users className="w-5 h-5" />
            <span>Users</span>
          </Link>
        </div>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

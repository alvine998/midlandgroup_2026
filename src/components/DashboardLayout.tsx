import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { LayoutDashboard, Newspaper, Building2, Settings, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { auth } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';

interface DashboardLayoutProps {
    children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    const { currentUser } = useAuth();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/cms/login');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const menuItems = [
        { path: '/cms/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/cms/berita', icon: <Newspaper size={20} />, label: 'Berita' },
        { path: '/cms/projects', icon: <Building2 size={20} />, label: 'Proyek' },
        { path: '/cms/settings', icon: <Settings size={20} />, label: 'Pengaturan' },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className={`fixed top-0 left-0 h-full bg-gray-900 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
                {/* Logo */}
                <div className="p-6 border-b border-gray-800">
                    <h1 className={`font-bold bg-linear-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent ${sidebarOpen ? 'text-2xl' : 'text-lg text-center'}`}>
                        {sidebarOpen ? 'Midland CMS' : 'MG'}
                    </h1>
                </div>

                {/* Menu */}
                <nav className="p-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-colors ${location.pathname === item.path
                                ? 'bg-emerald-600 text-white'
                                : 'text-gray-300 hover:bg-gray-800'
                                }`}
                        >
                            <span className={`${sidebarOpen ? '' : 'mx-auto'}`}>{item.icon}</span>
                            {sidebarOpen && <span>{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                {/* Toggle Button */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-gray-800 hover:bg-gray-700 p-2 rounded-lg text-gray-400 hover:text-white transition-colors"
                >
                    {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                </button>
            </aside>

            {/* Main Content */}
            <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
                {/* Top Bar */}
                <header className="bg-white shadow-sm">
                    <div className="flex items-center justify-between px-8 py-4">
                        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
                        <div className="flex items-center space-x-4">
                            <div className="text-right">
                                <p className="text-sm text-gray-600">Selamat datang,</p>
                                <p className="text-sm font-semibold text-gray-900">{currentUser?.email}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                            >
                                <LogOut size={16} />
                                <span>Keluar</span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}

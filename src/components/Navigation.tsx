import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex gap-20 items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                                Midland Group
                            </h1>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                            Beranda
                        </Link>
                        <div className="relative group">
                            <button className="text-gray-700 hover:text-emerald-600 transition-colors font-medium flex items-center">
                                Profil
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                <Link to="/company-overview" className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-t-lg">
                                    Profil Perusahaan
                                </Link>
                                <Link to="/vision-mission" className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600">
                                    Visi & Misi
                                </Link>
                                <Link to="/awards" className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-b-lg">
                                    Penghargaan
                                </Link>
                            </div>
                        </div>
                        <Link to="/bisnis" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                            Bisnis
                        </Link>
                        <Link to="/berita" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                            Berita
                        </Link>
                        <Link to="/kontak" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                            Kontak
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-emerald-600 focus:outline-none"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden pb-4">
                        <Link to="/" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors">
                            Beranda
                        </Link>
                        <Link to="/company-overview" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors">
                            Profil Perusahaan
                        </Link>
                        <Link to="/bisnis" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors">
                            Bisnis
                        </Link>
                        <Link to="/berita" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors">
                            Berita
                        </Link>
                        <Link to="/kontak" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors">
                            Kontak
                        </Link>
                        <a
                            href="#contact"
                            className="block mt-4 text-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-full"
                        >
                            Mulai Sekarang
                        </a>
                    </div>
                )}
            </div>
        </nav>
    );
}

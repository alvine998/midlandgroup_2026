import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function NotFound() {
    const navigate = useNavigate();
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-emerald-900 to-slate-900 relative overflow-hidden flex items-center justify-center">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient Orbs */}
                <div
                    className="absolute w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl transition-all duration-300 ease-out"
                    style={{
                        left: `${mousePosition.x / 10}px`,
                        top: `${mousePosition.y / 10}px`,
                    }}
                />
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-size-[50px_50px]" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                {/* 404 Number with Glitch Effect */}
                <div className="relative mb-8">
                    <h1 className="text-[200px] md:text-[280px] font-black text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 leading-none select-none animate-pulse">
                        404
                    </h1>

                    {/* Glitch layers */}
                    <h1 className="absolute top-0 left-0 right-0 text-[200px] md:text-[280px] font-black text-emerald-500/20 leading-none select-none animate-glitch-1">
                        404
                    </h1>
                    <h1 className="absolute top-0 left-0 right-0 text-[200px] md:text-[280px] font-black text-cyan-500/20 leading-none select-none animate-glitch-2">
                        404
                    </h1>
                </div>

                {/* Error Message */}
                <div className="space-y-6 mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        Halaman Tidak Ditemukan
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Maaf, halaman yang Anda cari tidak dapat ditemukan.
                        Halaman mungkin telah dipindahkan atau tidak pernah ada.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button
                        onClick={() => navigate('/')}
                        className="group relative px-8 py-4 bg-linear-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/50"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Kembali ke Beranda
                        </span>
                        <div className="absolute inset-0 bg-linear-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>

                    <button
                        onClick={() => navigate(-1)}
                        className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border-2 border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-105"
                    >
                        <span className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Halaman Sebelumnya
                        </span>
                    </button>
                </div>

                {/* Quick Links */}
                <div className="mt-16 pt-8 border-t border-white/10">
                    <p className="text-gray-400 mb-4 text-sm uppercase tracking-wider">Atau kunjungi halaman lain:</p>
                    <div className="flex flex-wrap gap-3 justify-center">
                        {[
                            { label: 'Tentang Kami', path: '/company-overview' },
                            { label: 'Berita', path: '/berita' },
                            { label: 'Bisnis', path: '/bisnis' },
                            { label: 'Karir', path: '/karir' },
                            { label: 'Kontak', path: '/kontak' },
                        ].map((link) => (
                            <button
                                key={link.path}
                                onClick={() => navigate(link.path)}
                                className="px-4 py-2 text-sm text-emerald-400 hover:text-emerald-300 hover:bg-white/5 rounded-lg transition-all duration-200 border border-emerald-500/20 hover:border-emerald-500/40"
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-emerald-400/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${5 + Math.random() * 10}s`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

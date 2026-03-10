import { Newspaper, Building2, Users, Mail, Plus, Hammer, BarChart3 } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';

export default function Dashboard() {
    const stats = [
        { label: 'Total Berita', value: '24', icon: <Newspaper className="w-6 h-6" />, color: 'bg-blue-500' },
        { label: 'Total Proyek', value: '12', icon: <Building2 className="w-6 h-6" />, color: 'bg-emerald-500' },
        { label: 'Pengunjung Bulan Ini', value: '15.2K', icon: <Users className="w-6 h-6" />, color: 'bg-purple-500' },
        { label: 'Pesan Masuk', value: '8', icon: <Mail className="w-6 h-6" />, color: 'bg-orange-500' },
    ];

    const recentNews = [
        { title: 'Midland Group Meluncurkan Semanan Premiere', date: '15 Des 2025', status: 'Published' },
        { title: 'Raih Penghargaan Best Developer 2025', date: '10 Des 2025', status: 'Published' },
        { title: 'Komitmen terhadap Pembangunan Hijau', date: '5 Des 2025', status: 'Published' },
    ];

    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Welcome Section */}
                <div className="bg-linear-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white">
                    <h1 className="text-3xl font-bold mb-2">Selamat Datang di CMS Midland Group</h1>
                    <p className="text-emerald-100">Kelola konten website Anda dengan mudah</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white`}>
                                    {stat.icon}
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Recent News */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Berita Terbaru</h2>
                    <div className="space-y-4">
                        {recentNews.map((news, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div>
                                    <h3 className="font-semibold text-gray-900">{news.title}</h3>
                                    <p className="text-sm text-gray-600">{news.date}</p>
                                </div>
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                                    {news.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <button className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow text-left group">
                        <div className="text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
                            <Plus size={32} />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1">Tambah Berita</h3>
                        <p className="text-sm text-gray-600">Publikasikan berita baru</p>
                    </button>
                    <button className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow text-left group">
                        <div className="text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
                            <Hammer size={32} />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1">Tambah Proyek</h3>
                        <p className="text-sm text-gray-600">Tambahkan proyek baru</p>
                    </button>
                    <button className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow text-left group">
                        <div className="text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
                            <BarChart3 size={32} />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1">Lihat Statistik</h3>
                        <p className="text-sm text-gray-600">Analisis pengunjung</p>
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
}

import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

export default function Berita() {
    const newsItems = [
        {
            id: 1,
            slug: 'midland-group-meluncurkan-semanan-premiere',
            category: 'Peluncuran Proyek',
            title: 'Midland Group Meluncurkan Semanan Premiere',
            date: '15 Desember 2025',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070',
            excerpt: 'Proyek residensial premium terbaru kami di lokasi strategis Jakarta Barat, menawarkan hunian modern dengan fasilitas lengkap.',
        },
        {
            id: 2,
            slug: 'midland-group-raih-penghargaan-best-developer-2025',
            category: 'Penghargaan',
            title: 'Midland Group Raih Penghargaan Best Developer 2025',
            date: '10 Desember 2025',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070',
            excerpt: 'Kami dengan bangga menerima penghargaan Best Property Developer dari Indonesia Property Awards 2025.',
        },
        {
            id: 3,
            slug: 'komitmen-midland-group-terhadap-pembangunan-hijau',
            category: 'Keberlanjutan',
            title: 'Komitmen Midland Group terhadap Pembangunan Hijau',
            date: '5 Desember 2025',
            image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069',
            excerpt: 'Menerapkan standar green building di semua proyek untuk masa depan yang lebih berkelanjutan.',
        },
        {
            id: 4,
            slug: 'eastwell-avenue-inovasi-hunian-vertikal',
            category: 'Ekspansi',
            title: 'Eastwell Avenue: Inovasi Hunian Vertikal',
            date: '28 November 2025',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070',
            excerpt: 'Menghadirkan konsep hunian vertikal modern dengan teknologi smart home terintegrasi.',
        },
        {
            id: 5,
            slug: 'program-csr-membangun-bersama-masyarakat',
            category: 'Komunitas',
            title: 'Program CSR: Membangun Bersama Masyarakat',
            date: '20 November 2025',
            image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=2073',
            excerpt: 'Midland Group aktif berkontribusi dalam pengembangan komunitas melalui berbagai program sosial.',
        },
        {
            id: 6,
            slug: 'transformasi-digital-dalam-properti',
            category: 'Teknologi',
            title: 'Transformasi Digital dalam Properti',
            date: '15 November 2025',
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073',
            excerpt: 'Implementasi teknologi terkini untuk meningkatkan pengalaman pelanggan dalam proses pembelian properti.',
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-blue-900 via-indigo-800 to-blue-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070')] bg-cover bg-center opacity-20"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                        Berita & Media
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-300 font-semibold tracking-wider">
                        INFORMASI TERKINI MIDLAND GROUP
                    </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent"></div>
            </section>

            {/* News Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {newsItems.map((item) => (
                        <Link key={item.id} to={`/berita/${item.slug}`}>
                            <article className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group">
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                            {item.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-gray-500 text-sm mb-2">{item.date}</p>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4 line-clamp-3">
                                        {item.excerpt}
                                    </p>
                                    <span className="text-emerald-600 font-semibold hover:text-emerald-700 inline-flex items-center">
                                        Baca Selengkapnya
                                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </span>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
}

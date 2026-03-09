import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function Awards() {
    const awards = [
        {
            year: '2025',
            title: 'Pengembang Properti Terbaik Tahun Ini',
            organization: 'Indonesia Property Awards',
            category: 'Pengembangan Residensial',
            description: 'Diakui atas keunggulan dalam pengembangan properti residensial dan inovasi dalam praktik bangunan berkelanjutan.',
        },
        {
            year: '2024',
            title: 'Keunggulan Desain & Arsitektur',
            organization: 'Asia Pacific Property Awards',
            category: 'Desain Arsitektur',
            description: 'Diberikan untuk desain arsitektur yang luar biasa dan pendekatan inovatif terhadap ruang hidup modern.',
        },
        {
            year: '2024',
            title: 'Penghargaan Pembangunan Berkelanjutan',
            organization: 'Green Building Council',
            category: 'Keunggulan Lingkungan',
            description: 'Dihormati atas komitmen terhadap pembangunan berkelanjutan dan konservasi lingkungan di semua proyek.',
        },
        {
            year: '2023',
            title: 'Keunggulan Kepuasan Pelanggan',
            organization: 'Indonesia Customer Satisfaction Index',
            category: 'Pengembangan Properti',
            description: 'Mencapai peringkat kepuasan pelanggan tertinggi di sektor pengembangan properti.',
        },
        {
            year: '2023',
            title: 'Inovasi dalam Real Estat',
            organization: 'Real Estate Innovation Summit',
            category: 'Integrasi Teknologi',
            description: 'Diakui atas penggunaan teknologi perintis dalam pengembangan properti dan pengalaman pelanggan.',
        },
        {
            year: '2022',
            title: 'Pengembangan Mixed-Use Terbaik',
            organization: 'Southeast Asia Property Awards',
            category: 'Pengembangan Komersial',
            description: 'Diberikan untuk proyek pengembangan mixed-use yang luar biasa menggabungkan ruang residensial dan komersial.',
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-amber-900 via-yellow-800 to-amber-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070')] bg-cover bg-center opacity-20"></div>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <div className="mb-6">
                        <svg className="w-20 h-20 mx-auto text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                        Penghargaan & Pengakuan
                    </h1>
                    <p className="text-xl md:text-2xl text-yellow-300 font-semibold tracking-wider">
                        MERAYAKAN KEUNGGULAN
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent"></div>
            </section>

            {/* Introduction */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    Warisan Keunggulan
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                    Komitmen kami terhadap keunggulan telah diakui oleh organisasi dan institusi industri terkemuka.
                    Penghargaan ini mencerminkan dedikasi kami terhadap kualitas, inovasi, dan kepuasan pelanggan
                    di setiap proyek yang kami lakukan.
                </p>
            </section>

            {/* Awards Timeline */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="space-y-12">
                    {awards.map((award, index) => (
                        <div
                            key={index}
                            className="relative pl-8 md:pl-32 border-l-4 border-emerald-600 pb-12 last:pb-0"
                        >
                            {/* Year Badge */}
                            <div className="absolute left-0 -translate-x-1/2 w-20 h-20 bg-linear-to-br from-emerald-600 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">{award.year}</span>
                            </div>

                            {/* Award Card */}
                            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow ml-4 md:ml-0">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                                            {award.title}
                                        </h3>
                                        <p className="text-emerald-600 font-semibold text-lg mb-1">
                                            {award.organization}
                                        </p>
                                        <p className="text-gray-600 text-sm">
                                            Kategori: {award.category}
                                        </p>
                                    </div>
                                    <div className="shrink-0 ml-4">
                                        <svg className="w-12 h-12 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    </div>
                                </div>
                                <p className="text-gray-700 leading-relaxed">
                                    {award.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Statistics Section */}
            <section className="bg-linear-to-br from-emerald-600 to-teal-600 py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Pencapaian Kami
                        </h2>
                        <p className="text-xl text-emerald-100">
                            Angka yang berbicara tentang keunggulan kami
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="text-5xl md:text-6xl font-bold text-white mb-2">25+</div>
                            <p className="text-emerald-100 text-lg">Penghargaan Diraih</p>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl md:text-6xl font-bold text-white mb-2">15+</div>
                            <p className="text-emerald-100 text-lg">Tahun Keunggulan</p>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl md:text-6xl font-bold text-white mb-2">98%</div>
                            <p className="text-emerald-100 text-lg">Kepuasan Pelanggan</p>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl md:text-6xl font-bold text-white mb-2">50+</div>
                            <p className="text-emerald-100 text-lg">Proyek Selesai</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Sertifikasi & Keanggotaan
                    </h2>
                    <p className="text-xl text-gray-600">
                        Berkomitmen pada standar industri dan praktik terbaik
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-linear-to-br from-gray-50 to-emerald-50 rounded-xl p-8 text-center">
                        <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">ISO 9001:2015</h3>
                        <p className="text-gray-600">Sistem Manajemen Mutu Bersertifikat</p>
                    </div>

                    <div className="bg-linear-to-br from-gray-50 to-emerald-50 rounded-xl p-8 text-center">
                        <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Green Building Council</h3>
                        <p className="text-gray-600">Anggota Pembangunan Berkelanjutan</p>
                    </div>

                    <div className="bg-linear-to-br from-gray-50 to-emerald-50 rounded-xl p-8 text-center">
                        <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Anggota REI</h3>
                        <p className="text-gray-600">Real Estate Indonesia</p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

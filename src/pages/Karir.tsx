import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function Karir() {
    const openPositions = [
        {
            title: 'Marketing Manager',
            department: 'Marketing',
            location: 'Bandung',
            type: 'Full-time',
            description: 'Memimpin strategi pemasaran dan pengembangan brand untuk proyek-proyek properti premium.',
        },
        {
            title: 'Project Manager',
            department: 'Operasional',
            location: 'Jakarta',
            type: 'Full-time',
            description: 'Mengelola dan mengawasi pelaksanaan proyek pengembangan properti dari awal hingga selesai.',
        },
        {
            title: 'Sales Executive',
            department: 'Penjualan',
            location: 'Bandung / Jakarta',
            type: 'Full-time',
            description: 'Bertanggung jawab atas penjualan unit properti dan membangun hubungan dengan klien.',
        },
        {
            title: 'Arsitek',
            department: 'Desain',
            location: 'Bandung',
            type: 'Full-time',
            description: 'Merancang konsep arsitektur yang inovatif dan fungsional untuk proyek residensial dan komersial.',
        },
        {
            title: 'Finance Staff',
            department: 'Keuangan',
            location: 'Bandung',
            type: 'Full-time',
            description: 'Mengelola administrasi keuangan, laporan, dan analisis finansial perusahaan.',
        },
        {
            title: 'Customer Service',
            department: 'Layanan Pelanggan',
            location: 'Bandung',
            type: 'Full-time',
            description: 'Memberikan pelayanan terbaik kepada pelanggan dan menangani pertanyaan serta keluhan.',
        },
    ];

    const benefits = [
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: 'Gaji Kompetitif',
            description: 'Paket remunerasi yang menarik sesuai dengan pengalaman dan kualifikasi',
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: 'Pengembangan Karir',
            description: 'Program pelatihan dan kesempatan untuk berkembang bersama perusahaan',
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            ),
            title: 'Asuransi Kesehatan',
            description: 'Perlindungan kesehatan komprehensif untuk karyawan dan keluarga',
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: 'Work-Life Balance',
            description: 'Lingkungan kerja yang mendukung keseimbangan kehidupan profesional dan pribadi',
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-purple-900 via-indigo-800 to-purple-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070')] bg-cover bg-center opacity-20"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                        Karir di Midland Group
                    </h1>
                    <p className="text-xl md:text-2xl text-purple-300 font-semibold tracking-wider">
                        BERGABUNGLAH DENGAN TIM KAMI
                    </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent"></div>
            </section>

            {/* Introduction */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    Bangun Karir Bersama Kami
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                    Midland Group selalu mencari talenta terbaik untuk bergabung dalam tim kami. Kami menawarkan
                    lingkungan kerja yang dinamis, peluang pengembangan karir, dan kesempatan untuk berkontribusi
                    dalam proyek-proyek properti yang bergengsi.
                </p>
            </section>

            {/* Benefits */}
            <section className="bg-linear-to-br from-gray-50 to-emerald-50 py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                        Mengapa Bergabung dengan Kami?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                                <div className="w-16 h-16 bg-linear-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                                    {benefit.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {benefit.title}
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                    Posisi yang Tersedia
                </h2>
                <div className="space-y-6">
                    {openPositions.map((position, index) => (
                        <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                <div className="mb-4 md:mb-0">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                        {position.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-3">
                                        <span className="inline-flex items-center px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            {position.department}
                                        </span>
                                        <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {position.location}
                                        </span>
                                        <span className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {position.type}
                                        </span>
                                    </div>
                                </div>
                                <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
                                    Lamar Sekarang
                                </button>
                            </div>
                            <p className="text-gray-600">
                                {position.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-linear-to-br from-emerald-600 to-teal-600 py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Tidak Menemukan Posisi yang Sesuai?
                    </h2>
                    <p className="text-xl text-emerald-100 mb-8">
                        Kirimkan CV Anda dan kami akan menghubungi Anda jika ada posisi yang cocok
                    </p>
                    <a href="mailto:hr@midlandgroup.co.id" className="inline-block bg-white text-emerald-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
                        Kirim CV Anda
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
}
